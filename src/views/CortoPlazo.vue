<template>
  <AlertaExito :mostrar="mostrarAlerta" @ocultar="mostrarAlerta = false" />
  <AlertaError :mostrar="mostrarAlerta" @ocultar="mostrarAlerta = false" />
  <div class="w-full h-full bg-white">
    <h1 class="text-4xl font-bold text-green-600 mb-10">Corto Plazo</h1>

    <!-- Barra de búsqueda -->
    <div class="flex items-center mb-4">
      <div class="relative">
        <input v-model="searchQuery" @input="currentPage = 1" placeholder="Buscar planta"
          class="pl-10 pr-4 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-green-500" />
        <i class="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
      </div>
      <button class="ml-4 px-4 py-2 bg-green-100 text-green-700 rounded-full border border-green-700 hover:bg-green-200"
        @click="redirectToAddCortoPlazo" v-if="rol !== Roles_validos.consulta">
        Añadir protocolo
      </button>
      <div>
        <label for="excel-upload" v-if="rol !== Roles_validos.consulta"
          class="ml-4 px-4 py-2 bg-green-100 text-green-700 rounded-full border border-green-700 hover:bg-green-200">Importar
          archivo Excel</label>
        <input v-if="rol !== Roles_validos.consulta" id="excel-upload" type="file" accept=".xlsx" @change="handleFileSelection" />
        <button v-if="rol !== Roles_validos.consulta"
          class="ml-4 px-4 py-2 bg-green-100 text-green-700 rounded-full border border-green-700 hover:bg-green-200"
          @click="descargarEjemploExcel"> Descargar plantilla Excel
        </button>
      </div>
    </div>
    <div class="overflow-x-auto bg-white rounded-lg shadow">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-50">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">ID</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Número de
              trazabilidad</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Planta</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Fecha
              Establecimiento</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Último
              Subcultivo</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Siguiente
              Subcultivo</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">N° de
              Subcultivos</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Celda</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Acciones</th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <tr v-for="conservacion in filteredconservaciones" :key="conservacion.id_cr_plazo"
            :class="{ 'bg-gray-100': conservacion.estado === EstadoCortoPlazo.inactivo }">
            <td class="px-4 py-3">{{ conservacion.id_cr_plazo }}</td>
            <td class="px-4 py-3">{{ conservacion.planta_id.numero_trazabilidad }}</td>
            <td class="px-4 py-3">{{ conservacion.planta_id.nombre_comun + ' ' +
              conservacion.planta_id.nombre_cientifico }}</td>
            <td class="px-4 py-3">{{ formatearFecha(String(conservacion.cm_fecha_establecimiento)) }}</td>
            <td class="px-4 py-3">{{ formatearFecha(String(conservacion.fecha_ult_inspeccion)) }}</td>
            <td class="px-4 py-3">{{ formatearFecha(String(conservacion.fecha_sig_inspeccion)) }}</td>
            <td class="px-4 py-3">{{ conservacion.no_subcultivos }}</td>
            <td class="px-4 py-3">{{ conservacion.celda_id.no_celda }}</td>
            <td class="px-4 py-3 text-center whitespace-nowrap">
              <i class="fas fa-eye text-blue-500 cursor-pointer icon-hover" @click="verConservacion(conservacion)"></i>
              <template v-if="conservacion.estado !== EstadoCortoPlazo.inactivo">
                <i class="fas fa-edit text-yellow-500 cursor-pointer ml-2 icon-hover"
                  @click="EditarCortoPlazo(conservacion.id_cr_plazo)" v-if="rol === Roles_validos.admin || rol === Roles_validos.curador"></i>
                <i class="fas fa-trash-alt text-red-500 cursor-pointer ml-2 icon-hover" v-if="rol === Roles_validos.admin || rol === Roles_validos.curador"
                  @click="openDeleteModal(conservacion)"></i>
              </template>
              <template v-else>
                <i class="fas fa-sync-alt text-green-500 cursor-pointer ml-2 icon-hover" v-if="rol === Roles_validos.admin || rol === Roles_validos.curador"
                  @click="mostrarReactivationModal(conservacion)"></i>
              </template>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Paginación -->
    <div class="flex justify-center mt-4">
      <nav class="inline-flex border border-gray-300 rounded overflow-hidden text-green-600">
        <!-- Anterior -->
        <button @click="goToPage(currentPage - 1)" :disabled="currentPage === 1"
          class="px-3 py-1 border-r border-gray-300 hover:bg-green-100 disabled:opacity-50">
          &lt;
        </button>

        <!-- Páginas -->
        <button v-for="page in totalPages" :key="page" @click="goToPage(page)"
          class="px-3 py-1 border-r border-gray-300 hover:bg-gray-100"
          :class="{ 'bg-green-100 font-bold': currentPage === page }">
          {{ page }}
        </button>

        <!-- Siguiente -->
        <button @click="goToPage(currentPage + 1)" :disabled="currentPage === totalPages"
          class="px-3 py-1 hover:bg-gray-100 disabled:opacity-50">
          &gt;
        </button>
      </nav>
    </div>

    <!-- Modal de Información Adicional -->
    <div v-if="isModalVisible" class="fixed z-10 inset-0 overflow-y-auto">
      <div class="flex items-center justify-center min-h-screen px-4">
        <div class="bg-white rounded-lg shadow-xl w-full max-w-md p-6">
          <h2 class="text-lg font-bold mb-4">Información adicional</h2>
          <p><strong>ID:</strong> {{ conservacionSeleccionado.id_cr_plazo }}</p>
          <p><strong>Número de trazabilidad de la planta:</strong> {{
            conservacionSeleccionado.planta_id.numero_trazabilidad
          }}</p>
          <p><strong>Nombre de la planta:</strong> {{ conservacionSeleccionado.planta_id.nombre_comun }}</p>
          <p><strong>Nombre científico de la planta:</strong> {{ conservacionSeleccionado.planta_id.nombre_cientifico }}
          </p>
          <p><strong>Medio de precultivo:</strong> {{ conservacionSeleccionado.medio_cultivo }}</p>
          <p><strong>Concentracion Medio:</strong> {{ conservacionSeleccionado.concentracion_medio }}</p>
          <p><strong>Fuente de Carbono:</strong> {{ conservacionSeleccionado.fuente_carbono }}</p>
          <p><strong>Concentracion de Fuente de carbono:</strong> {{
            conservacionSeleccionado.concentracion_fuente_carbono
          }}</p>
          <p><strong>Temperatura de Incubación:</strong> {{ conservacionSeleccionado.temperatura_incubacion }}</p>
          <p><strong>Periodo de concervacion:</strong> {{ conservacionSeleccionado.periodo_conservacion }}</p>
          <p><strong>Fecha de Establecimiento:</strong> {{
            formatearFecha(String(conservacionSeleccionado.cm_fecha_establecimiento)) }}</p>
          <p><strong>Ultimo Subcultivo:</strong> {{
            formatearFecha(String(conservacionSeleccionado.fecha_ult_inspeccion)) }}
          </p>
          <p><strong>Siguiente Subcultivo:</strong> {{
            formatearFecha(String(conservacionSeleccionado.fecha_sig_inspeccion))
            }}</p>
          <p><strong>Numero de subcultivos:</strong> {{ conservacionSeleccionado.no_subcultivos }}</p>
          <p><strong>Celda:</strong> {{ conservacionSeleccionado.celda_id.no_celda || 'N/D' }}</p>
          <p v-if="celdaTemporalSeleccionada.celda_id"><strong>Celda temporal:</strong> {{
            celdaTemporalSeleccionada.celda_id.no_celda || 'N/D' }}</p>
          <p><strong>Estado:</strong> {{ conservacionSeleccionado.estado }}</p>
          <p><strong>Fecha de registro: </strong> {{ formatearFecha(String(conservacionSeleccionado.created_at)) }}</p>
          <button @click="cerrarModal" class="mt-4 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
            Cerrar
          </button>
        </div>
      </div>
    </div>
    <!-- Reactivation Confirmation Modal -->
    <div v-if="isReactivationModalVisible" class="fixed z-10 inset-0 overflow-y-auto">
      <div class="flex items-center justify-center min-h-screen px-4">
        <div class="bg-white rounded-lg overflow-hidden shadow-xl transform transition-all sm:max-w-md sm:w-full">
          <div class="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
            <h3 class="text-lg leading-6 font-medium text-gray-900">Confirmación de Reactivación</h3>
            <div class="mt-2">
              <p>¿Estás seguro de que deseas reactivar esta solución?</p>
              <!-- Mensaje de error-->
              <p v-if="reactivationError" class="mt-2 text-red-500">
                Contraseña incorrecta. Por favor, intenta de nuevo.
              </p>
              <input v-model="reactivationPassword" type="password" placeholder="Contraseña" required
                class="mt-2 px-4 py-2 border rounded-md w-full" />
              <p v-if="justificationError" class="mt-2 text-red-500">
                La justificación no puede estar vacía.
              </p>
              <textarea v-model="reactJustificacion" placeholder="Justificación de reactivación" required
                class="mt-2 px-4 py-2 border rounded-md w-full resize-none"></textarea>
            </div>
          </div>
          <div class="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
            <button @click="reactivateCortoPlazo"
              class="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-green-600 text-base font-medium text-white hover:bg-green-700 sm:ml-3 sm:w-auto sm:text-sm">
              Reactivar
            </button>
            <button @click="closeReactivationModal"
              class="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm">
              Cancelar
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Delete Confirmation Modal -->
    <div v-if="isDeleteModalVisible === true" class="fixed z-10 inset-0 overflow-y-auto">
      <div class="flex items-center justify-center min-h-screen px-4">
        <div class="bg-white rounded-lg overflow-hidden shadow-xl transform transition-all sm:max-w-md sm:w-full">
          <div class="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
            <h3 class="text-lg leading-6 font-medium text-gray-900">Confirmación de Eliminación</h3>
            <div class="mt-2">
              <p>¿Estás seguro de que deseas eliminar esta planta?</p>
              <!-- Mensaje de error-->
              <p v-if="deleteError" class="mt-2 text-red-500">
                Contraseña incorrecta. Por favor, intenta de nuevo.
              </p>
              <input v-model="deletePassword" type="password" placeholder="Contraseña" required
                class="mt-2 px-4 py-2 border rounded-md w-full" />
              <p v-if="justificationError" class="mt-2 text-red-500">
                La justificación no puede estar vacía.
              </p>
              <textarea v-model="deleteJustificacion" placeholder="Justificación de eliminación" required
                class="mt-2 px-4 py-2 border rounded-md w-full resize-none"></textarea>
            </div>
          </div>
          <div class="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
            <button @click="deleteconservacion"
              class="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-red-600 text-base font-medium text-white hover:bg-red-700 sm:ml-3 sm:w-auto sm:text-sm">
              Eliminar
            </button>
            <button @click="closeDeleteModal"
              class="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm">
              Cancelar
            </button>
          </div>
        </div>
      </div>
    </div>


    <!-- Modal de Confirmación -->
    <div v-if="showModal" class="fixed z-10 inset-0 overflow-y-auto">
      <div class="flex items-center justify-center min-h-screen px-4">
        <div class="bg-white rounded-lg overflow-hidden shadow-xl transform transition-all sm:max-w-md sm:w-full">
          <div class="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
            <h3 class="text-lg leading-6 font-medium text-gray-900">Confirmar importación</h3>
            <div class="mt-2">
              <p>¿Estás seguro de importar este archivo a la base de datos?</p>
              <div class="px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                <button @click="sendToBackend"
                  class="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-green-600 text-base font-medium text-white hover:bg-green-700 sm:ml-3 sm:w-auto sm:text-sm">Importar</button>
                <button @click="cancelUpload"
                  class="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm">Cancelar</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Modal de Error -->
  <div v-if="showErrorModal" class="fixed z-10 inset-0 overflow-y-auto">
    <div class="flex items-center justify-center min-h-screen px-4">
      <div
        class="bg-white rounded-lg shadow-xl w-full max-w-md p-6 relative border-t-4 border-red-500 flex flex-col items-center text-center">

        <!-- Ícono X grande y centrado -->
        <div class="mb-4">
          <div class="w-24 h-24 rounded-full bg-red-100 flex items-center justify-center shadow-lg">
            <svg class="w-14 h-14 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10" fill="rgba(255, 0, 0, 0.15)" />
              <path stroke-linecap="round" stroke-linejoin="round" d="M15 9l-6 6m0-6l6 6" />
            </svg>
          </div>
        </div>

        <!-- Título y mensaje -->
        <h2 class="text-xl font-bold text-red-600 mb-2">Error</h2>
        <p class="text-gray-700 mb-6">{{ errorMessage }}</p>

        <!-- Botón cerrar -->
        <button @click="showErrorModal = false" class="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">
          Cerrar
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import AlertaExito from '../components/AlertaExito.vue';
import AlertaError from '../components/AlertaError.vue';
import { Celda_temporal_cr_plazo, Corto_plazo, Usuarios } from '../utils/types/types';
import { JwtService } from '../services/jwt.service';
import { Corto_plazoService } from '../services/corto-plazo.service';
import { UsuariosService } from '../services/usuarios.service';
import { LogsService } from '../services/logs.service';
import { EstadoCortoPlazo, Roles_validos } from '../utils/types/enums';
import { CortosPlazosDto, LogsDto } from '../utils/types/dtos';
import * as XLSX from 'xlsx';


