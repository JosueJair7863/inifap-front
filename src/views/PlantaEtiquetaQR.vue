<template>
  <div class="w-full h-full bg-white p-8">
    <!-- Encabezado -->
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-2xl font-bold text-green-700">Vista previa de la Etiqueta QR</h1>
      <div class="space-x-4">
        <button @click="imprimir" class="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
          Imprimir
        </button>
        <button @click="descargar" class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Descargar PDF
        </button>
        <button @click="router.back()" class="bg-gray-300 text-gray-800 px-4 py-2 rounded hover:bg-gray-400">
          Cancelar
        </button>
      </div>
    </div>

    <!-- Contenedor de etiqueta -->
    <div ref="etiquetaRef"
      class="etiqueta mx-auto border border-gray-300 rounded shadow p-4 bg-white flex items-center gap-4">
      <!-- Código QR -->
      <qrcode-vue :value="qrData" :size="100" class="flex-shrink-0" />

      <!-- Datos a la derecha -->
      <div class="text-sm leading-snug" v-if="planta">
        <p><strong>ID:</strong> {{ planta.id_dato }}</p>
        <p><strong>No. trazabilidad:</strong> {{ planta.numero_trazabilidad }}</p>
        <p><strong>Nombre común:</strong> {{ planta.nombre_comun }}</p>
        <p><strong>Nombre científico:</strong> {{ planta.nombre_cientifico }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import QrcodeVue from 'qrcode.vue'
import html2pdf from 'html2pdf.js'
import { Datos_pasaporte } from '../utils/types/types'
import { JwtService } from '../services/jwt.service'
import { DatosPasaporteService } from '../services/datos_pasaporte.service'

const router = useRouter()
const route = useRoute()
const etiquetaRef = ref<HTMLElement | null>(null)
const jwtService = new JwtService()
const datosPasaporteService = new DatosPasaporteService(jwtService)
const planta = ref<Datos_pasaporte>({} as Datos_pasaporte);

onMounted(async() => {
  const id = Number(route.params.id);
  planta.value = await datosPasaporteService.getDatoPasaporte(id);
})


// QR solo con ID
const qrData = computed(() => planta.value?.id_dato ? String(planta.value.id_dato) : '')


// Descargar como PDF
function descargar() {
  const el = etiquetaRef.value
  if (!el) return

  const opt = {
    margin: [0, 0, 0, 0],
    filename: `Etiqueta_QR_Planta_${planta.value.id_dato}.pdf`,
    image: { type: 'jpeg', quality: 1 },
    html2canvas: { scale: 2, useCORS: true },
    jsPDF: {
      unit: 'mm',
      format: [80, 45], // 8cm x 4.5cm
      orientation: 'landscape'
    },
    pagebreak: { mode: ['avoid-all'] }
  }

  html2pdf().set(opt).from(el).save()
}

// Imprimir directamente
function imprimir() {
  const el = etiquetaRef.value
  if (!el) return

  const printWindow = window.open('', '', 'width=800,height=600')
  if (printWindow) {
    printWindow.document.write(`
      <html>
        <head>
          <title>Etiqueta QR</title>
          <style>
            @media print {
              body {
                margin: 0;
                padding: 0;
              }
              .etiqueta {
                width: 80mm;
                height: 40mm;
                font-size: 8px;
                padding: 8mm;
                box-sizing: border-box;
                display: flex;
                gap: 10px;
                align-items: center;
              }
              .etiqueta img {
                height: 100px;
              }
              .etiqueta div {
                font-size: 12px;
              }
            }
          </style>
        </head>
        <body>
          <div class="etiqueta">${el.innerHTML}</div>
        </body>
      </html>
    `)
    printWindow.document.close()
    printWindow.onload = () => {
      printWindow.focus()
      printWindow.print()
    }
  }
}
</script>

<style scoped>
.etiqueta {
  width: 320px;
  /* aprox 8.5 cm */
  height: 160px;
  /* aprox 4.5 cm */
}
</style>
