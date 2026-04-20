<!-- eslint-disable vue/multi-word-component-names -->
<template>
  <AlertaExito :mostrar="mostrarAlerta" @ocultar="mostrarAlerta = false" />
  <div class="p-4">
    <h1 class="text-4xl font-bold text-green-600 mb-10">Planograma</h1>
    <!-- Selectores y botones -->
    <div class="mb-4 flex flex-wrap items-center gap-4">
      <div>
        <label class="mr-2 font-semibold text-gray-700">Cuarto:</label>
        <select v-model="cuartoSeleccionado" class="border px-2 py-1 rounded">
          <option v-for="cuarto in cuartos" :key="cuarto" :value="cuarto">{{ cuarto }}</option>
        </select>
      </div>

      <div>
        <label class="mr-2 font-semibold text-gray-700">Anaquel:</label>
        <select v-model="anaquelSeleccionado" class="border px-2 py-1 rounded">
          <option v-for="anaquel in anaqueles" :key="anaquel" :value="anaquel">{{ anaquel }}</option>
        </select>
      </div>
      <button class="ml-4 px-4 py-2 bg-green-100 text-green-700 rounded-full border border-green-700 hover:bg-green-200"
        @click="redirectToAddCelda">
        Registrar Celda
      </button>
    </div>

    <!-- Tabla -->
    <div class="overflow-x-auto rounded-lg shadow">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="border border-gray-400">
          <tr>
            <th class="border-gray-400 border px-2 py-1 bg-green-200"></th>
            <th v-for="sector in sectores" :key="sector"
              class="border-gray-400 border px-2 py-1 bg-green-200 text-center" :colspan="6">
              {{ sector }}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(nivel, nivelIdx) in niveles" :key="nivelIdx">
            <td class="border border-gray-400 px-2 py-1 font-bold text-center bg-green-200">{{ nivel }}</td>
            <template v-for="(sector, sIdx) in sectores" :key="sIdx">
              <td v-for="i in 6" :key="i" class="border px-1 py-1 text-center cursor-pointer hover:bg-green-50"
                :class="claseCelda(nivelIdx, sIdx * 6 + (i - 1), sector)"
                @click="abrirModalCelda(nivelIdx, sIdx * 6 + (i - 1), sector)">
              </td>
            </template>
          </tr>
        </tbody>
      </table>
    </div>


    <!-- Modal info celda -->
    <div v-if="mostrarInfoModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div class="bg-white p-6 rounded shadow w-full max-w-md">
        <h2 class="text-lg font-bold mb-4">Detalle de la celda</h2>
        <p><strong>Cuarto:</strong> {{ cuartoSeleccionado }}</p>
        <p><strong>Anaquel:</strong> {{ anaquelSeleccionado }}</p>
        <p><strong>Nivel:</strong> {{ niveles[celdaSeleccionada.nivel] }}</p>
        <p><strong>Sector:</strong> {{ sectores[Math.floor(celdaSeleccionada.columna / 6)] }}</p>
        <p><strong>Posición:</strong> {{ (celdaSeleccionada.columna % 6) + 1 }}</p>
        <p><strong>No. de celda:</strong> {{ no_celda }}</p>
        <p><strong>Contenido:</strong> {{ info ? info : 'Vacía' }}</p>
        <div class="mt-4 flex justify-end">
          <button @click="cerrarInfoModal" class="bg-green-600 text-white px-4 py-1 rounded hover:bg-green-700">
            Cerrar
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import AlertaExito from '../components/AlertaExito.vue';
import { Celda_temporal_cr_plazo, Celda_temporal_crmin } from '../utils/types/types';
import { JwtService } from '../services/jwt.service';
import { Crecimiento_minimoService } from '../services/crecimiento-minimo.service';
import { Corto_plazoService } from '../services/corto-plazo.service';
import { PlanogramaService } from '../services/planograma.service';

const jwtService = new JwtService();
const crMinimoService = new Crecimiento_minimoService(jwtService)
const cortoPlazoService = new Corto_plazoService(jwtService);
const planogramaService = new PlanogramaService(jwtService);

const router = useRouter();

const sectores = ['Sector A', 'Sector B', 'Sector C', 'Sector D'];
const niveles = ['N1', 'N2', 'N3', 'N4', 'N5', 'N6'];
const cuartos = ['Cuarto 1', 'Cuarto 2', 'Cuarto 3', 'Cuarto 4'];
const anaqueles = ['Anaquel 1', 'Anaquel 2', 'Anaquel 3', 'Anaquel 4'];
const no_celda = ref<string>();

