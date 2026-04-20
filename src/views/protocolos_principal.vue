<template>
  <div class="w-full h-full bg-white">
    <h1 class="text-4xl font-bold text-green-600 mb-10">Protocolos</h1>

    <!-- Barra de búsqueda -->
    <div class="flex items-center mb-4">
      <div class="relative">
        <input v-model="searchQuery" @input="currentPage = 1" placeholder="Buscar protocolos"
          class="pl-10 pr-4 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-green-500" />
        <i class="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
      </div>
    </div>
    <div class="overflow-x-auto bg-white rounded-lg shadow">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-50">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Id</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Planta id</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Nombre</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Protocolo a
              corto plazo</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Crecimiento
              minimo</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Criopreservacion
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Duplicado</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Acciones</th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <tr v-for="protocolo in paginatedProtocolo" :key="protocolo.id_prt_gen">
            <td class="px-6 py-4 whitespace-nowrap">{{ protocolo.id_prt_gen }}</td>
            <td class="px-6 py-4 whitespace-nowrap">{{ protocolo.planta_id.numero_trazabilidad }}</td>
            <td class="px-6 py-4 whitespace-nowrap">{{ protocolo.planta_id.nombre_comun }}</td>
            <td class="px-6 py-4 whitespace-nowrap">{{ protocolo.corto_plazo ? 'Sí' : 'No' }}</td>
            <td class="px-6 py-4 whitespace-nowrap">{{ protocolo.cr_min ? 'Sí' : 'No' }}</td>
            <td class="px-6 py-4 whitespace-nowrap">{{ protocolo.criop ? 'Sí' : 'No' }}</td>
            <td class="px-6 py-4 whitespace-nowrap">{{ protocolo.duplicado ? 'Sí' : 'No' }}</td>
            <td class="px-4 py-3 text-center whitespace-nowrap">
              <i class="fas fa-eye text-blue-500 cursor-pointer icon-hover" @click="verProtocolo(protocolo)"></i>
              <i class="fas fa-clone text-green-500 cursor-pointer ml-2 icon-hover" v-if="protocolo.duplicado === false"
                @click="abrirActivarModal(protocolo)"></i>
              <i class="fas fa-clone text-red-500 cursor-pointer ml-2 icon-hover" v-if="protocolo.duplicado === true"
                @click="abrirDesactivarModal(protocolo)"></i>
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
          <p><strong>ID:</strong> {{ protocoloSeleccionado.id_prt_gen }}</p>
          <p><strong>Número de trazabilidad de planta:</strong> {{ protocoloSeleccionado.planta_id.numero_trazabilidad
            }}</p>
          <p><strong>Nombre:</strong> {{ protocoloSeleccionado.planta_id.nombre_comun }}</p>
          <br>
          <div v-if="protocoloSeleccionado.corto_plazo">
            <p><strong>Periodo a corto plazo:</strong> {{ protocoloSeleccionado.corto_plazo.id_cr_plazo }}</p>
            <hr>
            <p><strong>Última inspección:</strong> {{
              formatearFecha(String(protocoloSeleccionado.corto_plazo.fecha_ult_inspeccion)) }}</p>
            <p><strong>Siguiente insepcción:</strong> {{
              formatearFecha(String(protocoloSeleccionado.corto_plazo.fecha_sig_inspeccion)) }}</p>
            <hr>
            <br>
          </div>
          <div v-if="!protocoloSeleccionado.corto_plazo">
            <p><strong>Periodo a corto plazo:</strong> No</p>
          </div>
          <div v-if="protocoloSeleccionado.cr_min">
            <p><strong>Periodo a crecimiento mínimo:</strong> {{ protocoloSeleccionado.cr_min.id_cr_min }}</p>
            <hr>
            <p><strong>Último subcultivo:</strong> {{
              formatearFecha(String(protocoloSeleccionado.cr_min.ultimo_subcultivo)) }}</p>
            <p><strong>Siguiente subcultivo:</strong> {{
              formatearFecha(String(protocoloSeleccionado.cr_min.siguiente_subcultivo)) }}</p>
            <hr>
            <br>
          </div>
          <div v-if="!protocoloSeleccionado.cr_min">
            <p><strong>Periodo a crecimiento mínimo:</strong> No</p>
          </div>
          <div v-if="protocoloSeleccionado.criop">
            <p><strong>Periodo a criopreservación:</strong> {{ protocoloSeleccionado.criop.id_criop }}</p>
            <hr>
            <p><strong>Última recuperación:</strong> {{
              formatearFecha(String(protocoloSeleccionado.criop.fecha_ultima_recuperacion)) }}</p>
            <p><strong>Siguiente recuperación:</strong> {{
              formatearFecha(String(protocoloSeleccionado.criop.fecha_sig_recuperacion)) }}</p>
            <hr>
            <br>
          </div>
          <div v-if="!protocoloSeleccionado.criop">
            <p><strong>Periodo a criopreservación:</strong> No</p>
          </div>
          <p><strong>Duplicado:</strong> {{ protocoloSeleccionado.duplicado ? 'Sí' : 'No' }}</p>
          <button @click="cerrarModal" class="mt-4 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
            Cerrar
          </button>
        </div>
      </div>
    </div>


    <!-- Activar duplicado Confirmation Modal -->
    <div v-if="isActivarModalVisible" class="fixed z-10 inset-0 overflow-y-auto">
      <div class="flex items-center justify-center min-h-screen px-4">
        <div class="bg-white rounded-lg overflow-hidden shadow-xl transform transition-all sm:max-w-md sm:w-full">
          <div class="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
            <h3 class="text-lg leading-6 font-medium text-gray-900">Confirmación de duplicado</h3>
            <div class="mt-2">
              <p>¿Estás seguro de que desea activar el duplicado de esta planta?</p>
              <!-- Mensaje de error si la contraseña es incorrecta -->
              <p v-if="activarError" class="mt-2 text-red-500">Contraseña incorrecta. Por favor, intentalo de nuevo.</p>
              <input v-model="activarPassword" type="password" placeholder="Contraseña"
                class="mt-2 px-4 py-2 border rounded-md w-full">
            </div>
          </div>
          <div class="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
            <button @click="activarDesactivarDuplicado"
              class="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-green-600 text-base font-medium text-white hover:bg-green-700 sm:ml-3 sm:w-auto sm:text-sm">
              Activar duplicado
            </button>
            <button @click="closeActivarModal"
              class="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm">
              Cancelar
            </button>
          </div>
        </div>
      </div>
    </div>


    <!-- Desactivar duplicado Confirmation Modal -->
    <div v-if="isDesactivarModalVisible" class="fixed z-10 inset-0 overflow-y-auto">
      <div class="flex items-center justify-center min-h-screen px-4">
        <div class="bg-white rounded-lg overflow-hidden shadow-xl transform transition-all sm:max-w-md sm:w-full">
          <div class="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
            <h3 class="text-lg leading-6 font-medium text-gray-900">Confirmación de desactivación</h3>
            <div class="mt-2">
              <p>¿Estás seguro de que desea desactivar el duplicado de esta planta?</p>
              <!-- Mensaje de error si la contraseña es incorrecta -->
              <p v-if="desactivarError" class="mt-2 text-red-500">Contraseña incorrecta. Por favor, intentalo de nuevo.
              </p>
              <input v-model="desactivarPassword" type="password" placeholder="Contraseña"
                class="mt-2 px-4 py-2 border rounded-md w-full">
              <p v-if="justificationError" class="mt-2 text-red-500">
                La justificación no puede estar vacía.
              </p>
              <textarea v-model="desactivarJustificacion" placeholder="Justificación de desactivación" required
                class="mt-2 px-4 py-2 border rounded-md w-full resize-none"></textarea>
            </div>
          </div>
          <div class="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
            <button @click="activarDesactivarDuplicado"
              class="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-red-600 text-base font-medium text-white hover:bg-red-700 sm:ml-3 sm:w-auto sm:text-sm">
              Desctivar duplicado
            </button>
            <button @click="closeDesactivarModal"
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
import { JwtService } from '../services/jwt.service'
import { Protocolos_general, Usuarios } from '../utils/types/types'
import { ref, computed, onMounted } from 'vue'
import { ProtocolosGeneralService } from '../services/protocolos-general.service';
import { LogsService } from '../services/logs.service';
import { LogsDto } from '../utils/types/dtos';
import { UsuariosService } from '../services/usuarios.service';


