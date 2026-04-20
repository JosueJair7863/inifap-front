<template>
  <AlertaExito :mostrar="mostrarAlertaExito" @ocultar="mostrarAlertaExito = false" />
  <AlertaError :mostrar="mostrarAlertaError" @ocultar="mostrarAlertaError = false" />
  <div class="w-full h-full bg-white">
    <h1 class="text-4xl font-bold text-green-600 mb-10">Reactivos</h1>

    <!-- Barra de búsqueda -->
    <div class="flex items-center mb-4">
      <div class="relative">
        <input v-model="searchQuery" @input="currentPage = 1" placeholder="Buscar reactivo"
          class="pl-10 pr-4 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-green-500" />
        <i class="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
      </div>
      <button class="ml-4 px-4 py-2 bg-green-100 text-green-700 rounded-full border border-green-700 hover:bg-green-200"
        @click="redirectToAddReactivo" v-if="rol !== Roles_validos.consulta">
        Añadir reactivo
      </button>
    </div>

    <div class="overflow-x-auto bg-white rounded-lg shadow">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-50">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Id</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Reactivo</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Lote</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Fecha de
              caducidad</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Cantidad</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Unidad</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Estado</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Acciones</th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <tr v-for="reactivo in paginatedReactivos" :key="reactivo.id_reactivo"
            :class="{ 'bg-gray-100': !reactivo.estado }">
            <td class="px-6 py-4 whitespace-nowrap">{{ reactivo.id_reactivo }}</td>
            <td class="px-6 py-4 whitespace-nowrap">{{ reactivo.nombre_reactivo }}</td>
            <td class="px-6 py-4 whitespace-nowrap">{{ reactivo.lote }}</td>
            <td class="px-6 py-4 whitespace-nowrap">{{ formatDate(reactivo.fecha_caducidad) }}</td>
            <td class="px-6 py-4 whitespace-nowrap">{{ reactivo.cantidad }}</td>
            <td class="px-6 py-4 whitespace-nowrap">{{ reactivo.unidad }}</td>
            <td class="px-6 py-4 whitespace-nowrap">{{ reactivo.estado }}</td>
            <td class="px-4 py-3 text-center whitespace-nowrap">
              <i class="fas fa-eye text-blue-500 cursor-pointer icon-hover" @click="verReactivo(reactivo)"></i>
              <template v-if="reactivo.estado !== EstadoReactivo.inactivo">
                <i class="fas fa-edit text-yellow-500 cursor-pointer ml-2 icon-hover" v-if="rol === Roles_validos.admin || rol === Roles_validos.curador"
                  @click="editarReactivo(reactivo.id_reactivo)"></i>
                <i class="fas fa-trash-alt text-red-500 cursor-pointer ml-2 icon-hover" v-if="rol === Roles_validos.admin || rol === Roles_validos.curador"
                  @click="openDeleteModal(reactivo)"></i>
              </template>
              <template v-else>
                <i class="fas fa-sync-alt text-green-500 cursor-pointer ml-2 icon-hover" v-if="rol === Roles_validos.admin || rol === Roles_validos.curador"
                  @click="mostrarReactivationModal(reactivo)"></i>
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

    <div v-if="isModalVisible" class="fixed z-10 inset-0 overflow-y-auto">
      <div class="flex items-center justify-center min-h-screen px-4">
        <div class="bg-white rounded-lg shadow-xl w-full max-w-md p-6">
          <h2 class="text-lg font-bold mb-4">Información adicional</h2>
          <p><strong>ID:</strong> {{ reactivoseleccionado.id_reactivo }}</p>
          <p><strong>Nombre:</strong> {{ reactivoseleccionado.nombre_reactivo }}</p>
          <p><strong>Lote:</strong> {{ reactivoseleccionado.lote }}</p>
          <p><strong>Fecha de caducidad:</strong> {{ reactivoseleccionado.fecha_caducidad }}</p>
          <p><strong>Estado:</strong> {{ reactivoseleccionado.estado }}</p>
          <p><strong>Cantidad:</strong> {{ reactivoseleccionado.cantidad }}</p>
          <p><strong>Unidad:</strong> {{ reactivoseleccionado.unidad }}</p>
          <p><strong>Ubicacion:</strong> {{ reactivoseleccionado.ubicacion }}</p>
          <p><strong>Observaciones:</strong> {{ reactivoseleccionado.observaciones }}</p>
          <p><strong>Fecha de adquisicion:</strong> {{ formatDate(reactivoseleccionado.created_at) }}</p>
          <p><strong>Proyecto asociado:</strong> {{ reactivoseleccionado.proyecto_asociado }}</p>
          <p><strong>Investigador:</strong> {{ reactivoseleccionado.investigador_id.username + ' ' +
            reactivoseleccionado.investigador_id.nombres + ' ' + reactivoseleccionado.investigador_id.apellidos }}</p>
          <!-- Mostrar mermas si existen -->
          <div class="mt-4">
            <h2 class="text-lg font-bold mb-4">Mermas registradas</h2>
            <ul v-if="mermasFiltradas.length">
              <li v-for="(merma) in mermasFiltradas" :key="merma.id_merma">
                <p><strong>ID Merma:</strong> {{ merma.id_merma }}</p>
                <p><strong>Fecha de creación:</strong> {{ merma.created_at }}</p>
                <p><strong>Fecha término:</strong> {{ merma.fecha_termino }}</p>
                <p><strong>Cantidad:</strong> {{ merma.cantidad_merma }} {{ merma.unidad }}</p>
                <p><strong>Observaciones:</strong> {{ merma.observaciones }}</p>
                <hr />
              </li>
            </ul>
            <p v-else>No hay mermas registradas para este reactivo.</p>
          </div>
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
            <h3 class="text-lg leading-6 font-medium text-gray-900">Confirmación de reactivación</h3>
            <div class="mt-2">
              <p>¿Estás seguro de que deseas reactivar el reactivo?</p>
              <!-- Mensaje de error-->
              <p v-if="reactivationError" class="mt-2 text-red-500">
                Contraseña incorrecta. Por favor, intenta de nuevo.
              </p>
              <input v-model="reactivationPassword" type="password" placeholder="Contraseña" required
                class="mt-2 px-4 py-2 border rounded-md w-full" />
              <p v-if="justificationErrorReact" class="mt-2 text-red-500">
                La justificación no puede estar vacía.
              </p>
              <textarea v-model="justificacionReactivacion" placeholder="Justificación de reactivación" required
                class="mt-2 px-4 py-2 border rounded-md w-full resize-none"></textarea>
            </div>
          </div>
          <div class="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
            <button @click="reactivateReactivo"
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
            <h3 class="text-lg leading-6 font-medium text-gray-900">Confirmación de eliminación</h3>
            <div class="mt-2">
              <p>¿Estás seguro de que deseas eliminar el reactivo?</p>
              <!-- Mensaje de error-->
              <p v-if="deleteError" class="mt-2 text-red-500">
                Contraseña incorrecta. Por favor, intenta de nuevo.
              </p>
              <input v-model="deletePassword" type="password" placeholder="Contraseña" required
                class="mt-2 px-4 py-2 border rounded-md w-full" />
              <p v-if="justificationErrorDelete" class="mt-2 text-red-500">
                La justificación no puede estar vacía.
              </p>
              <textarea v-model="deleteJustification" placeholder="Justificación de eliminación" required
                class="mt-2 px-4 py-2 border rounded-md w-full resize-none"></textarea>
            </div>
          </div>
          <div class="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
            <button @click="deleteReactivo"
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
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import AlertaExito from '../components/AlertaExito.vue';
import { Reactivos, Mermas_reactivo, Usuarios } from '../utils/types/types';
import { ReactivosService } from '../services/reactivos.service';
import { JwtService } from '../services/jwt.service';
import AlertaError from '../components/AlertaError.vue';
import { UsuariosService } from '../services/usuarios.service';
import { LogsDto } from '../utils/types/dtos';
import { LogsService } from '../services/logs.service';
import { EstadoReactivo, Roles_validos } from '../utils/types/enums';

