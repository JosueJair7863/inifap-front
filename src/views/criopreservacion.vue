<!-- eslint-disable vue/multi-word-component-names -->
<!-- eslint-disable vue/multi-word-component-names -->
<template>
  <AlertaExito :mostrar="mostrarAlerta" @ocultar="mostrarAlerta = false" />
  <AlertaError :mostrar="mostrarAlerta" @ocultar="mostrarAlerta = false" />
  <div class="w-full h-full bg-white">
    <h1 class="text-4xl font-bold text-green-600 mb-10">Criopreservacion</h1>

    <!-- Barra de búsqueda -->
    <div class="flex items-center mb-4">
      <div class="relative">
        <input v-model="searchQuery" @input="currentPage = 1" placeholder="Buscar planta"
          class="pl-10 pr-4 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-green-500" />
        <i class="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
      </div>
      <button class="ml-4 px-4 py-2 bg-green-100 text-green-700 rounded-full border border-green-700 hover:bg-green-200"
        v-if="rol !== Roles_validos.consulta" @click="redirectToAddcriopreservacion">
        Añadir criopreservacion
      </button>
      <div>
        <label for="excel-upload"
          class="ml-4 px-4 py-2 bg-green-100 text-green-700 rounded-full border border-green-700 hover:bg-green-200"
          v-if="rol !== Roles_validos.consulta">Importar
          archivo Excel</label>
        <input id="excel-upload" type="file" accept=".xlsx" @change="handleFileSelection"
          v-if="rol !== Roles_validos.consulta" />
        <button
          class="ml-4 px-4 py-2 bg-green-100 text-green-700 rounded-full border border-green-700 hover:bg-green-200"
          v-if="rol !== Roles_validos.consulta" @click="descargarEjemploExcelCriopreservacion"> Descargar plantilla
          Excel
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
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Técnica</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Fecha
              Establecimiento</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Fecha
              última recuperación</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Fecha
              siguiente recuperación</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Celda</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Acciones</th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <tr v-for="criopreservacion in filteredCriopreservaciones" :key="criopreservacion.id_criop"
            :class="{ 'bg-gray-100': criopreservacion.estado === EstadoCrio.inactivo }">
            <td class="px-4 py-3">{{ criopreservacion.id_criop }}</td>
            <td class="px-4 py-3">{{ criopreservacion.planta_id.numero_trazabilidad }}</td>
            <td class="px-4 py-3">{{ criopreservacion.planta_id.nombre_comun + ' ' +
              criopreservacion.planta_id.nombre_cientifico }}</td>
            <td class="px-4 py-3">{{ criopreservacion.tecnica }}</td>
            <td class="px-4 py-3">{{ formatearFecha(String(criopreservacion.fecha_establecimiento)) }}</td>
            <td class="px-4 py-3">{{ formatearFecha(String(criopreservacion.fecha_ultima_recuperacion)) }}</td>
            <td class="px-4 py-3">{{ formatearFecha(String(criopreservacion.fecha_sig_recuperacion)) }}</td>
            <td class="px-4 py-3">{{ criopreservacion.celda }}</td>
            <td class="px-4 py-3 text-center whitespace-nowrap">
              <i class="fas fa-eye text-blue-500 icon-hover" @click="verCriopreservacion(criopreservacion)"></i>
              <template v-if="criopreservacion.estado !== EstadoCrio.inactivo">
                <i class="fas fa-edit text-yellow-500 ml-2 icon-hover"
                  @click="editarcriopreservacion(criopreservacion.id_criop)" v-if="rol === Roles_validos.admin || rol === Roles_validos.curador"></i>
                <i class="fas fa-trash-alt text-red-500 ml-2 icon-hover" @click="openDeleteModal(criopreservacion)" v-if="rol === Roles_validos.admin || rol === Roles_validos.curador"></i>
              </template>
              <template v-else>
                <i class="fas fa-sync-alt text-green-500 ml-2 icon-hover"
                  @click="mostrarReactivationModal(criopreservacion)" v-if="rol === Roles_validos.admin || rol === Roles_validos.curador"></i>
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
          <p><strong>ID:</strong> {{ criopreservacionSeleccionado.id_criop }}</p>
          <p><strong>Número de trazabilidad:</strong> {{ criopreservacionSeleccionado.planta_id.numero_trazabilidad }}
          </p>
          <p><strong>Planta:</strong> {{ criopreservacionSeleccionado.planta_id.nombre_comun + ' ' +
            criopreservacionSeleccionado.planta_id.nombre_cientifico }}</p>
          <p><strong>Fecha de establecimiento:</strong> {{
            formatearFecha(String(criopreservacionSeleccionado.fecha_establecimiento)) }}</p>
          <p><strong>Tamaño del explante:</strong> {{ criopreservacionSeleccionado.tamano_explante }}</p>
          <p><strong>Medio de precultivo:</strong> {{ criopreservacionSeleccionado.medio_precultivo }}</p>
          <p><strong>Tiempo de precultivo:</strong> {{ criopreservacionSeleccionado.tiempo_precultivo }}</p>
          <p><strong>Concentracion Suc. precultivo:</strong> {{
            criopreservacionSeleccionado.concentracion_suc_precultivo }}
          </p>
          <p><strong>Concentracion de alginato:</strong> {{ criopreservacionSeleccionado.concentracion_alginato }}</p>
          <p><strong>Concentracion de cloruro:</strong> {{ criopreservacionSeleccionado.concentracion_cloruro }}</p>
          <p><strong>Tiempo de polimerizacion:</strong> {{ criopreservacionSeleccionado.tiempo_polimerizacion }}</p>
          <p><strong>Concentracion ls:</strong> {{ criopreservacionSeleccionado.concentracion_ls }}</p>
          <p><strong>Tiempo ls:</strong> {{ criopreservacionSeleccionado.tiempo_ls }}</p>
          <p><strong>Concentracion de sol recalentamiento:</strong> {{
            criopreservacionSeleccionado.concentracion_sol_recalentamiento }}</p>
          <p><strong>Tiempo de sol recalentamiento:</strong> {{ criopreservacionSeleccionado.tiempo_sol_recalentamiento
          }}
          </p>
          <p><strong>Tipo de Vitrificación:</strong> {{ criopreservacionSeleccionado.tipo_vitrificacion }}</p>
          <p><strong>Tiempo de verificacion:</strong> {{ criopreservacionSeleccionado.tiempo_vitrificacion }}</p>
          <p><strong>Medio de recuperacion:</strong> {{ criopreservacionSeleccionado.medio_recuperacion }}</p>
          <p><strong>RCV de recuperacion:</strong> {{ criopreservacionSeleccionado.rcv_recuperacion || 'N/D' }}</p>
          <p><strong>Estado:</strong> {{ criopreservacionSeleccionado.estado }}</p>
          <br>
          <p><strong>Fecha de última recuperación:</strong> {{
            formatearFecha(String(criopreservacionSeleccionado.fecha_ultima_recuperacion)) }}</p>
          <p><strong>Fecha de siguiente recuperación:</strong> {{
            formatearFecha(String(criopreservacionSeleccionado.fecha_sig_recuperacion)) }}</p>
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
            <button @click="reactivateCriopreservacion"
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
    <div v-if="isDeleteModalVisible" class="fixed z-10 inset-0 overflow-y-auto">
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
            <button @click="deleteCriopreservacion"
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
import { Criopreservacion, Usuarios, } from '../utils/types/types';
import { LogsService } from '../services/logs.service';
import { JwtService } from '../services/jwt.service';
import { UsuariosService } from '../services/usuarios.service';
import { CriopreservacionService } from '../services/criopreservacion.service';
import { EstadoCrio, Roles_validos } from '../utils/types/enums';
import { CriopreservacionesDTO, LogsDto } from '../utils/types/dtos';
import * as XLSX from 'xlsx';


