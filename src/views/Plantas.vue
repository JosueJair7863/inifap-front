<!-- eslint-disable vue/multi-word-component-names -->
<template>
  <AlertaExito :mostrar="mostrarAlerta" @ocultar="mostrarAlerta = false" />
  <div class="w-full h-full bg-white">
    <h1 class="text-4xl font-bold text-green-600 mb-10">Gestión de Plantas</h1>

    <!-- Barra de búsqueda -->
    <div class="flex items-center mb-4">
      <div class="relative">
        <input v-model="searchQuery" @input="currentPage = 1" placeholder="Buscar planta"
          class="pl-10 pr-4 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-green-500" />
        <i class="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
      </div>
      <button class="ml-4 px-4 py-2 bg-green-100 text-green-700 rounded-full border border-green-700 hover:bg-green-200"
        @click="redirectToAddPlanta" v-if="rol !== Roles_validos.consulta">
        Añadir planta
      </button>
      <div>
        <label for="excel-upload" v-if="rol !== Roles_validos.consulta"
          class="ml-4 px-4 py-2 bg-green-100 text-green-700 rounded-full border border-green-700 hover:bg-green-200">Importar
          archivo Excel</label>
        <input  v-if="rol !== Roles_validos.consulta" id="excel-upload" type="file" accept=".xlsx" @change="handleFileSelection" />
        <button v-if="rol !== Roles_validos.consulta"
          class="ml-4 px-4 py-2 bg-green-100 text-green-700 rounded-full border border-green-700 hover:bg-green-200"
          @click="descargarEjemploExcel"> Descargar plantilla Excel
        </button>
      </div>
    </div>

    <!-- Tabla de plantas (datos simulados) -->
    <div class="overflow-x-auto bg-white rounded-lg shadow">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-50">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">ID</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Nombre
              científico</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Nombre común
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Subsistema / Uso
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Estado</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Acciones</th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <tr v-for="planta in paginatedPlantas" :key="planta.id_dato" :class="{ 'bg-gray-100': !planta.activo }">
            <td class="px-6 py-4">{{ planta.id_dato }}</td>
            <td class="px-6 py-4">{{ planta.especie }}</td>
            <td class="px-6 py-4">{{ planta.nombre_comun }}</td>
            <td class="px-6 py-4">{{ planta.subsistema }} / {{ planta.uso }}</td>
            <td class="px-6 py-4">{{ planta.activo ? 'Activa' : 'Inactiva' }}</td>
            <td class="px-6 py-4">
              <i class="fas fa-eye text-blue-500 cursor-pointer icon-hover" @click="verPlanta(planta)"></i>
              <template v-if="planta.activo">
                <i class="fas fa-edit text-yellow-500 cursor-pointer ml-2 icon-hover" v-if="rol === Roles_validos.admin || rol === Roles_validos.curador"
                  @click="editarPlanta(planta.id_dato)"></i>
                <i class="fas fa-trash-alt text-red-500 cursor-pointer ml-2 icon-hover"
                  v-if="rol === Roles_validos.admin || rol === Roles_validos.curador"
                  @click="mostrarDeleteModal(planta)"></i>
                <i class="fas fa-file-pdf text-purple-600 cursor-pointer ml-2 icon-hover"
                  @click="irAPdf(planta.id_dato)"></i>
                <i class="fas fa-qrcode text-green-600 cursor-pointer ml-2 icon-hover"
                  @click="irAQr(planta.id_dato)"></i>
              </template>
              <template v-else>
                <i class="fas fa-sync-alt text-green-500 cursor-pointer ml-2 icon-hover" v-if="rol === Roles_validos.admin || rol === Roles_validos.curador"
                  @click="mostrarReactivationModal(planta)"></i>
              </template>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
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

    <!-- Modal información de planta -->
    <div v-if="isModalVisible" class="fixed z-10 inset-0 overflow-y-auto">
      <div class="flex items-center justify-center min-h-screen px-4">
        <div class="bg-white rounded-lg shadow-xl w-full max-w-md p-6">
          <h2 class="text-lg font-bold mb-4">Información de la Planta</h2>
          <p><strong>ID:</strong> {{ plantaSeleccionada.id_dato }}</p>
          <p><strong>Número de trazabilidad:</strong> {{ plantaSeleccionada.numero_trazabilidad }}</p>
          <p><strong>Etiqueta:</strong> {{ plantaSeleccionada.etiqueta }}</p>
          <p><strong>Número previo de CNRG</strong> {{ plantaSeleccionada.numero_previo_CNRG ?
            plantaSeleccionada.numero_previo_CNRG : 'No aplica' }}</p>
          <p><strong>Nombre común:</strong> {{ plantaSeleccionada.nombre_comun }}</p>
          <p><strong>Nombre científico:</strong> {{ plantaSeleccionada.especie }}</p>
          <p><strong>Familia:</strong> {{ plantaSeleccionada.familia }}</p>
          <p><strong>Género:</strong> {{ plantaSeleccionada.genero }}</p>
          <p><strong>Especie:</strong> {{ plantaSeleccionada.especie }}</p>
          <p><strong>Subespecie:</strong> {{ plantaSeleccionada.subespecie ? plantaSeleccionada.subespecie : 'No aplica'
            }}
          </p>
          <p><strong>Variedad:</strong> {{ plantaSeleccionada.variedad ? plantaSeleccionada.variedad : 'No aplica' }}
          </p>
          <p><strong>Raza:</strong> {{ plantaSeleccionada.raza ? plantaSeleccionada.raza : 'No aplica' }}</p>
          <p><strong>Padre:</strong> {{ plantaSeleccionada.padre ? plantaSeleccionada.padre : 'No aplica' }}</p>
          <p><strong>Madre:</strong> {{ plantaSeleccionada.madre ? plantaSeleccionada.madre : 'No aplica' }}</p>
          <p><strong>Latitud:</strong> {{ plantaSeleccionada.latitud }}</p>
          <p><strong>Longitud:</strong> {{ plantaSeleccionada.longitud }}</p>
          <p><strong>Localidad:</strong> {{ plantaSeleccionada.localidad ? plantaSeleccionada.localidad : 'No aplica' }}
          </p>
          <p><strong>Municipio:</strong> {{ plantaSeleccionada.municipio }}</p>
          <p><strong>Estado:</strong> {{ plantaSeleccionada.estado }}</p>
          <p><strong>País:</strong> {{ plantaSeleccionada.pais }}</p>
          <p><strong>Colector:</strong> {{ plantaSeleccionada.colector }}</p>
          <p><strong>Fecha de colecta:</strong> {{ formatearFecha(String(plantaSeleccionada.fecha_colecta)) }}</p>
          <p><strong>Tipo de muestra:</strong> {{ plantaSeleccionada.tipo_muestra }}</p>
          <p><strong>Cantidad:</strong> {{ plantaSeleccionada.cantidad }}</p>
          <p><strong>Unidad:</strong> {{ plantaSeleccionada.unidad }}</p>
          <p><strong>Viabilidad:</strong> {{ plantaSeleccionada.viabilidad }}</p>
          <p><strong>Especie:</strong> {{ plantaSeleccionada.especie }}</p>
          <p><strong>Fecha de recepción:</strong> {{ formatearFecha(String(plantaSeleccionada.fecha_recepcion)) }}</p>
          <p><strong>Especie:</strong> {{ plantaSeleccionada.especie }}</p>
          <p><strong>Ingreso a colección:</strong> {{ plantaSeleccionada.ingreso_coleccion ? 'Sí' : 'No' }}</p>
          <p v-if="plantaSeleccionada.ingreso_coleccion"><strong>Fecha de ingreso a la colección:</strong> {{
            formatearFecha(String(plantaSeleccionada.fecha_ingreso_coleccion)) }}</p>
          <p><strong>Observaciones:</strong> {{ plantaSeleccionada.observaciones ? plantaSeleccionada.observaciones :
            'Ninguna' }}</p>
          <p><strong>Caracterización:</strong> {{ plantaSeleccionada.caracterizacion }}</p>
          <p><strong>Esquema de depósito:</strong> {{ plantaSeleccionada.esquema_deposito }}</p>
          <p><strong>Especie:</strong> {{ plantaSeleccionada.especie }}</p>
          <p><strong>Subsistema:</strong> {{ plantaSeleccionada.subsistema }}</p>
          <p><strong>Proyecto asociado:</strong> {{ plantaSeleccionada.proyecto_asociado }}</p>
          <p><strong>Grado de peligro red list:</strong> {{ plantaSeleccionada.grado_peligro_red_list }}</p>
          <p><strong>Grado de peligro NOM059:</strong> {{ plantaSeleccionada.grado_peligro_nom059 }}</p>
          <p><strong>Fecha de creación del registro: </strong> {{ formatearFecha(String(plantaSeleccionada.created_at))
          }}
          </p>
          <p><strong>Uso:</strong> {{ plantaSeleccionada.uso }}</p>
          <p><strong>Estado:</strong> {{ plantaSeleccionada.activo ? 'Activa' : 'Inactiva' }}</p>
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
              <p>¿Estás seguro de que deseas reactivar esta planta?</p>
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
        </div>
        <div class="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
          <button @click="reactivarPlanta"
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
          <button @click="desactivarPlanta()"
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
import { Datos_pasaporte, Usuarios } from 'utils/types/types';
import { JwtService } from '../services/jwt.service';
import { UsuariosService } from '../services/usuarios.service';
import { DatosPasaporteService } from '../services/datos_pasaporte.service';
import { LogsDto } from '../utils/types/dtos';
import { LogsService } from '../services/logs.service';
import * as XLSX from 'xlsx';
import { Roles_validos } from '../utils/types/enums';
import { Datos_pasaporteDTO } from '../utils/types/dtos';