const jwtService = new JwtService()
const reactivosService = new ReactivosService(jwtService)
const usuariosService = new UsuariosService(jwtService);
const logsService = new LogsService(jwtService);


const reactivos = ref<Reactivos[]>([]);
const mermas = ref<Mermas_reactivo[]>([]);
const reactivoseleccionado = ref<Reactivos | null>(null);
const mostrarAlertaExito = ref(false);
const mostrarAlertaError = ref(false);
const reactivoReactivar = ref<Reactivos | null>(null);
const usuarioIniciado = ref<Usuarios>();
const rol = ref<string>('')
onMounted(async () => {
  rol.value = await jwtService.getRol();
  if (localStorage.getItem('operacionExitosa') === 'true') {
    mostrarAlertaExito.value = true;
    localStorage.removeItem('operacionExitosa');
  }
  else if (localStorage.getItem('operacionFallida') === 'true') {
    mostrarAlertaError.value = true;
    localStorage.removeItem('operacionFallida');
  }
  usuarioIniciado.value = await usuariosService.getUsuarioPorID(Number(jwtService.getSub()))

  reactivos.value = await reactivosService.getReactivos()

  reactivos.value = reactivos.value.sort((a, b) => a.id_reactivo - b.id_reactivo);
});
const router = useRouter()


const searchQuery = ref('')
// Filtrar según la búsqueda
const filteredReactivos = computed(() => {
  return reactivos.value.filter(sol =>
    Object.values(sol).some(v =>
      String(v).toLowerCase().includes(searchQuery.value.toLowerCase())
    )
  )
})

const mermasFiltradas = computed(() => {
  if (!reactivoseleccionado.value) return [];
  return mermas.value.filter(
    m => m.reactivo_id.id_reactivo === reactivoseleccionado.value!.id_reactivo
  );
});


const currentPage = ref(1)
const itemsPerPage = 7

const paginatedReactivos = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  return filteredReactivos.value.slice(start, start + itemsPerPage)
})

const totalPages = computed(() => Math.ceil(filteredReactivos.value.length / itemsPerPage))

function goToPage(page) {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page
  }
}

