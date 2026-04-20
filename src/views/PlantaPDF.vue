<template>
  <div class="w-full h-full bg-white p-8">
    <!-- Encabezado -->
    <div class="flex justify-between mb-6">
      <h1 class="text-3xl font-bold text-green-700">Vista previa de la ficha</h1>
      <div class="space-x-4">
        <button @click="imprimirPDF" class="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">Imprimir</button>
        <button @click="descargarPDF" class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Descargar PDF</button>
        <button @click="router.back()" class="bg-gray-300 text-gray-800 px-4 py-2 rounded hover:bg-gray-400">Cancelar</button>
      </div>
    </div>

    <!-- Switch -->
    <div class="flex justify-end items-center gap-4 mb-4">
      <label class="flex items-center space-x-2">
        <input type="checkbox" v-model="mostrarTitulos" class="form-checkbox text-green-600" />
        <span class="text-sm text-gray-700">Mostrar títulos de sección</span>
      </label>
    </div>

    <!-- Contenido PDF -->
    <div ref="pdfContent" class="print-a4 mx-auto bg-white shadow p-10 border border-gray-300" style="width: 794px; min-height: 1123px; box-sizing: border-box;">
      <!-- Logo -->
      <div class="flex justify-center mb-4">
        <img :src="inifapLogo" alt="Logo INIFAP" class="h-20" />
      </div>

      <!-- Título -->
      <h2 class="text-2xl font-bold text-green-700 text-center mb-6">Ficha Técnica de Planta</h2>

      <!-- Grid -->
      <div class="grid grid-cols-2 gap-x-8 gap-y-3 text-sm leading-snug">
        <!-- Identificación -->
        <template v-if="mostrarTitulos">
          <div class="col-span-2">
            <h3 class="text-base font-semibold text-green-700 border-b border-gray-300 mb-1 pb-0.5">Identificación</h3>
          </div>
        </template>
        <div>
          <p><strong>Número de trazabilidad:</strong> {{ planta.numero_trazabilidad }}</p>
          <p><strong>Etiqueta:</strong> {{ planta.etiqueta }}</p>
          <p><strong>Número previo CNRG:</strong> {{ planta.numero_previo_CNRG }}</p>
          <p><strong>Familia:</strong> {{ planta.familia }}</p>
          <p><strong>Género:</strong> {{ planta.genero }}</p>
          <p><strong>Especie:</strong> {{ planta.especie }}</p>
          <p><strong>Subespecie:</strong> {{ planta.subespecie }}</p>
        </div>
        <div>
          <p><strong>Variedad:</strong> {{ planta.variedad }}</p>
          <p><strong>Raza:</strong> {{ planta.raza }}</p>
          <p><strong>Madre:</strong> {{ planta.madre }}</p>
          <p><strong>Padre:</strong> {{ planta.padre }}</p>
          <p><strong>Nombre común:</strong> {{ planta.nombre_comun }}</p>
          <p><strong>Nombre científico:</strong> {{ planta.nombre_cientifico }}</p>
        </div>

        <!-- Origen y Colecta -->
        <template v-if="mostrarTitulos">
          <div class="col-span-2 mt-4">
            <h3 class="text-base font-semibold text-green-700 border-b border-gray-300 mb-1 pb-0.5">Origen y Colecta</h3>
          </div>
        </template>
        <div>
          <p><strong>Latitud:</strong> {{ planta.latitud }}</p>
          <p><strong>Longitud:</strong> {{ planta.longitud }}</p>
          <p><strong>Localidad:</strong> {{ planta.localidad }}</p>
          <p><strong>Municipio:</strong> {{ planta.municipio }}</p>
          <p><strong>Estado:</strong> {{ planta.estado }}</p>
          <p><strong>País:</strong> {{ planta.pais }}</p>
        </div>
        <div>
          <p><strong>Colector:</strong> {{ planta.colector }}</p>
          <p><strong>Fecha de colecta:</strong> {{ planta.fecha_colecta }}</p>
          <p><strong>Tipo de muestra:</strong> {{ planta.tipo_muestra }}</p>
          <p><strong>Unidad:</strong> {{ planta.unidad }}</p>
          <p><strong>Cantidad:</strong> {{ planta.cantidad }}</p>
          <p><strong>Viabilidad:</strong> {{ planta.viabilidad }}</p>
        </div>

        <!-- Conservación -->
        <template v-if="mostrarTitulos">
          <div class="col-span-2 mt-4">
            <h3 class="text-base font-semibold text-green-700 border-b border-gray-300 mb-1 pb-0.5">Conservación</h3>
          </div>
        </template>
        <div>
          <p><strong>Fecha de recepción:</strong> {{ planta.fecha_recepcion }}</p>
          <p><strong>Ingreso a colección:</strong> {{ planta.ingreso_coleccion }}</p>
          <p><strong>Fecha ingreso colección:</strong> {{ planta.fecha_ingreso_coleccion }}</p>
          <p><strong>Esquema de depósito:</strong> {{ planta.esquema_deposito }}</p>
        </div>
        <div>
          <p><strong>Subsistema:</strong> {{ planta.subsistema }}</p>
          <p><strong>Grado de peligro (Red List):</strong> {{ planta.grado_peligro_red_list }}</p>
          <p><strong>Grado de peligro (NOM-059):</strong> {{ planta.grado_peligro_nom059 }}</p>
          <p><strong>Uso:</strong> {{ planta.uso }}</p>
          <p><strong>Proyecto asociado:</strong> {{ planta.proyecto_asociado }}</p>
        </div>

        <!-- Observaciones -->
        <template v-if="mostrarTitulos">
          <div class="col-span-2 mt-4">
            <h3 class="text-base font-semibold text-green-700 border-b border-gray-300 mb-1 pb-0.5">Observaciones y Caracterización</h3>
          </div>
        </template>
        <div class="col-span-2">
          <p><strong>Observaciones:</strong></p>
          <p class="ml-4 whitespace-pre-line text-justify">{{ planta.observaciones }}</p>
          <p class="mt-2"><strong>Caracterización:</strong></p>
          <p class="ml-4 whitespace-pre-line text-justify">{{ planta.caracterizacion }}</p>
        </div>
      </div>

      <!-- Pie de página -->
      <div class="mt-8 pt-4 border-t text-xs text-center text-gray-500">
        <p>INIFAP - Centro Nacional de Recursos Genéticos</p>
        <p>Carretera a Los Valdés Km. 1.6, Tepatitlán de Morelos, Jalisco</p>
        <p>www.gob.mx/inifap</p>
        <p class="italic mt-1">Impreso el: {{ fechaHoy }}</p>
      </div>
      <!-- Footer con paginación solo para impresión -->
      <div class="print-footer"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import inifapLogo from '@/assets/inifap-logo.png'