const jwtService = new JwtService();
const logsService = new LogsService(jwtService);
const usuariosService = new UsuariosService(jwtService);
const datosPasaporteService = new DatosPasaporteService(jwtService);

const usuarioIniciado = ref<Usuarios>();
const mostrarAlerta = ref(false);

// Instancia del router
const router = useRouter()

// Arreglo que recupera y almacena todas las plantas de la bd
const plantas = ref<Datos_pasaporte[]>([]);

// Modales y control
const isModalVisible = ref(false);
const isReactivationModalVisible = ref(false);
const isDeleteModalVisible = ref(false);
const plantaSeleccionada = ref<Datos_pasaporte>();

// Contraseñas y errores
const reactivationPassword = ref('');
const deleteJustificacion = ref('');
const reactJustificacion = ref('');
const deletePassword = ref('');
const reactivationError = ref(false);
const deleteError = ref(false);
const justificationError = ref(false);

const rol = ref<string>();
onMounted(async () => {
  //Obtiene el usuario que inició sesión, esto con el objetivo
  //De manejar los logs en el programa
  const id: number = Number(await jwtService.getSub());
  usuarioIniciado.value = await usuariosService.getUsuarioPorID(id);
  rol.value = await jwtService.getRol()
  //Obtiene todos los registros de las plantas registradas en la bd
  const response = await datosPasaporteService.getDatosPasaporte();
  plantas.value = response;
  plantas.value = plantas.value.sort((a, b) => a.id_dato - b.id_dato);

  if (localStorage.getItem('operacionExitosa') === 'true') {
    mostrarAlerta.value = true;
    localStorage.removeItem('operacionExitosa');
  }
});