const jwtService = new JwtService();
const usuariosService = new UsuariosService(jwtService);
const crioService = new CriopreservacionService(jwtService);
const logsService = new LogsService(jwtService);


const mostrarAlerta = ref(false);

const router = useRouter()

const criopreservaciones = ref<Criopreservacion[]>([])
const usuarioIniciado = ref<Usuarios>();
const rol = ref<string>();

const isDeleteModalVisible = ref(false)
const criopreservacionSeleccionado = ref<Criopreservacion>();
const deletePassword = ref('')
const deleteError = ref(false)
const deleteJustificacion = ref('')
const reactJustificacion = ref('')
const justificationError = ref(false)

const isModalVisible = ref(false)
const isReactivationModalVisible = ref(false)
const reactivationPassword = ref('')
const reactivationError = ref(false)

const searchQuery = ref('')


const currentPage = ref(1)
const itemsPerPage = 7





onMounted(async () => {
  const id_usuario = await Number(jwtService.getSub());
  criopreservaciones.value = await crioService.getCriopreservacion();
  usuarioIniciado.value = await usuariosService.getUsuarioPorID(id_usuario);
  rol.value = await jwtService.getRol();
  if (localStorage.getItem('operacionExitosa') === 'true' || localStorage.getItem('operacionFallida') === 'true') {
    mostrarAlerta.value = true;
    localStorage.removeItem('operacionExitosa');
    localStorage.removeItem('operacionFallida');
  }
});

