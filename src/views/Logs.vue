<!-- eslint-disable vue/multi-word-component-names -->
<template>
  <div class="w-full h-full bg-white">
    <h1 class="text-4xl font-bold text-green-600 mb-10">Historial de Logs</h1>

    <!-- Barra de búsqueda -->
    <div class="flex items-center mb-4">
      <div class="relative">
        <input
          v-model="searchQuery"
          @input="currentPage = 1"
          placeholder="Buscar log"
          class="pl-10 pr-4 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-green-500"
        />
        <i class="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
      </div>
          <button
      class="ml-4 px-4 py-2 bg-green-100 text-green-700 rounded-full border border-green-700 hover:bg-green-200"
      @click="abrirModalFiltros"
    >
      Filtros
    </button>

    </div>

    <!-- Tabla de logs -->
    <div class="overflow-x-auto bg-white rounded-lg shadow">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-50">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">ID</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Usuario</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Módulo</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Acción</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Fecha</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Acciones</th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <tr v-for="(log, index) in paginatedLogs" :key="`${log.id}-${index}`" class="hover:bg-gray-100">
            <td class="px-6 py-4">{{ log.id }}</td>
            <td class="px-6 py-4">{{ log.usuario }}</td>
            <td class="px-6 py-4">{{ log.modulo }}</td>
            <td class="px-6 py-4">{{ log.accion }}</td>
            <td class="px-6 py-4">{{ new Date(log.fecha_accion).toLocaleString() }}</td>
            <td class="px-6 py-4">
              <i class="fas fa-eye text-blue-500 cursor-pointer icon-hover" @click="verLog(log)"></i>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <!-- Paginación -->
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
    <!-- Modal de detalle del log -->
    <div v-if="isModalVisible" class="fixed z-10 inset-0 overflow-y-auto">
      <div class="flex items-center justify-center min-h-screen px-4">
        <div class="bg-white rounded-lg shadow-xl w-full max-w-md p-6">
          <h2 class="text-lg font-bold mb-4">Detalle del Log</h2>
          <p><strong>ID:</strong> {{ logSeleccionado.id }}</p>
          <p><strong>Usuario:</strong> {{ logSeleccionado.usuario }}</p>
          <p><strong>Módulo:</strong> {{ logSeleccionado.modulo }}</p>
          <p><strong>Acción:</strong> {{ logSeleccionado.accion }}</p>
          <p><strong>Descripción:</strong> {{ logSeleccionado.descripcion }}</p>
          <p v-if="logSeleccionado.justificacion"><strong>Justificación:</strong> {{ logSeleccionado.justificacion }}</p>
          <p><strong>Fecha:</strong> {{ new Date(logSeleccionado.fecha_accion).toLocaleString() }}</p>
          <button @click="cerrarModal" class="mt-4 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
            Cerrar
          </button>
        </div>
      </div>
    </div>
  </div>

<!-- Modal de Filtros -->
<div v-if="isFiltroModalVisible" class="fixed z-10 inset-0 overflow-y-auto">
  <div class="flex items-center justify-center min-h-screen px-4">
    <div class="bg-white rounded-lg shadow-xl w-full max-w-md p-6">
      <h2 class="text-lg font-bold mb-4">Aplicar Filtros</h2>

      <!-- Usuario -->
      <div class="mb-3">
        <label class="block text-sm font-medium text-gray-700">Usuario</label>
        <select
          v-model="filtroUsuarioTemp"
          class="mt-1 block w-full px-3 py-2 border rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
        >
          <option value="">Todos</option>
          <option
            v-for="usuario in usuariosDisponibles"
            :key="usuario"
            :value="usuario"
          >
            {{ usuario }}
          </option>
        </select>
      </div>

      <!-- Módulo -->
      <div class="mb-3">
        <label class="block text-sm font-medium text-gray-700">Módulo</label>
        <select
          v-model="filtroModuloTemp"
          class="mt-1 block w-full px-3 py-2 border rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
        >
          <option value="">Todos</option>
          <option
            v-for="modulo in modulosDisponibles"
            :key="modulo"
            :value="modulo"
          >
            {{ modulo }}
          </option>
        </select>
      </div>

      <!-- Acción -->
      <div class="mb-3">
        <label class="block text-sm font-medium text-gray-700">Acción</label>
        <select
          v-model="filtroAccionTemp"
          class="mt-1 block w-full px-3 py-2 border rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
        >
          <option value="">Todas</option>
          <option
            v-for="accion in accionesDisponibles"
            :key="accion"
            :value="accion"
          >
            {{ accion }}
          </option>
        </select>
      </div>

      <!-- Fecha -->
      <div class="mb-3">
        <label class="block text-sm font-medium text-gray-700">Fecha (AAAA-MM-DD)</label>
        <input
          v-model="filtroFechaTemp"
          type="date"
          class="mt-1 block w-full px-3 py-2 border rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
        />
      </div>

      <!-- Contenedor completo alineado a la derecha -->
      <div class="flex flex-col items-end mt-4 space-y-2">

      <!-- Texto clickeable para limpiar -->
      <span
        class="text-sm text-red-600 cursor-pointer hover:underline"
        @click="limpiarFiltros"
      >
        Limpiar filtros
      </span>

      <!-- Botones Aplicar y Cancelar -->
      <div class="flex space-x-2">
        <button
          class="px-4 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400"
          @click="cerrarModalFiltros"
        >
          Cancelar
        </button>
        <button
          class="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
          @click="aplicarFiltros"
        >
          Aplicar
        </button>
      </div>

      </div>

    </div>
  </div>