const searchQuery = ref('')
// Filtrar según la búsqueda
const filteredPlantas = computed(() => {
  return plantas.value.filter(sol =>
    Object.values(sol).some(v =>
      String(v).toLowerCase().includes(searchQuery.value.toLowerCase())
    )
  )
})
//paginadores
const currentPage = ref(1)
const itemsPerPage = 7

const paginatedPlantas = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  return filteredPlantas.value.slice(start, start + itemsPerPage)
})

const totalPages = computed(() => Math.ceil(filteredPlantas.value.length / itemsPerPage))

const showModal = ref(false);
const parsedData = ref([]);
const showErrorModal = ref(false);
const errorMessage = ref('');

function goToPage(page) {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page
  }
}



function formatearFecha(fechaIso: string): string {
  const fecha = new Date(fechaIso)
  return fecha.toLocaleDateString('es-MX', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

// Redirecciones
function redirectToAddPlanta() {
  router.push({ name: 'AgregarPlanta' })
}

function editarPlanta(id_dato) {
  router.push({ name: 'EditarPlanta', params: { id_dato } })
}

// Modal de información
function verPlanta(planta) {
  plantaSeleccionada.value = planta
  isModalVisible.value = true
}

function cerrarModal() {
  isModalVisible.value = false
}

// Reactivar
function mostrarReactivationModal(planta) {
  plantaSeleccionada.value = planta
  isReactivationModalVisible.value = true
  reactivationError.value = false
}

function closeReactivationModal() {
  isReactivationModalVisible.value = false
  reactivationPassword.value = ''
  reactivationError.value = false
}

// Eliminar
function mostrarDeleteModal(planta) {
  plantaSeleccionada.value = planta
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

async function desactivarPlanta() {
  verificarCamposDelete()
  if (await usuariosService.compararContrasena(deletePassword.value, jwtService.getSub())) { //Compara la contrasena ingresada con la del usuario que inició sesión
    try {
      //Mostrar pantalla de carga
      await datosPasaporteService.desactivarDatoPasaporte(plantaSeleccionada.value.id_dato);// Desactiva la planta, cambiando su estado de activo a inactivo
      const log: LogsDto = {
        usuario: usuarioIniciado.value.username + ' ' +
          usuarioIniciado.value.nombres + ' ' +
          usuarioIniciado.value.apellidos,
        accion: 'DESACTIVAR DATO PASAPORTE',
        modulo: 'Plantas',
        descripcion: `El usuario ${usuarioIniciado.value.nombres + ' ' +
          usuarioIniciado.value.apellidos} con código ${usuarioIniciado.value.username},
        desactivó el dato de pasaporte ${plantaSeleccionada.value.nombre_comun} con número de trazabilidad ${plantaSeleccionada.value.numero_trazabilidad}.`,
        justificacion: deleteJustificacion.value
      }
      await logsService.crearLog(log);
      console.log('Dato de pasaporte desactivado', plantaSeleccionada.value);
      plantas.value = await datosPasaporteService.getDatosPasaporte();
      plantas.value = plantas.value.sort((a, b) => a.id_dato - b.id_dato);
      closeDeleteModal();
    } catch (error) {
      console.error(error);
      //Agregar vista de error
    }
  } else {
    reactivationError.value = true; // Mostrar el error si la contraseña es incorrecta
    setTimeout(() => {
      reactivationError.value = false; // Ocultar el mensaje después de 3 segundos
    }, 3000);
  }
}

async function reactivarPlanta() {
  verificarCamposReactivacion();
  if (await usuariosService.compararContrasena(reactivationPassword.value, jwtService.getSub())) { //Compara la contrasena ingresada con la del usuario que inició sesión
    try {
      //Mostrar pantalla de carga
      await datosPasaporteService.reactivarDatoPasaporte(plantaSeleccionada.value.id_dato);// Desactiva la planta, cambiando su estado de activo a inactivo
      const log: LogsDto = {
        usuario: usuarioIniciado.value.username + ' ' +
          usuarioIniciado.value.nombres + ' ' +
          usuarioIniciado.value.apellidos,
        accion: 'REACTIVAR DATO PASAPORTE',
        modulo: 'Plantas',
        descripcion: `El usuario ${usuarioIniciado.value.nombres + ' ' +
          usuarioIniciado.value.apellidos} con código ${usuarioIniciado.value.username},
        reactivó el dato de pasaporte ${plantaSeleccionada.value.nombre_comun} con número de trazabilidad ${plantaSeleccionada.value.numero_trazabilidad}.`,
        justificacion: reactJustificacion.value
      }
      await logsService.crearLog(log);
      console.log('Dato de pasaporte reactivado', plantaSeleccionada.value);
      reactJustificacion.value = ''
      plantas.value = await datosPasaporteService.getDatosPasaporte();
      plantas.value = plantas.value.sort((a, b) => a.id_dato - b.id_dato);
      closeDeleteModal();
    } catch (error) {
      console.error(error);
      //Agregar vista de error
    }
  } else {
    reactivationError.value = true; // Mostrar el error si la contraseña es incorrecta
    setTimeout(() => {
      reactivationError.value = false; // Ocultar el mensaje después de 3 segundos
    }, 3000);
  }
}

// Acciones PDF y QR
function irAPdf(id) {
  router.push({ name: 'PlantaPDF', params: { id } })
}

function irAQr(id) {
  router.push({ name: 'PlantaEtiquetaQR', params: { id } })
}

/**
 * CÓDIGO DE REGISTRO MASIVO EN DATOS PASAPORTE
 * POR MEDIO DE EXCEL
 */
const expectedColumns: string[] = [
  'numero_trazabilidad',
  'etiqueta',
  'numero_previo_CNRG',
  'familia',
  'genero',
  'especie',
  'subespecie',
  'variedad',
  'raza',
  'madre',
  'padre',
  'nombre_comun',
  'nombre_cientifico',
  'latitud',
  'longitud',
  'municipio',
  'estado',
  'pais',
  'colector',
  'fecha_colecta',
  'tipo_muestra',
  'unidad',
  'cantidad',
  'viabilidad',
  'fecha_recepcion',
  'ingreso_coleccion',
  'fecha_ingreso_coleccion',
  'observaciones',
  'caracterizacion',
  'esquema_deposito',
  'subsistema',
  'localidad',
  'grado_peligro_red_list',
  'grado_peligro_nom059',
  'proyecto_asociado',
  'uso',
  'localidad'
];

/**
 * Convierte serial de Excel a Date ISO (YYYY-MM-DD)
 */
function excelSerialToIso(serial: number): string {
  const baseDate = new Date(Date.UTC(1899, 11, 30));
  const resultDate = new Date(baseDate.getTime() + serial * 86400000);
  return resultDate.toISOString().slice(0, 10);
}

/**
 * Normaliza cualquier formato de fecha de Excel a "YYYY-MM-DD" o null si vacío
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function normalizeDate(val: any): string | null {
  if (val === null || val === undefined || val === '') return null;

  // Caso 1: Es un objeto Date
  if (val instanceof Date && !isNaN(val.getTime())) {
    return val.toISOString().slice(0, 10);
  }

  // Caso 2: Es número (serial de Excel)
  if (typeof val === 'number' && !isNaN(val)) {
    return excelSerialToIso(val);
  }

  // Caso 3: Es string
  if (typeof val === 'string') {
    val = val.trim();

    if (!val) return null;

    // ISO (YYYY-MM-DD) o incluye hora
    if (/^\d{4}-\d{2}-\d{2}/.test(val)) {
      return val.slice(0, 10);
    }

    // Formato DD/MM/YYYY o DD/MM/YY
    if (/^\d{1,2}\/\d{1,2}\/\d{2,4}$/.test(val)) {
      const [p1, p2, p3] = val.split('/');
      const d = p1.padStart(2, '0');
      const m = p2.padStart(2, '0');
      const y = p3.length === 2 ? '20' + p3 : p3;
      return `${y}-${m}-${d}`;
    }

    // Formato MM-DD-YYYY (inglés)
    if (/^\d{1,2}-\d{1,2}-\d{2,4}$/.test(val)) {
      const [p1, p2, p3] = val.split('-');
      const m = p1.padStart(2, '0');
      const d = p2.padStart(2, '0');
      const y = p3.length === 2 ? '20' + p3 : p3;
      return `${y}-${m}-${d}`;
    }

    // Nombres de mes
    const dateFromString = new Date(val);
    if (!isNaN(dateFromString.getTime())) {
      return dateFromString.toISOString().slice(0, 10);
    }
  }

  return null; // Si no se pudo reconocer, devolvemos null
}


function handleFileSelection(event: Event) {
  const file = (event.target as HTMLInputElement).files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = async (e) => {
    const data = e.target?.result;
    if (!data) return;

    const workbook = XLSX.read(data, { type: 'array' });
    const sheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[sheetName];
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const jsonData: any[] = XLSX.utils.sheet_to_json(sheet);

    if (!validateColumns(jsonData)) {
      errorMessage.value = 'Las columnas del archivo no coinciden con los datos esperados';
      showErrorModal.value = true;
      return;
    }
    parsedData.value = jsonData;
    showModal.value = true;
  };

  reader.readAsArrayBuffer(file);
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function validateColumns(data: any[]): boolean {
  if (data.length === 0) return false;
  const fileColumns = Object.keys(data[0]);
  return expectedColumns.every((col) => fileColumns.includes(col));
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function transformToDTO(rawData: any[]): Datos_pasaporteDTO[] {
  return rawData.map((row) => ({
    ...row,
    latitud: Number(row.latitud),
    longitud: Number(row.longitud),
    cantidad: Number(row.cantidad),
    ingreso_coleccion: String(row.ingreso_coleccion).toLowerCase() === 'true',
    fecha_colecta: normalizeDate(row.fecha_colecta),
    fecha_recepcion: normalizeDate(row.fecha_recepcion),
    fecha_ingreso_coleccion: normalizeDate(row.fecha_ingreso_coleccion)
  }));
}

async function sendToBackend() {
  try {
    await datosPasaporteService.registroMasivoDatosPasaporte(transformToDTO(parsedData.value));
    mostrarAlerta.value = true;
  } catch (error) {
    errorMessage.value = 'Error al importar: ' + (error?.message || 'Error desconocido');
    showErrorModal.value = true;
  } finally {
    showModal.value = false;
    parsedData.value = [];
    plantas.value = await datosPasaporteService.getDatosPasaporte();
    plantas.value = plantas.value.sort((a, b) => a.id_dato - b.id_dato);
  }
}

function cancelUpload() {
  showModal.value = false;
  parsedData.value = [];
}

function descargarEjemploExcel() {
  const ejemploData = [{
    numero_trazabilidad: 'TRZ001',
    etiqueta: 'ETQ123',
    numero_previo_CNRG: 'CNRG-2025-01',
    familia: 'Fabaceae',
    genero: 'Phaseolus',
    especie: 'vulgaris',
    subespecie: '',
    variedad: '',
    raza: '',
    madre: 'PLT-MADRE-001',
    padre: 'PLT-PADRE-001',
    nombre_comun: 'Frijol',
    nombre_cientifico: 'Phaseolus vulgaris',
    latitud: 19.4326,
    longitud: -99.1332,
    municipio: 'Toluca',
    estado: 'Estado de México',
    pais: 'México',
    colector: 'Juan Pérez',
    fecha_colecta: '2024-11-15',
    tipo_muestra: 'Semilla',
    unidad: 'g',
    cantidad: 50,
    viabilidad: 'Alta',
    fecha_recepcion: '2024-12-01',
    ingreso_coleccion: '2024-12-02',
    fecha_ingreso_coleccion: '2024-12-03',
    observaciones: 'Muestra recolectada en buen estado',
    caracterizacion: 'Sí',
    esquema_deposito: 'Activo',
    subsistema: 'Banco Nacional de Germoplasma',
    localidad: 'San Mateo',
    grado_peligro_red_list: 'Vulnerable',
    grado_peligro_nom059: 'Amenazada',
    proyecto_asociado: 'Proyecto Biodiversidad 2024',
    uso: 'Alimenticio'
  }];

  const worksheet = XLSX.utils.json_to_sheet(ejemploData);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Ejemplo');

  XLSX.writeFile(workbook, 'ejemplo_datos_pasaporte.xlsx');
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