const jwtService = new JwtService();
const protocolosGService = new ProtocolosGeneralService(jwtService);
const usuariosService = new UsuariosService(jwtService);
const logsService = new LogsService(jwtService);

const protocolos = ref<Protocolos_general[]>([])
const protocoloSeleccionado = ref<Protocolos_general>()
const usuarioIniciado = ref<Usuarios>()

const searchQuery = ref('')

const isActivarModalVisible = ref<boolean>(false);
const isDesactivarModalVisible = ref<boolean>(false);
const activarError = ref<boolean>(false); //error en la contraseña, cambia a true y muestra el error
const desactivarError = ref<boolean>(false); //error en la contraseña, cambia a true y muestra el error
const activarPassword = ref<string>();
const desactivarPassword = ref<string>();
const justificationError = ref<boolean>(false);
const desactivarJustificacion = ref<string>('');

// Filtrar según la búsqueda

const filteredProtocolo = computed(() => {
  return protocolos.value.filter(sol =>
    Object.values(sol).some(v =>
      String(v).toLowerCase().includes(searchQuery.value.toLowerCase())
    )
  )
})

const currentPage = ref(1)
const itemsPerPage = 7

const paginatedProtocolo = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  return filteredProtocolo.value.slice(start, start + itemsPerPage)
})

const totalPages = computed(() => Math.ceil(filteredProtocolo.value.length / itemsPerPage))

function goToPage(page) {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page
  }
}



