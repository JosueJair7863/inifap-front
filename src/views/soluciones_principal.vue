<template>
  <AlertaExito :mostrar="mostrarAlerta" @ocultar="mostrarAlerta = false" />
  <div class="w-full h-full bg-white">
    <h1 class="text-4xl font-bold text-green-600 mb-10">Soluciones</h1>
    <!-- Barra de búsqueda -->
    <div class="flex items-center mb-4">
      <div class="relative">
        <input v-model="searchQuery" @input="currentPage = 1" placeholder="Buscar solucion"
          class="pl-10 pr-4 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-green-500" />
        <i class="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
      </div>
      <button class="ml-4 px-4 py-2 bg-green-100 text-green-700 rounded-full border border-green-700 hover:bg-green-200"
        @click="redirectToAddSolucion" v-if="rol !== Roles_validos.consulta">
        Añadir solucion
      </button>
    </div>
    <div class="overflow-x-auto bg-white rounded-lg shadow">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-50">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Id</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Solución</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Concentración
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Volumen</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Fecha de
              preparación</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Responsable</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Acciones</th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <tr v-for="solucion in paginatedSoluciones" :key="solucion.id_solucion"
            :class="{ 'bg-gray-100': !solucion.estado }">
            <td class="px-4 py-3">{{ solucion.id_solucion }}</td>
            <td class="px-4 py-3">{{ solucion.nombre_solucion }}</td>
            <td class="px-4 py-3">{{ solucion.concentracion }}</td>
            <td class="px-4 py-3">{{ solucion.cantidad_preparada }}</td>
            <td class="px-4 py-3">{{ formatearFecha(String(solucion.fecha_preparacion)) }}</td>
            <td class="px-4 py-3">{{ solucion.responsable_id.username + ' ' + solucion.responsable_id.nombres }}</td>
            <td class="px-4 py-3 text-center whitespace-nowrap">
              <i class="fas fa-eye text-blue-500 cursor-pointer icon-hover" @click="verSoluciones(solucion.id_solucion)"></i>
              <template v-if="solucion.estado">
                <i class="fas fa-edit text-yellow-500 cursor-pointer ml-2 icon-hover" v-if="rol === Roles_validos.admin || rol === Roles_validos.curador"
                  @click="editarSolucion(solucion.id_solucion)"></i>
                <i class="fas fa-trash-alt text-red-500 cursor-pointer ml-2 icon-hover" @click="openDeleteModal(solucion)" v-if="rol === Roles_validos.admin || rol === Roles_validos.curador"></i>
              </template>
              <template v-else>
                <i class="fas fa-sync-alt text-green-500 cursor-pointer ml-2 icon-hover"
                  @click="mostrarReactivationModal(solucion)" v-if="rol === Roles_validos.admin || rol === Roles_validos.curador"></i>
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

    <div v-if="isModalVisible" class="fixed z-10 inset-0 overflow-y-auto">
      <div class="flex items-center justify-center min-h-screen px-4">
        <div class="bg-white rounded-lg shadow-xl w-full max-w-md p-6">
          <h2 class="text-lg font-bold mb-4">Información adicional</h2>
          <p><strong>ID:</strong> {{ solucionSeleccionada.solucion_id.id_solucion }}</p>
          <p><strong>Nombre:</strong> {{ solucionSeleccionada.solucion_id.nombre_solucion }}</p>
          <p><strong>Concentracion:</strong> {{ solucionSeleccionada.solucion_id.concentracion }}</p>
          <p><strong>Volumen:</strong> {{ solucionSeleccionada.solucion_id.cantidad_preparada }}</p>
          <p><strong>Ph:</strong> {{ solucionSeleccionada.solucion_id.ph }}</p>
          <p><strong>Fecha de preparación:</strong> {{
            formatearFecha(String(solucionSeleccionada.solucion_id.fecha_preparacion)) }}</p>
          <p><strong>Unidades:</strong> {{ solucionSeleccionada.solucion_id.unidad }}</p>
          <p><strong>Responsables:</strong> {{ solucionSeleccionada.solucion_id.responsable_id.username + ' ' +
            solucionSeleccionada.solucion_id.responsable_id.nombres + ' ' +
            solucionSeleccionada.solucion_id.responsable_id.apellidos }}</p>
          <p><strong>Ubicacion:</strong> {{ solucionSeleccionada.solucion_id.ubicacion }}</p>
          <p><strong>Observaciones:</strong> {{ solucionSeleccionada.solucion_id.observaciones || 'N/D' }}</p>
          <p><strong>Reactivos:</strong></p>
          <ul class="list-disc list-inside">
            <li v-for="(react, idx) in solucionCompuesta.reactivo_id" :key="react.id_reactivo">
              {{ react.nombre_reactivo }} —
              {{ solucionCompuesta.cantidades_utilizadas[idx] }}
              {{ react.unidad }}
            </li>
          </ul>
          <p><strong>Estado:</strong> {{ solucionSeleccionada.solucion_id.estado ? 'Activa' : 'Inactiva' }}</p>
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
            </div>
          </div>
          <div class="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
            <button @click="reactivateUser"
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
              <textarea v-model="deleteJustification" placeholder="Justificación de eliminación" required
                class="mt-2 px-4 py-2 border rounded-md w-full resize-none"></textarea>
            </div>
          </div>
          <div class="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
            <button @click="deleteSolucion"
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
import { Salidas_reactivo, Soluciones, Soluciones_con_reactivos } from '../utils/types/types';
import { EstadoSolucion, Roles_validos } from "../utils/types/enums";
import { SolucionesService } from '../services/soluciones.service';
import { JwtService } from '../services/jwt.service';