const cuartoSeleccionado = ref('Cuarto 1');
const anaquelSeleccionado = ref('Anaquel 1');
const mostrarInfoModal = ref(false);
const celdaSeleccionada = ref({ nivel: 0, columna: 0 });

const cortoPlazos = ref<Celda_temporal_cr_plazo[]>([]);
const crMins = ref<Celda_temporal_crmin[]>([])
const crMinSel = ref<Celda_temporal_crmin | undefined>()
const cortoPlazoSel = ref<Celda_temporal_cr_plazo | undefined>()
const info = ref();

const celdasOcupadas = ref<Set<string>>(new Set());
const celdasRegistradas = ref<Set<string>>(new Set());

onMounted(async () => {
  cortoPlazos.value = await cortoPlazoService.getCeldasTemporales();
  crMins.value = await crMinimoService.getCeldasTemporales();

  const celdas = await planogramaService.getCeldasPlanograma();
  celdas.forEach(celda => celdasRegistradas.value.add(celda.no_celda));
  // Agregar no_celda de corto plazo
  cortoPlazos.value.forEach(c => {
    if (c.cr_plazo_id && c.cr_plazo_id.celda_id) {
      celdasOcupadas.value.add(c.cr_plazo_id.celda_id.no_celda);
    }
  });

  // Agregar no_celda de cr_min
  crMins.value.forEach(c => {
    if (c.cr_min_id && c.cr_min_id.celda_id) {
      celdasOcupadas.value.add(c.cr_min_id.celda_id.no_celda);
    }
  });


  console.log('Celdas registradas:', [...celdasRegistradas.value])
  console.log('Celdas ocupadas:', [...celdasOcupadas.value]);

  for (let nivel = 0; nivel < 6; nivel++) {
    for (let sectorIdx = 0; sectorIdx < 4; sectorIdx++) {
      for (let i = 1; i <= 6; i++) {
        const sector = sectores[sectorIdx]; // 'Sector A'...
        const col = sectorIdx * 6 + (i - 1);
        const celda = calcularNoCelda(nivel, col, sector);
        if (celdasRegistradas.value.has(celda)) {
          console.log('✅ Coincide:', celda);
        } else {
          console.log('❌ No coincide:', celda);
        }
      }
    }
  }

  console.log(
    'A libre:',
    [...celdasRegistradas.value]
      .filter(c => c.startsWith('C1A1') && !celdasOcupadas.value.has(c))
  );

})
function redirectToAddCelda() {
  router.push({ name: 'RegistrarCelda' })
}

