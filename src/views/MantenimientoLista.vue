<template>
  <AlertaExito :mostrar="mostrarAlerta" @ocultar="mostrarAlerta = false" />
  <div class="w-full h-full bg-white">
    <h1 class="text-4xl font-bold text-green-600 mb-10">Gestión de Mantenimientos</h1>

    <!-- Barra de búsqueda -->
    <div class="flex items-center mb-4">
      <div class="relative">
        <input
          v-model="searchQuery"
          @input="currentPage = 1"
          placeholder="Buscar planta o responsable"
          class="pl-10 pr-4 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-green-500"
        />
        <i class="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
      </div>
      <button
        class="ml-4 px-4 py-2 bg-green-100 text-green-700 rounded-full border border-green-700 hover:bg-green-200"
        @click="redirectToAddMantenimiento" v-if="rol !== Roles_validos.consulta">
        Añadir mantenimiento
      </button>
    </div>

    <!-- Tabla de mantenimientos -->
    <div class="overflow-x-auto bg-white rounded-lg shadow">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-50">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">ID</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Planta</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Fecha</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Protocolo</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Tipo</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Descripción</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Acciones</th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <tr v-for="mantenimiento in paginatedMantenimientos" :key="mantenimiento.id_mantenimiento">
            <td class="px-6 py-4">{{ mantenimiento.id_mantenimiento }}</td>
            <td class="px-6 py-4">{{ mantenimiento.planta_id.numero_trazabilidad }}</td>
            <td class="px-6 py-4">{{ formatearFecha(String(mantenimiento.fecha)) }}</td>
            <td class="px-6 py-4">{{ mantenimiento.protocolo }}</td>
            <td class="px-6 py-4">{{ mantenimiento.tipo }}</td>
            <td class="px-6 py-4">{{ mantenimiento.descripcion }}</td>
            <td class="px-6 py-4">
              <i class="fas fa-eye text-blue-500 cursor-pointer icon-hover" @click="verMantenimiento(mantenimiento)"></i>
               <!-- <i class="fas fa-edit text-yellow-500 cursor-pointer ml-2" @click="editarMantenimiento(mantenimiento.id_mantenimiento)"></i> -->
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="flex justify-center mt-4">
    <nav class="inline-flex border border-gray-300 rounded overflow-hidden text-green-600">
      <!-- Anterior -->
      <button @click="goToPage(currentPage - 1)" :disabled="currentPage === 1" class="px-3 py-1 border-r border-gray-300 hover:bg-green-100 disabled:opacity-50">
        &lt;
      </button>

      <!-- Páginas -->
      <button
        v-for="page in totalPages"
        :key="page"
        @click="goToPage(page)"
        class="px-3 py-1 border-r border-gray-300 hover:bg-gray-100"
        :class="{ 'bg-green-100 font-bold': currentPage === page }">
        {{ page }}
      </button>

      <!-- Siguiente -->
      <button
        @click="goToPage(currentPage + 1)"
        :disabled="currentPage === totalPages"
        class="px-3 py-1 hover:bg-gray-100 disabled:opacity-50">
        &gt;
      </button>
    </nav>
  </div>
    <!-- Modal información -->
    <div v-if="isModalVisible" class="fixed z-10 inset-0 overflow-y-auto">
      <div class="flex items-center justify-center min-h-screen px-4">
        <div class="bg-white rounded-lg shadow-xl w-full max-w-md p-6">
          <h2 class="text-lg font-bold mb-4">Detalle del Mantenimiento</h2>
          <p><strong>ID:</strong> {{ mantenimientoSeleccionado.id_mantenimiento}}</p>
          <p><strong>Planta:</strong> {{ mantenimientoSeleccionado.planta_id.numero_trazabilidad + ' ' + mantenimientoSeleccionado.planta_id.nombre_comun + ' ' + mantenimientoSeleccionado.planta_id.nombre_cientifico  }}</p>
          <p><strong>Fecha:</strong> {{ formatearFecha(String(mantenimientoSeleccionado.fecha)) }}</p>
          <p><strong>Protocolo:</strong> {{ mantenimientoSeleccionado.protocolo }}</p>
          <p><strong>Tipo:</strong> {{ mantenimientoSeleccionado.tipo }}</p>
          <p><strong>Descripción:</strong> {{ mantenimientoSeleccionado.descripcion }}</p>
          <p><strong>Observaciones:</strong> {{ mantenimientoSeleccionado.observaciones }}</p>
          <button @click="cerrarModal" class="mt-4 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
            Cerrar
          </button>
        </div>
      </div>
    </div>
</div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import AlertaExito from '../components/AlertaExito.vue';
import { HistMant } from '../utils/types/types';
import { JwtService } from '../services/jwt.service';
import { HistMantService } from '../services/historial_mantenimiento.service';
import { Roles_validos } from '../utils/types/enums';

const jwtService = new JwtService();
const historial_mantenimientoService = new HistMantService(jwtService);
const rol = ref<string>();
const mostrarAlerta = ref(false);

onMounted(() => {
  if (localStorage.getItem('operacionExitosa') === 'true') {
    mostrarAlerta.value = true;
    localStorage.removeItem('operacionExitosa');
  }
});
const router = useRouter()


const mantenimientos = ref<HistMant[]>([]);
const mantenimientoSeleccionado = ref<HistMant | null>(null);
const searchQuery = ref('')
// Filtrar según la búsqueda
const filteredMantenimientos = computed(() => {
  return mantenimientos.value.filter(sol =>
    Object.values(sol).some(v =>
      String(v).toLowerCase().includes(searchQuery.value.toLowerCase())
    )
  )
})

const currentPage = ref(1)
const itemsPerPage = 7

const paginatedMantenimientos = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  return filteredMantenimientos.value.slice(start, start + itemsPerPage)
})

const totalPages = computed(() => Math.ceil(filteredMantenimientos.value.length / itemsPerPage))


onMounted(async () => {
  rol.value = await jwtService.getRol()
  mantenimientos.value = await historial_mantenimientoService.getHistMant();
})
function goToPage(page) {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page
  }
}

// Modal y lógica de estado
const isModalVisible = ref(false)

function redirectToAddMantenimiento() {
  router.push({ name: 'AgregarMantenimiento' })
}
/**
function editarMantenimiento(id) {
  router.push({ name: 'EditarMantenimiento', params: { id } })
}
  */
function verMantenimiento(m) {
  mantenimientoSeleccionado.value = m
  isModalVisible.value = true
}
function cerrarModal() {
  isModalVisible.value = false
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
.table th, .table td {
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