const soluciones = ref<Soluciones[]>([])
const solucionSeleccionada = ref<Soluciones_con_reactivos | null>(null);
const isDeleteModalVisible = ref(false)
const deletePassword = ref('')
const deleteJustification = ref('')
const deleteError = ref(false)
const justificationError = ref(false)
const expectedPassword = 'inifap123'
const currentPage = ref(1)
const itemsPerPage = 7
const rol = ref<string>('')
const jwtService = new JwtService();
const solucionesService = new SolucionesService(jwtService);


const mostrarAlerta = ref(false);

onMounted(async () => {
  rol.value = await jwtService.getRol();
  if (localStorage.getItem('operacionExitosa') === 'true') {
    mostrarAlerta.value = true;
    localStorage.removeItem('operacionExitosa');
  }

  soluciones.value = await solucionesService.getSoluciones();
});
const router = useRouter()

const searchQuery = ref('')
// Filtrar según la búsqueda
const filteredSoluciones = computed(() => {
  return soluciones.value.filter(sol =>
    Object.values(sol).some(v =>
      String(v).toLowerCase().includes(searchQuery.value.toLowerCase())
    )
  )
})



const paginatedSoluciones = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  return filteredSoluciones.value.slice(start, start + itemsPerPage)
})

const totalPages = computed(() => Math.ceil(filteredSoluciones.value.length / itemsPerPage))

function goToPage(page) {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page
  }
}

const solucionCompuesta = ref<Soluciones_con_reactivos | null>(null)


async function verSoluciones(solucionId: number) {
  solucionSeleccionada.value = await solucionesService.getSolucionConReactivos(solucionId)
  // backend te devuelve Salidas_reactivo[]
  const salidas: Salidas_reactivo[] = await solucionesService.getSalidas_reactivo(solucionId)

  if (!salidas.length) {
    alert('No se encontraron datos para esa solución')
    return
  }

  // Construye el objeto acorde a tu tipo
  solucionCompuesta.value = {
    solucion_id: salidas[0].solucion_id,
    reactivo_id: salidas.map(s => s.reactivo_id),
    cantidades_utilizadas: salidas.map(s => Number(s.cantidad_utilizada)),
  }

  isModalVisible.value = true
}



function cerrarModal() {
  isModalVisible.value = false
}

function redirectToAddSolucion() {
  router.push({ name: 'agregarsoluciones' })
}

function editarSolucion(id_solucion) {
  router.push({ name: 'EditarSoluciones', params: { id_solucion } })
}

async function openDeleteModal(solucion) {
  solucionSeleccionada.value = solucion
  isDeleteModalVisible.value = true
  deleteError.value = false
}

function closeDeleteModal() {
  isDeleteModalVisible.value = false
  deletePassword.value = ''
  deleteJustification.value = ''
  justificationError.value = false
  deleteError.value = false
}


function deleteSolucion() {
  const isPasswordCorrect = deletePassword.value === expectedPassword;
  const isJustificationProvided = deleteJustification.value.trim() !== '';

  // Mostrar errores específicos
  deleteError.value = !isPasswordCorrect;
  justificationError.value = !isJustificationProvided;

  if (isPasswordCorrect && isJustificationProvided) {
    const idx = soluciones.value.findIndex(
      s => s.id_solucion === solucionSeleccionada.value.solucion_id.id_solucion
    );

    if (idx !== -1) {
      soluciones.value[idx].estado = EstadoSolucion.inactivo;
      console.log('Solución desactivada:', solucionSeleccionada.value.solucion_id.id_solucion);
      console.log('Justificación:', deleteJustification.value);
    }

    closeDeleteModal();
  } else {
    // Limpiar los errores después de unos segundos
    setTimeout(() => {
      deleteError.value = false;
      justificationError.value = false;
    }, 3000);
  }
}

const isModalVisible = ref(false)
const isReactivationModalVisible = ref(false)
const solucionReactivar = ref<Soluciones | null>(null);
const reactivationPassword = ref('')
const reactivationError = ref(false)

function mostrarReactivationModal(solucion) {
  solucionReactivar.value = solucion
  isReactivationModalVisible.value = true
  reactivationError.value = false
}

function closeReactivationModal() {
  isReactivationModalVisible.value = false
  reactivationPassword.value = ''
  reactivationError.value = false
}


function reactivateUser() {
  if (reactivationPassword.value === expectedPassword) {
    if (!solucionReactivar.value) return;

    const idx = soluciones.value.findIndex(
      s => s.id_solucion === solucionReactivar.value.id_solucion
    );

    if (idx !== -1) {
      soluciones.value[idx].estado = EstadoSolucion.activo;
      console.log('Solución reactivada:', solucionReactivar.value.id_solucion);
    }

    closeReactivationModal();
  } else {
    reactivationError.value = true;
    setTimeout(() => (reactivationError.value = false), 3000);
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