onMounted(async () => {
  protocolos.value = await protocolosGService.getProtocolosGService();
  protocolos.value = protocolos.value.sort((a,b) => a.id_prt_gen - b.id_prt_gen)
  const id_usuario: number = await Number(jwtService.getSub());
  usuarioIniciado.value = await usuariosService.getUsuarioPorID(id_usuario);
})
function verProtocolo(protocolo) {
  protocoloSeleccionado.value = protocolo
  isModalVisible.value = true
}

function cerrarModal() {
  isModalVisible.value = false
}

const isModalVisible = ref(false)

// Función para cerrar el modal de activación del duplicado
function closeActivarModal() {
  isActivarModalVisible.value = false;
  activarPassword.value = ''; // Limpiar la contraseña
  activarError.value = false; // Resetear el error al cerrar el modal
}

// Función para cerrar el modal de desactivación del duplicado
function closeDesactivarModal() {
  isDesactivarModalVisible.value = false;
  desactivarPassword.value = ''; // Limpiar la contraseña
  desactivarError.value = false; // Resetear el error al cerrar el modal
}

/**
 * Esta función sirve para abrir el modal que pregunta
 * si desea cambiar el estado de duplicado a verdadero
 * @param protocolo Protocolo que el usuario seleccionó
 */
function abrirActivarModal(protocolo: Protocolos_general) {
  protocoloSeleccionado.value = protocolo;
  isActivarModalVisible.value = true;
  activarError.value = false;
}

/**
 * Esta función sirve para abrir el modal que pregunta
 * si desea cambiar el estado de duplicado a verdadero
 * @param protocolo Protocolo que el usuario seleccionó
 */
function abrirDesactivarModal(protocolo: Protocolos_general) {
  protocoloSeleccionado.value = protocolo;
  isDesactivarModalVisible.value = true;
  desactivarError.value = false;
}

async function activarDesactivarDuplicado() {
  try {
    console.log(protocoloSeleccionado.value.id_prt_gen)
    if (protocoloSeleccionado.value.duplicado === false) { //Se va a activar el protocolo de duplicado
      console.log(protocoloSeleccionado.value.duplicado)
      if (usuariosService.compararContrasena(activarPassword.value, jwtService.getSub())) { //Compara la contrasena ingresada con la del usuario que inició sesión
        console.log('Cambiando estado a activo...')
        await protocolosGService.cambiarEstadoDuplicado(protocoloSeleccionado.value.planta_id.id_dato)
        const log: LogsDto = {
          usuario: usuarioIniciado.value.username + ' ' +
            usuarioIniciado.value.nombres + ' ' +
            usuarioIniciado.value.apellidos,
          modulo: 'Protocolos',
          accion: 'ACTIVAR DUPLICADO',
          descripcion: `El usuario ${usuarioIniciado.value.nombres + ' ' +
            usuarioIniciado.value.apellidos} con código ${usuarioIniciado.value.username},
        activó el protocolo de duplicado en la planta ${protocoloSeleccionado.value.planta_id.numero_trazabilidad + ' ' + protocoloSeleccionado.value.planta_id.nombre_cientifico + ' ' + protocoloSeleccionado.value.planta_id.nombre_comun}`,
        }
        await logsService.crearLog(log);
        protocolos.value = await protocolosGService.getProtocolosGService();
        isActivarModalVisible.value = false;
        activarPassword.value = ''
        protocolos.value = protocolos.value.sort((a,b) => a.id_prt_gen - b.id_prt_gen)
      }
    } else { //Se va a desactivar el protocolo de duplicado
      console.log(protocoloSeleccionado.value.duplicado)
      if (usuariosService.compararContrasena(desactivarPassword.value, jwtService.getSub())) { //Compara la contrasena ingresada con la del usuario que inició sesión
        console.log('Cambiando estado a desactivado...')
        await protocolosGService.cambiarEstadoDuplicado(protocoloSeleccionado.value.planta_id.id_dato)
        const log: LogsDto = {
          usuario: usuarioIniciado.value.username + ' ' +
            usuarioIniciado.value.nombres + ' ' +
            usuarioIniciado.value.apellidos,
          modulo: 'Protocolos',
          accion: 'DESACTIVAR DUPLICADO',
          descripcion: `El usuario ${usuarioIniciado.value.nombres + ' ' +
            usuarioIniciado.value.apellidos} con código ${usuarioIniciado.value.username},
        desactivó el protocolo de duplicado en la planta ${protocoloSeleccionado.value.planta_id.numero_trazabilidad + ' ' + protocoloSeleccionado.value.planta_id.nombre_cientifico + ' ' + protocoloSeleccionado.value.planta_id.nombre_comun}`,
          justificacion: desactivarJustificacion.value
        }
        desactivarJustificacion.value = ''
        await logsService.crearLog(log);
        protocolos.value = await protocolosGService.getProtocolosGService();
        isDesactivarModalVisible.value = false;
        desactivarPassword.value = ''
        protocolos.value = protocolos.value.sort((a,b) => a.id_prt_gen - b.id_prt_gen)
      }
    }

  } catch (error) {
    console.error(error);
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

.icon-hover {
  cursor: pointer;
  transition: transform 0.2s ease;
}

.icon-hover:hover {
  transform: scale(1.25);
}
</style>