import html2pdf from 'html2pdf.js'
import { JwtService } from '../services/jwt.service'
import { DatosPasaporteService } from '../services/datos_pasaporte.service'
import { Datos_pasaporte } from '../utils/types/types'

const router = useRouter()
const route = useRoute()
const pdfContent = ref(null)
const mostrarTitulos = ref(true)

const jwtService = new JwtService();
const datosPasaporteService = new DatosPasaporteService(jwtService);

const fechaHoy = new Date().toLocaleDateString('es-MX', {
  weekday: 'long',
  year: 'numeric',
  month: 'long',
  day: 'numeric'
})

const planta = ref<Datos_pasaporte>({
  id_dato: 0,
  numero_trazabilidad: '',
  etiqueta: '',
  numero_previo_CNRG: '',
  familia: '',
  genero: '',
  especie: '',
  subespecie: '',
  variedad: '',
  raza: '',
  madre: '',
  padre: '',
  nombre_comun: '',
  nombre_cientifico: '',
  latitud: 0,
  longitud: 0,
  localidad: '',
  municipio: '',
  estado: '',
  pais: '',
  colector: '',
  fecha_colecta: undefined,
  tipo_muestra: '',
  unidad: '',
  cantidad: 0,
  viabilidad: '',
  fecha_recepcion: undefined,
  ingreso_coleccion: false,
  fecha_ingreso_coleccion: undefined,
  observaciones: '',
  caracterizacion: '',
  esquema_deposito: '',
  subsistema: '',
  uso: undefined,
  proyecto_asociado: '',
  activo: true,
  grado_peligro_red_list: undefined,
  grado_peligro_nom059: undefined,
  created_at: undefined
})

onMounted(async() => {
  const id = Number(route.params.id)
  const plantaF = await datosPasaporteService.getDatoPasaporte(id);
  planta.value = plantaF;
})

function descargarPDF() {
  const element = pdfContent.value
  if (!element) return

  const opt = {
    margin: 0,
    filename: 'Ficha_Tecnica_Planta.pdf',
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
    pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
  }

  html2pdf().set(opt).from(element).save()
}

function imprimirPDF() {
  const element = pdfContent.value
  if (!element) return

  const printWindow = window.open('', '', 'width=794,height=1123')
  if (printWindow) {
    printWindow.document.write(`
      <html>
        <head>
          <title>Ficha Técnica de Planta</title>
          <link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet">
          <style>
            @media print {
              .print-a4 {
                width: 210mm;
                min-height: 297mm;
                padding: 20mm;
                page-break-after: auto;
              }
              body {
                margin: 0;
                padding: 0;
              }
            }
          </style>
        </head>
        <body>
          <div class="print-a4">${element.innerHTML}</div>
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

<style>
@page {
  size: A4;
  margin: 20mm;
  counter-increment: page;
}

@media print {
  .print-a4 {
    position: relative;
    page-break-after: auto;
  }

  .print-footer {
    position: fixed;
    bottom: 10mm;
    left: 0;
    right: 0;
    text-align: center;
    font-size: 10px;
    color: #6b7280;
  }

  .print-footer::after {
    content: "Página " counter(page);
  }
}

</style>