// Filtrar según la búsqueda
const filteredCriopreservaciones = computed(() => {
  return criopreservaciones.value.filter(sol =>
    Object.values(sol).some(v =>
      String(v).toLowerCase().includes(searchQuery.value.toLowerCase())
    )
  )
})

const totalPages = computed(() => Math.ceil(filteredCriopreservaciones.value.length / itemsPerPage))


function goToPage(page) {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page
  }
}

function verCriopreservacion(criopreservacion) {
  criopreservacionSeleccionado.value = criopreservacion
  isModalVisible.value = true
}

function cerrarModal() {
  isModalVisible.value = false
}

function redirectToAddcriopreservacion() {
  router.push({ name: 'AgregarCriopreservacion' })
}

function editarcriopreservacion(id_criop) {
  router.push({ name: 'EditarCriopreservacion', params: { id_criop } })
}

function openDeleteModal(criopreservacion) {
  criopreservacionSeleccionado.value = criopreservacion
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

function mostrarReactivationModal(criopreservacion) {
  criopreservacionSeleccionado.value = criopreservacion
  isReactivationModalVisible.value = true
  reactivationError.value = false
}

function closeReactivationModal() {
  isReactivationModalVisible.value = false
  reactivationPassword.value = ''
  reactivationError.value = false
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

async function deleteCriopreservacion() {
  verificarCamposDelete();
  if (await usuariosService.compararContrasena(deletePassword.value, Number(jwtService.getSub()))) {
    try {
      //Si el estado es diferente a inactico, lo cambia a inactivo
      await crioService.des_reacCriop(criopreservacionSeleccionado.value.id_criop);
      closeDeleteModal();
      const log: LogsDto = {
        usuario: usuarioIniciado.value.username + ' ' +
          usuarioIniciado.value.nombres + ' ' +
          usuarioIniciado.value.apellidos,
        accion: 'DESCTIVAR PLANTA EN CONSERVACIÓN DE CRIOPRESERVACIÓN',
        modulo: 'Criopreservación',
        descripcion: `El usuario ${usuarioIniciado.value.nombres + ' ' +
          usuarioIniciado.value.apellidos} con código ${usuarioIniciado.value.username},
        desactivó el protocolo de conservación de criopreservación con id ${criopreservacionSeleccionado.value.id_criop} en la planta con número de trazabilidad ${criopreservacionSeleccionado.value.planta_id.numero_trazabilidad}.`
      }
      await logsService.crearLog(log);
      console.log('Protocolo criopreservación desactivado', criopreservacionSeleccionado.value);
      criopreservaciones.value = await crioService.getCriopreservacion();
    } catch (error) {
      console.error(error);
      //Agregar pantalla modal de error
    }

  } else {
    deleteError.value = true
    setTimeout(() => (reactivationError.value = false), 3000)
  }
}

async function reactivateCriopreservacion() {
  verificarCamposReactivacion();
  if (await usuariosService.compararContrasena(reactivationPassword.value, Number(jwtService.getSub()))) {
    try {
      //Si el estado es igual a inactivo, lo cambia a no_especificado (luego el back se encaga
      // de darle un estado automaticamente)
      await crioService.des_reacCriop(criopreservacionSeleccionado.value.id_criop);
      closeReactivationModal();
      const log: LogsDto = {
        usuario: usuarioIniciado.value.username + ' ' +
          usuarioIniciado.value.nombres + ' ' +
          usuarioIniciado.value.apellidos,
        accion: 'REACTIVAR PLANTA EN CONSERVACIÓN DE CRIOPRESERVACIÓN',
        modulo: 'Criopreservación',
        descripcion: `El usuario ${usuarioIniciado.value.nombres + ' ' +
          usuarioIniciado.value.apellidos} con código ${usuarioIniciado.value.username},
        reactivó el protocolo de conservación de criopreservación con id ${criopreservacionSeleccionado.value.id_criop} en la planta con número de trazabilidad ${criopreservacionSeleccionado.value.planta_id.numero_trazabilidad}.`
      }
      await logsService.crearLog(log);
      console.log('Protocolo criopreservación reactivado', criopreservacionSeleccionado.value);
      criopreservaciones.value = await crioService.getCriopreservacion();
    } catch (error) {
      console.error(error);
      //Agregar pantalla modal de error
    }

  } else {
    deleteError.value = true
    setTimeout(() => (reactivationError.value = false), 3000)
  }
}

const showModal = ref(false);
const parsedData = ref<CriopreservacionesDTO[]>([]);
const showErrorModal = ref(false);
const errorMessage = ref('');

const expectedColumns = [
  'tecnica',
  'tamano_explante',
  'medio_precultivo',
  'tiempo_precultivo',
  'concentracion_suc_precultivo',
  'concentracion_alginato',
  'concentracion_cloruro',
  'tiempo_polimerizacion',
  'concentracion_ls',
  'tiempo_ls',
  'concentracion_sol_recalentamiento',
  'tiempo_sol_recalentamiento',
  'medio_recuperacion',
  'rcv_recuperacion',
  'tipo_vitrificacion',
  'tiempo_vitrificacion',
  'fecha_establecimiento',
  'fecha_ultima_recuperacion',
  'fecha_sig_recuperacion',
  'observaciones',
  'estado',
  'celda',
  'numero_trazabilidad',
  'username'
];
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

function handleFileSelection(event: Event) {
  const file = (event.target as HTMLInputElement).files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (e) => {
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
      raw: false,          // lee fechas como Date u ISO strings según cellDates
      dateNF: 'yyyy-mm-dd' // formatea esas fechas a "2025-05-10"
    });

    if (!validateColumns(jsonData)) {
      errorMessage.value = 'Las columnas del archivo no coinciden con los datos esperados';
      showErrorModal.value = true;
      return;
    }

    // 3) Normaliza cualquier serial (si aún quedase alguno):
    parsedData.value = jsonData.map(row => ({
      ...row,
      fecha_establecimiento: normalizeDate(row.fecha_establecimiento),
      fecha_ultima_recuperacion: normalizeDate(row.fecha_ultima_recuperacion),
      fecha_sig_recuperacion: normalizeDate(row.fecha_sig_recuperacion),
    }));

    showModal.value = true;
  };

  reader.readAsArrayBuffer(file);
}