const mostrarAlerta = ref(false);

const jwtService = new JwtService();
const cortoPlazoService = new Corto_plazoService(jwtService);
const usuariosService = new UsuariosService(jwtService);
const logsService = new LogsService(jwtService);

const isDeleteModalVisible = ref<boolean>(false)
const conservacionSeleccionado = ref<Corto_plazo>()
const celdaTemporalSeleccionada = ref<Celda_temporal_cr_plazo>()
const deletePassword = ref('')
const deleteError = ref(false)
const deleteJustificacion = ref('')
const reactJustificacion = ref('')
const justificationError = ref(false)

const router = useRouter()

const conservaciones = ref<Corto_plazo[]>([]);
const usuarioIniciado = ref<Usuarios>();
const rol = ref<string>();

onMounted(async () => {

  const id_usuario: number = Number(await jwtService.getSub());
  rol.value = await jwtService.getRol();
  const response = await cortoPlazoService.getCortoPlazos(); //Obtiene los registros en la bd
  conservaciones.value = response;

  usuarioIniciado.value = await usuariosService.getUsuarioPorID(id_usuario); //Obtiene el usuario que inició sesión

  if (localStorage.getItem('operacionExitosa') === 'true' || localStorage.getItem('operacionFallida') === 'true') {
    mostrarAlerta.value = true;
    localStorage.removeItem('operacionExitosa');
    localStorage.removeItem('operacionFallida');
  }
});