</div>


</template>

<script setup lang="ts">
import { JwtService } from '../services/jwt.service'
import { LogsService } from '../services/logs.service';
import { Logs } from '../utils/types/types'
import { ref, computed, onMounted } from 'vue'


const jwtService = new JwtService();
const logsService = new LogsService(jwtService);

const isFiltroModalVisible = ref(false)
const filtroUsuario = ref('')
const filtroModulo = ref('')
const filtroAccion = ref('')
const filtroFecha = ref('')

// Opciones de filtro dinámicas
const usuariosDisponibles = computed(() => [...new Set(logs.value.map(log => log.usuario))])
const modulosDisponibles = computed(() => [...new Set(logs.value.map(log => log.modulo))])
const accionesDisponibles = computed(() => [...new Set(logs.value.map(log => log.accion))])

//guardar temporalmente los filtros aplicados
const filtroUsuarioTemp = ref('')
const filtroModuloTemp = ref('')
const filtroAccionTemp = ref('')
const filtroFechaTemp = ref('')

onMounted(async () => {
  logs.value = await logsService.verLogs();
})

function abrirModalFiltros() {
  filtroUsuarioTemp.value = filtroUsuario.value
  filtroModuloTemp.value = filtroModulo.value
  filtroAccionTemp.value = filtroAccion.value
  filtroFechaTemp.value = filtroFecha.value
  isFiltroModalVisible.value = true
}

function cerrarModalFiltros() {
  isFiltroModalVisible.value = false
}

function aplicarFiltros() {
  filtroUsuario.value = filtroUsuarioTemp.value
  filtroModulo.value = filtroModuloTemp.value
  filtroAccion.value = filtroAccionTemp.value
  filtroFecha.value = filtroFechaTemp.value
  isFiltroModalVisible.value = false
}

function limpiarFiltros() {
  filtroUsuario.value = ''
  filtroModulo.value = ''
  filtroAccion.value = ''
  filtroFecha.value = ''
  isFiltroModalVisible.value = false
}


// Datos simulados para los logs
const logs = ref<Logs[]>([])

const searchQuery = ref('')
const currentPage = ref(1)
const itemsPerPage = 7

const filteredLogs = computed(() => {
  return logs.value.filter(log =>
    (!filtroUsuario.value || log.usuario.toLowerCase().includes(filtroUsuario.value.toLowerCase())) &&
    (!filtroModulo.value || log.modulo === filtroModulo.value) &&
    (!filtroAccion.value || log.accion === filtroAccion.value) &&
    (!filtroFecha.value || log.fecha_accion.startsWith(filtroFecha.value))
  )
})
const paginatedLogs = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  return filteredLogs.value.slice(start, start + itemsPerPage)
})

const totalPages = computed(() => Math.ceil(filteredLogs.value.length / itemsPerPage))

function goToPage(page: number) {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page
  }
}

// Control del modal
const isModalVisible = ref(false)
const logSeleccionado = ref<Logs>()

// Función para abrir modal con detalle
function verLog(log:Logs) {
  logSeleccionado.value = log
  isModalVisible.value = true
}

// Función para cerrar modal
function cerrarModal() {
  isModalVisible.value = false
}
</script>

<style scoped>
/* Puedes agregar estilos adicionales si lo requieres */
.icon-hover {
  cursor: pointer;
  transition: transform 0.2s ease;
}

.icon-hover:hover {
  transform: scale(1.25);
}
</style>