// eslint-disable-next-line @typescript-eslint/no-explicit-any
function validateColumns(data: any[]): boolean {
  if (data.length === 0) return false;
  const fileColumns = Object.keys(data[0]);
  return expectedColumns.every(col => fileColumns.includes(col));
}

async function sendToBackend() {
  try {
    await crioService.registroMasivoCriopreservacion(parsedData.value);
    alert('Datos importados correctamente');
    showModal.value = false;
  } catch (err) {
    console.error('Error al enviar al backend', err);
    errorMessage.value = 'Las columnas del archivo no coinciden con los datos esperados';
    showErrorModal.value = true;
    parsedData.value = [];
  }
}

function cancelUpload() {
  showModal.value = false;
  parsedData.value = [];
}
function formatearFecha(fechaIso: string): string {
  const fecha = new Date(fechaIso)
  return fecha.toLocaleDateString('es-MX', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

function descargarEjemploExcelCriopreservacion() {
  const ejemploData = [{
    tecnica: 'Encapsulación-desecación',
    tamano_explante: '3 mm',
    medio_precultivo: 'MS',
    tiempo_precultivo: '48 horas',
    concentracion_suc_precultivo: '0.25 M',
    concentracion_alginato: '3%',
    concentracion_cloruro: '100 mM',
    tiempo_polimerizacion: '30 min',
    concentracion_ls: '2 M',
    tiempo_ls: '20 min',
    concentracion_sol_recalentamiento: '1 M',
    tiempo_sol_recalentamiento: '10 min',
    medio_recuperacion: 'MS + vitaminas',
    rcv_recuperacion: '20%',
    tipo_vitrificacion: 'PVS2',
    tiempo_vitrificacion: '15 min',
    fecha_ultima_recuperacion: '2025-06-15',
    fecha_sig_recuperacion: '2025-12-15',
    observaciones: 'Proceso exitoso sin necrosis',
    celda: 'C3B2N4',
    planta_id: 1,
    responsable_id: 1
  }];

  const worksheet = XLSX.utils.json_to_sheet(ejemploData);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Ejemplo');

  XLSX.writeFile(workbook, 'ejemplo_criopreservacion.xlsx');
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