function claseCelda(nivel: number, columna: number, sector: string): string[] {
  const celda = calcularNoCelda(nivel, columna, sector);

  // Determinar el estado primero
  if (celdasRegistradas.value.has(celda)) {
    if (celdasOcupadas.value.has(celda)) {
      return ['bg-yellow-300', 'border', 'px-1', 'py-1', 'text-center', 'cursor-pointer'];
    }
    return ['bg-green-200', 'border', 'px-1', 'py-1', 'text-center', 'cursor-pointer'];
  }

  // Para celdas no registradas
  const base = (Math.floor(columna / 6) % 2 === 0)
    ? 'bg-white'
    : 'bg-gray-100';

  return [base, 'border', 'px-1', 'py-1', 'text-center', 'cursor-pointer'];
}
function abrirModalCelda(nivel: number, columna: number, sector: string) {
  celdaSeleccionada.value = { nivel, columna };

  // Diccionarios para convertir descripciones a códigos
  const cuartos = new Map([
    ['Cuarto 1', 'C1'],
    ['Cuarto 2', 'C2'],
    ['Cuarto 3', 'C3'],
    ['Cuarto 4', 'C4'],
  ]);

  const anaqueles = new Map([
    ['Anaquel 1', 'A1'],
    ['Anaquel 2', 'A2'],
    ['Anaquel 3', 'A3'],
    ['Anaquel 4', 'A4'],
  ]);

  const sectores = new Map([
    ['Sector A', 'SA'],
    ['Sector B', 'SB'],
    ['Sector C', 'SC'],
    ['Sector D', 'SD'],
  ]);

  // Obtener los códigos correspondientes o usar un valor por defecto
  const cuarto = cuartos.get(cuartoSeleccionado.value) ?? 'C1';
  const anaquel = anaqueles.get(anaquelSeleccionado.value) ?? 'A1';
  const sectorCode = sectores.get(sector) ?? 'SA';
  const fila = `N${nivel + 1}`;
  const pos = `G${(columna % 6) + 1}`;

  // Construir el código de la celda
  no_celda.value = `${cuarto}${anaquel}${fila}${sectorCode}${pos}`;
  let temporalCorto = false; //Determina si el almacenamiento en la celda es temporal o no
  let temporalCrMin = false; //Determina si el almacenamiento en la celda es temporal o no
  //Primero revisa si hay una planta en crecimiento minimo o en cortoplazo en una celda
  cortoPlazoSel.value = cortoPlazos.value.find((c) => { if (c.cr_plazo_id.celda_id.no_celda === no_celda.value) return c })
  crMinSel.value = crMins.value.find((c) => { if (c.cr_min_id.celda_id.no_celda === no_celda.value) return c })
  //SI no se encontro una conservacion en una celda principal, busca en una temporal
  if (cortoPlazoSel.value === undefined) {
    cortoPlazoSel.value = cortoPlazos.value.find((c) => { if (c.celda_id.no_celda === no_celda.value) return c })
    if (cortoPlazoSel.value !== undefined) {
      temporalCorto = true
    }
  }
  if (crMinSel.value === undefined) {
    crMinSel.value = crMins.value.find((c) => { if (c.celda_id.no_celda === no_celda.value) return c })
    if (crMinSel.value !== undefined) {
      temporalCrMin = true
    }
  }
  info.value = '';
  //Solo puede haber una planta sobre un protcolo a la vez, por lo tanto si es de crecimiento minimo
  //No puede haber una de corto plazo en la misma celda y viceversa
  //Puede haber una excepcion en caso de almacenamiento temporal
  if (cortoPlazoSel.value !== undefined && temporalCorto === false) {
    info.value = `${info.value} ${cortoPlazoSel.value.cr_plazo_id.planta_id.numero_trazabilidad} ${cortoPlazoSel.value.cr_plazo_id.planta_id.nombre_comun} ${cortoPlazoSel.value.cr_plazo_id.planta_id.nombre_cientifico} en protocolo de corto plazo`
  } else if (cortoPlazoSel.value !== undefined && temporalCorto === true) {
    info.value = `${info.value} ${cortoPlazoSel.value.cr_plazo_id.planta_id.numero_trazabilidad} ${cortoPlazoSel.value.cr_plazo_id.planta_id.nombre_comun} ${cortoPlazoSel.value.cr_plazo_id.planta_id.nombre_cientifico} almacenamiento temporal en protocolo de corto plazo`
  }
  if (crMinSel.value !== undefined && temporalCrMin === false) {
    info.value = `${info.value} ${crMinSel.value.cr_min_id.planta_id.numero_trazabilidad} ${crMinSel.value.cr_min_id.planta_id.nombre_comun} ${crMinSel.value.cr_min_id.planta_id.nombre_cientifico} en protocolo de corto plazo`
  } else if (crMinSel.value !== undefined && temporalCrMin === true) {
    info.value = `${info.value} ${crMinSel.value.cr_min_id.planta_id.numero_trazabilidad} ${crMinSel.value.cr_min_id.planta_id.nombre_comun} ${crMinSel.value.cr_min_id.planta_id.nombre_cientifico} almacenamiento temporal en protocolo de corto plazo`
  }
  mostrarInfoModal.value = true;
}

function calcularNoCelda(nivel: number, columna: number, sector: string): string {
  const cuartos = new Map([
    ['Cuarto 1', 'C1'],
    ['Cuarto 2', 'C2'],
    ['Cuarto 3', 'C3'],
    ['Cuarto 4', 'C4'],
  ]);
  const anaqueles = new Map([
    ['Anaquel 1', 'A1'],
    ['Anaquel 2', 'A2'],
    ['Anaquel 3', 'A3'],
    ['Anaquel 4', 'A4'],
  ]);
  const sectores = new Map([
    ['Sector A', 'SA'],
    ['Sector B', 'SB'],
    ['Sector C', 'SC'],
    ['Sector D', 'SD'],
  ]);

  const cuarto = cuartos.get(cuartoSeleccionado.value) ?? 'C1';
  const anaquel = anaqueles.get(anaquelSeleccionado.value) ?? 'A1';
  const sectorCode = sectores.get(sector) ?? 'SA';
  const fila = `N${nivel + 1}`;
  const pos = `G${(columna % 6) + 1}`;
  return `${cuarto}${anaquel}${fila}${sectorCode}${pos}`;
}


function cerrarInfoModal() {
  mostrarInfoModal.value = false;
}

const mostrarAlerta = ref(false);

onMounted(() => {
  if (localStorage.getItem('operacionExitosa') === 'true') {
    mostrarAlerta.value = true;
    localStorage.removeItem('operacionExitosa');
  }
});

</script>

<style scoped>
.table-auto {
  width: 100%;
  border-collapse: collapse;
}
</style>