const isDeleteModalVisible = ref(false)
const deletePassword = ref('')
const deleteJustification = ref('')
const deleteError = ref(false)

const justificationErrorDelete = ref(false)
const justificationErrorReact = ref(false)

function formatDate(dateInput: string | Date): string {
  const date = typeof dateInput === 'string' ? new Date(dateInput) : dateInput;
  // Configuración para formato en español. Puedes ajustar las opciones según tus necesidades.
  return date.toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

function verReactivo(reactivo) {
  reactivoseleccionado.value = reactivo
  isModalVisible.value = true
}

function cerrarModal() {
  isModalVisible.value = false
}

function redirectToAddReactivo() {
  router.push({ name: 'agregarreactivo' })
}


function editarReactivo(id_reactivo) {
  router.push({ name: 'EditarReactivo', params: { id_reactivo } })
}

function openDeleteModal(reactivo) {
  reactivoseleccionado.value = reactivo
  isDeleteModalVisible.value = true
  deleteError.value = false
}

function closeDeleteModal() {
  isDeleteModalVisible.value = false
  deletePassword.value = ''
  deleteJustification.value = ''
  justificationErrorDelete.value = false
  deleteError.value = false
}

const isModalVisible = ref(false)
const isReactivationModalVisible = ref(false)
const reactivationPassword = ref('')
const justificacionReactivacion = ref('')
const reactivationError = ref(false)

function mostrarReactivationModal(reactivo) {
  reactivoReactivar.value = reactivo
  isReactivationModalVisible.value = true
  reactivationError.value = false
}

function closeReactivationModal() {
  isReactivationModalVisible.value = false
  reactivationPassword.value = ''
  reactivationError.value = false
}

async function reactivateReactivo() {
  const isPasswordCorrect = await usuariosService.compararContrasena(reactivationPassword.value, Number(jwtService.getSub()))
  const isJustificationProvided = justificacionReactivacion.value.trim() !== '';
  try {
    if (isPasswordCorrect) {
      const response = await reactivosService.des_reacReactivo(reactivoReactivar.value.id_reactivo);
      if (response) {
        const log: LogsDto = {
          usuario: usuarioIniciado.value.username + ' ' +
            usuarioIniciado.value.nombres + ' ' +
            usuarioIniciado.value.apellidos,
          accion: 'REACTIVAR REACTIVO',
          modulo: 'Reactivos',
          descripcion: `El usuario ${usuarioIniciado.value.nombres + ' ' +
            usuarioIniciado.value.apellidos} con código ${usuarioIniciado.value.username},
        reactivó el reactivo ${reactivoReactivar.value.nombre_reactivo}`,
          justificacion: justificacionReactivacion.value
        }
        await logsService.crearLog(log);
        console.log('Reactivo reactivado', reactivoReactivar.value);
        reactivos.value = await reactivosService.getReactivos();
        reactivos.value = reactivos.value.sort((a, b) => a.id_reactivo - b.id_reactivo);
      }
      closeReactivationModal();
    }
    else {
      mostrarAlertaError.value = true;
      setTimeout(() => {
        reactivationError.value = false;
        justificationErrorReact.value = false;
      }, 3000);
      // Mostrar errores específicos
      reactivationError.value = !isPasswordCorrect;
      justificationErrorReact.value = !isJustificationProvided;
    }
  } catch (error) {
    mostrarAlertaError.value = true;
    console.error(error)
  }
}

async function deleteReactivo() {
  const isPasswordCorrect = await usuariosService.compararContrasena(deletePassword.value, Number(jwtService.getSub()))
  const isJustificationProvided = deleteJustification.value.trim() !== '';
  try {
    if (isPasswordCorrect) {
      const response = await reactivosService.des_reacReactivo(reactivoseleccionado.value.id_reactivo);
      if (response) {
        const log: LogsDto = {
          usuario: usuarioIniciado.value.username + ' ' +
            usuarioIniciado.value.nombres + ' ' +
            usuarioIniciado.value.apellidos,
          accion: 'DESACTIVAR REACTIVO',
          modulo: 'Reactivos',
          descripcion: `El usuario ${usuarioIniciado.value.nombres + ' ' +
            usuarioIniciado.value.apellidos} con código ${usuarioIniciado.value.username},
        desactivó el reactivo ${reactivoseleccionado.value.nombre_reactivo}`,
          justificacion: deleteJustification.value
        }
        await logsService.crearLog(log);
        console.log('Reactivo desactivado', reactivoseleccionado.value);
        reactivos.value = await reactivosService.getReactivos();
        reactivos.value = reactivos.value.sort((a, b) => a.id_reactivo - b.id_reactivo);
      }
      closeDeleteModal();
    }
    else {
      mostrarAlertaError.value = true;
      setTimeout(() => {
        deleteError.value = false;
        justificationErrorDelete.value = false;
      }, 3000);
      // Mostrar errores específicos
      deleteError.value = !isPasswordCorrect;
      justificationErrorDelete.value = !isJustificationProvided;
    }
  } catch (error) {
    mostrarAlertaError.value = true;
    console.error(error)
  }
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