const searchQuery = ref('')
// Filtrar según la búsqueda
const filteredconservaciones = computed(() => {
  return conservaciones.value.filter(sol =>
    Object.values(sol).some(v =>
      String(v).toLowerCase().includes(searchQuery.value.toLowerCase())
    )
  )
})

const currentPage = ref(1)
const itemsPerPage = 7





const totalPages = computed(() => Math.ceil(filteredconservaciones.value.length / itemsPerPage))

function goToPage(page) {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page
  }
}

async function verConservacion(conservacion: Corto_plazo) {
  console.log(conservacion)
  conservacionSeleccionado.value = conservacion;
  celdaTemporalSeleccionada.value = await cortoPlazoService.getCeldaTemporal(conservacion.id_cr_plazo);
  isModalVisible.value = true
}

function cerrarModal() {
  isModalVisible.value = false
}

function redirectToAddCortoPlazo() {
  router.push({ name: 'AgregarCortoPlazo' })
}

function EditarCortoPlazo(id_cr_plazo) {
  router.push({ name: 'EditarCortoPlazo', params: { id_cr_plazo } })
}

function formatearFecha(fechaIso: string): string {
  const fecha = new Date(fechaIso)
  return fecha.toLocaleDateString('es-MX', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}


async function openDeleteModal(conservacion: Corto_plazo) {
  conservacionSeleccionado.value = conservacion;
  isDeleteModalVisible.value = true
  deleteError.value = false
}

function closeDeleteModal() {
  isDeleteModalVisible.value = false
  deletePassword.value = ''
  deleteJustificacion.value = ''
  justificationError.value = false
  deleteError.value = false
}
const isModalVisible = ref(false)
const isReactivationModalVisible = ref(false)
const reactivationPassword = ref('')
const reactivationError = ref(false)

async function mostrarReactivationModal(conservacion: Corto_plazo) {
  console.log(conservacion)
  conservacionSeleccionado.value = conservacion;
  isReactivationModalVisible.value = true
  reactivationError.value = false
}

function closeReactivationModal() {
  isReactivationModalVisible.value = false
  reactivationPassword.value = ''
  reactivationError.value = false
}

const expectedColumns = [
  'medio_cultivo',
  'concentracion_medio',
  'fuente_carbono',
  'concentracion_fuente_carbono',
  'temperatura_incubacion',
  'periodo_conservacion',
  'cm_fecha_establecimiento',
  'fecha_ult_inspeccion',
  'fecha_sig_inspeccion',
  'no_subcultivos',
  'numero_trazabilidad',
  'no_celda',
  'celda_temporal',
  'username',
  'estado',
  'observaciones'
];

const showModal = ref(false);
const parsedData = ref([]);
const showErrorModal = ref(false);
const errorMessage = ref('');

function handleFileSelection(event: Event) {
  const file = (event.target as HTMLInputElement).files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = async (e) => {
    const data = e.target?.result;
    if (!data) return;

    // 1) Al leer el workbook habilitas cellDates:
    const workbook = XLSX.read(data, {
      type: 'array',
      cellDates: true,
    });

    const sheet = workbook.Sheets[workbook.SheetNames[0]];

    // 2) Aquí ya no pones cellDates, solo raw y dateNF si quieres formatear:
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const jsonData: any[] = XLSX.utils.sheet_to_json(sheet, {
      raw: true,          // lee fechas como Date u ISO strings según cellDates
      dateNF: 'yyyy-mm-dd' // formatea esas fechas a "2025-05-10"
    });

    if (!validateColumns(jsonData)) {
      errorMessage.value = 'Las columnas del archivo no coinciden con los datos esperados';
      showErrorModal.value = true;
      return;
    }

    // 3) Normaliza cualquier serial (si aún quedase alguno):
    parsedData.value = jsonData.map(row => {
      const estadoNormalizado = normalizeEstado(row.estado);
      console.log(`Original: ${row.estado}, Normalizado: ${estadoNormalizado}`);

      return {
        ...row,
        concentracion_medio: String(row.concentracion_medio),
        estado: estadoNormalizado,
        no_subcultivos: Number(row.no_subcultivos),
        cm_fecha_establecimiento: normalizeDate(row.cm_fecha_establecimiento),
        fecha_ult_inspeccion: normalizeDate(row.fecha_ult_inspeccion),
        fecha_sig_inspeccion: normalizeDate(row.fecha_sig_inspeccion),
      };
    });

    showModal.value = true;
  };

  reader.readAsArrayBuffer(file);
}
/**
 * Convierte un serial de Excel (número) a cadena ISO "YYYY-MM-DD"
 */
function excelSerialToIso(serial: number): string {
  // Excel cuenta días desde 1899‑12‑31
  const utcDays = serial - 25569;
  const utcMillis = utcDays * 24 * 60 * 60 * 1000;
  const date = new Date(utcMillis);
  return date.toISOString().slice(0, 10);
}
/**
 * Normaliza distintos formatos de fecha a "YYYY-MM-DD"
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function normalizeDate(val: any): string {
  if (val instanceof Date) {
    return val.toISOString().slice(0, 10);
  }
  if (typeof val === 'number') {
    return excelSerialToIso(val);
  }
  if (typeof val === 'string') {
    // ya ISO sin hora
    if (/^\d{4}-\d{2}-\d{2}/.test(val)) {
      return val.slice(0, 10);
    }
    // formato DD/MM/YYYY o DD/MM/YY
    const parts = val.split('/');
    if (parts.length === 3) {
      let [d, m, y] = parts;
      d = d.padStart(2, '0');
      m = m.padStart(2, '0');
      if (y.length === 2) y = '20' + y;
      return `${y}-${m}-${d}`;
    }
  }
  throw new Error(`Formato de fecha no reconocido: ${val}`);
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function validateColumns(data: any[]): boolean {
  if (data.length === 0) return false;
  const fileColumns = Object.keys(data[0]);
  return expectedColumns.every((col) => fileColumns.includes(col));
}


function normalizeEstado(estado: string): EstadoCortoPlazo {
  const estadosMap: Record<string, EstadoCortoPlazo> = {
    'Inspeccionado': EstadoCortoPlazo.inspeccionado,
    'Próximo para mantenimiento': EstadoCortoPlazo.prox_mant,
    'Requiere mantenimiento': EstadoCortoPlazo.sin_mant,
    'Inactivo': EstadoCortoPlazo.inactivo,
    'No especificado': EstadoCortoPlazo.no_especificado
  };

  return estadosMap[estado] || EstadoCortoPlazo.no_especificado;
}

async function sendToBackend() {
  try {
    // re-hidrata los tipos correctamente
    // Antes de enviar al backend
    console.log("Payload final:", JSON.stringify(parsedData.value, null, 2));

    // Verificación adicional de datos
    const invalidItems = parsedData.value.filter(item => {
      return !item.numero_trazabilidad || !item.username || !item.no_celda;
    });

    if (invalidItems.length > 0) {
      alert(`${invalidItems.length} registros tienen campos requeridos vacíos`);
      return;
    }

    const payload: CortosPlazosDto[] = parsedData.value.map(r => ({
      ...r,
      no_subcultivos: Number(r.no_subcultivos),
      concentracion_medio: String(r.concentracion_medio),
      // el resto de campos ya vienen bien
    }));

    const isValid = payload.every(item => {
      return item.numero_trazabilidad && item.username && item.no_celda;
    });

    if (!isValid) {
      alert('Algunos registros tienen campos requeridos vacíos');
      return;
    }

    await cortoPlazoService.registroMasivoCortoPlazo(payload);
    alert('Datos importados correctamente');
    showModal.value = false;
  } catch (err) {
    if (err.response?.data?.message) {
      alert(`Error del servidor: ${err.response.data.message}`);
    } else if (err.response?.data) {
      alert(`Error del servidor: ${JSON.stringify(err.response.data)}`);
    } else {
      alert('Error de conexión con el servidor');
    }
    parsedData.value = [];
  }
}

function cancelUpload() {
  showModal.value = false;
  parsedData.value = [];
}

/**
 * Verifica si alguno de los campos está vacío o incorrecto
 * en la desactivación de un registro
 */
function verificarCamposDelete() {
  // Verificar si la justificación o la contraseña está vacía
  if (deleteJustificacion.value.trim() === '' || deletePassword.value.trim() === '') {
    if (deleteJustificacion.value.trim() === '') {
      justificationError.value = true;
      setTimeout(() => {
        justificationError.value = false;
      }, 3000);

    }
    if (deletePassword.value.trim() === '') {
      deleteError.value = true;
      setTimeout(() => {
        deleteError.value = false;
      }, 3000);
    }
    return;
  }
}


/**
 * Verifica si alguno de los campos está vacío o incorrecto
 * en la reactivación de un registro
 */
function verificarCamposReactivacion() {
  // Verificar si la justificación o la contraseña está vacía
  if (reactJustificacion.value.trim() === '' || reactivationPassword.value.trim() === '') {
    if (reactJustificacion.value.trim() === '') {
      justificationError.value = true;
      setTimeout(() => {
        justificationError.value = false;
      }, 3000);

    }
    if (reactivationPassword.value.trim() === '') {
      deleteError.value = true;
      setTimeout(() => {
        deleteError.value = false;
      }, 3000);
    }
    return;
  }
}

async function deleteconservacion() {
  verificarCamposDelete();
  if (await usuariosService.compararContrasena(deletePassword.value, Number(jwtService.getSub()))) {
    try {
      //Si el estado es diferente de inactivo, lo cambia a inactivo
      await cortoPlazoService.des_reacCrPlazo(conservacionSeleccionado.value.id_cr_plazo);
      closeDeleteModal();
      const log: LogsDto = {
        usuario: usuarioIniciado.value.username + ' ' +
          usuarioIniciado.value.nombres + ' ' +
          usuarioIniciado.value.apellidos,
        accion: 'DESACTIVAR PLANTA EN CONSERVACIÓN DE CORTO PLAZO',
        modulo: 'Corto plazo',
        descripcion: `El usuario ${usuarioIniciado.value.nombres + ' ' +
          usuarioIniciado.value.apellidos} con código ${usuarioIniciado.value.username},
        desactivó el protocolo de conservación de corto plazo con id ${conservacionSeleccionado.value.id_cr_plazo} en la planta con número de trazabilidad ${conservacionSeleccionado.value.planta_id.numero_trazabilidad}.`,
        justificacion: deleteJustificacion.value
      }
      await logsService.crearLog(log);
      console.log('Protocolo corto plazo desactivado', conservacionSeleccionado.value);
      conservaciones.value = await cortoPlazoService.getCortoPlazos();
    } catch (error) {
      console.error(error);
      //Agregar pantalla modal de error
    }

  } else {
    // Limpiar los errores después de unos segundos
    setTimeout(() => {
      deleteError.value = false
      justificationError.value = false
    }, 3000)
  }
}

async function reactivateCortoPlazo() {
  verificarCamposReactivacion();
  if (await usuariosService.compararContrasena(reactivationPassword.value, Number(jwtService.getSub()))) {
    try {
      //Si el estado es igual a inactivo, lo cambia a no_especificado (luego el back se encaga
      // de darle un estado automaticamente)
      await cortoPlazoService.des_reacCrPlazo(conservacionSeleccionado.value.id_cr_plazo);
      closeReactivationModal();
      const log: LogsDto = {
        usuario: usuarioIniciado.value.username + ' ' +
          usuarioIniciado.value.nombres + ' ' +
          usuarioIniciado.value.apellidos,
        accion: 'REACTIVAR PLANTA EN CONSERVACIÓN DE CORTO PLAZO',
        modulo: 'Corto plazo',
        descripcion: `El usuario ${usuarioIniciado.value.nombres + ' ' +
          usuarioIniciado.value.apellidos} con código ${usuarioIniciado.value.username},
        reactivó el protocolo de conservación de corto plazo con id ${conservacionSeleccionado.value.id_cr_plazo} en la planta con número de trazabilidad ${conservacionSeleccionado.value.planta_id.numero_trazabilidad}.`,
        justificacion: reactJustificacion.value
      }
      await logsService.crearLog(log);
      reactJustificacion.value = ''
      console.log('Protocolo corto plazo reactivado', conservacionSeleccionado.value);
      conservaciones.value = await cortoPlazoService.getCortoPlazos();
    } catch (error) {
      console.error(error);
      //Agregar pantalla modal de error
    }

  } else {
    deleteError.value = true
    setTimeout(() => (reactivationError.value = false), 3000)
  }
}

function descargarEjemploExcel() {
  const ejemploData = [{
    medio_cultivo: 'MS',
    concentracion_medio: '1x',
    fuente_carbono: 'sacarosa',
    concentracion_fuente_carbono: '30 g/L',
    temperatura_incubacion: '25°C',
    periodo_conservacion: '4 semanas',
    cm_fecha_establecimiento: '2025-05-31 00:00:00',
    fecha_ult_inspeccion: '2025-05-31 00:00:00',
    fecha_sig_inspeccion: '2025-07-31 00:00:00',
    no_subcultivos: 0,
    planta_id: 0,
    estado: 'no_especificado',
    celda_id: 0,
    celda_temporal: '',
    responsable_id: 0,
    observaciones: 'ninguna'
  }];

  const worksheet = XLSX.utils.json_to_sheet(ejemploData);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Ejemplo');

  XLSX.writeFile(workbook, 'ejemplo_corto_plazo.xlsx');
}

</script>


<style scoped>
.table th,
.table td {
  text-align: left;
}

.file-upload {
  position: relative;
  display: inline-block;
}


.upload-button:hover {
  background-color: #aef0b5;
}

input[type="file"] {
  display: none;
}

.icon-hover {
  cursor: pointer;
  transition: transform 0.2s ease;
}

.icon-hover:hover {
  transform: scale(1.25);
}
</style>
