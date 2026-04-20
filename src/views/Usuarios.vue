<!-- eslint-disable vue/multi-word-component-names -->
<template>
  <div class="w-full h-full bg-white">
    <h1 class="text-4xl font-bold text-green-600 mb-10">Usuarios</h1>

    <!-- Search bar -->
    <div class="flex items-center mb-4">
      <div class="relative">
        <input v-model="searchQuery" @input="currentPage = 1" placeholder="Buscar usuario"
          class="pl-10 pr-4 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-green-500" />
        <i class="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
      </div>
      <button class="ml-4 px-4 py-2 bg-green-100 text-green-700 rounded-full border border-green-700 hover:bg-green-200" v-if="rol === Roles_validos.admin || rol == Roles_validos.curador"
        @click="redirectToAddUser">
        Añadir usuario
      </button>
    </div>

    <!-- Users Table -->
    <div class="overflow-x-auto bg-white rounded-lg shadow">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-50">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Id</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Nombre completo
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Usuario</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Rol</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Usuario temporal
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Estado</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Acciones</th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <tr v-for="(user, index) in paginatedUsers" :key="`${user.usuario_id.id_usuario}-${index}`"
            :class="{ 'bg-gray-100': user.usuario_id.activo === false }">
            <td class="px-6 py-4 whitespace-nowrap">{{ user.usuario_id.id_usuario }}</td>
            <td class="px-6 py-4 whitespace-nowrap">{{ user.usuario_id.nombres + ' ' + user.usuario_id.apellidos }}</td>
            <td class="px-6 py-4 whitespace-nowrap">{{ user.usuario_id.username }}</td>
            <td class="px-6 py-4 whitespace-nowrap">{{ user.rol_id.nombre_rol }}</td>
            <td class="px-6 py-4 whitespace-nowrap" v-if="user.fecha_expiracion !== null">Sí</td>
            <td class="px-6 py-4 whitespace-nowrap" v-if="user.fecha_expiracion === null">No</td>
            <td class="px-6 py-4 whitespace-nowrap" v-if="user.usuario_id.activo === true">Activo</td>
            <td class="px-6 py-4 whitespace-nowrap" v-if="user.usuario_id.activo === false">Inactivo</td>

            <td class="px-6 py-4 whitespace-nowrap">
              <!-- Botones para usuarios activos -->
              <div v-if="user.usuario_id.activo === true">
                <i @click="showModal(user)" class="fas fa-eye text-blue-500 cursor-pointer icon-hover"></i>
                <i class="fas fa-edit text-yellow-500 cursor-pointer ml-2 icon-hover"
                  @click="editarUsuario(user.usuario_id.id_usuario)" v-if="rol === Roles_validos.admin || rol == Roles_validos.curador"></i>
                <i @click="showDeleteModal(user)"
                  class="fas fa-trash-alt text-red-500 cursor-pointer ml-2 icon-hover" v-if="rol === Roles_validos.admin || rol == Roles_validos.curador"></i>
              </div>
              <!-- Botones para usuarios inactivos -->
              <div v-if="user.usuario_id.activo === false">
                <i  @click="showModal(user)"
                  class="fas fa-eye text-blue-500 cursor-pointer icon-hover"></i>
                <i @click="openReactivationModal(user)"
                  class="fas fa-sync-alt text-green-500 cursor-pointer ml-2 icon-hover" v-if="rol === Roles_validos.admin || rol == Roles_validos.curador"></i>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <!-- Pagination -->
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
    <!-- Reactivation Confirmation Modal -->
    <div v-if="isReactivationModalVisible" class="fixed z-10 inset-0 overflow-y-auto">
      <div class="flex items-center justify-center min-h-screen px-4">
        <div class="bg-white rounded-lg overflow-hidden shadow-xl transform transition-all sm:max-w-md sm:w-full">
          <div class="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
            <h3 class="text-lg leading-6 font-medium text-gray-900">Confirmación de Reactivación</h3>
            <div class="mt-2">
              <p>¿Estás seguro de que deseas reactivar este usuario?</p>
              <!-- Mensaje de error si la contraseña es incorrecta -->
              <p v-if="reactivationError" class="mt-2 text-red-500">Contraseña incorrecta. Por favor, intentalo de
                nuevo.</p>
              <input v-model="reactivationPassword" type="password" placeholder="Contraseña"
                class="mt-2 px-4 py-2 border rounded-md w-full">
              <p v-if="justificationError" class="mt-2 text-red-500">
                La justificación no puede estar vacía.
              </p>
              <textarea v-model="reactJustificacion" placeholder="Justificación de reactivación" required
                class="mt-2 px-4 py-2 border rounded-md w-full resize-none"></textarea>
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

    <!-- User Info Modal -->
    <div v-if="isUserModalVisible" class="fixed z-10 inset-0 overflow-y-auto">
      <div class="flex items-center justify-center min-h-screen px-4">
        <div class="bg-white rounded-lg overflow-hidden shadow-xl transform transition-all sm:max-w-md sm:w-full">
          <div class="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
            <h3 class="text-lg leading-6 font-medium text-gray-900">Información del Usuario</h3>
            <div class="mt-2">
              <p><strong>Id:</strong> {{ currentUser.usuario_id.id_usuario }}</p>
              <p><strong>Nombre completo:</strong> {{ currentUser.usuario_id.nombres + ' ' +
                currentUser.usuario_id.apellidos }}</p>
              <p><strong>Usuario:</strong> {{ currentUser.usuario_id.username }}</p>
              <p><strong>Teléfono:</strong> {{ currentUser.usuario_id.telefono }}</p>
              <p><strong>Rol:</strong> {{ currentUser.rol_id.nombre_rol }}</p>
              <p v-if="currentUser.fecha_expiracion !== null"><strong>Usuario temporal:</strong> Sí</p>
              <p v-if="currentUser.fecha_expiracion !== null"><strong>Responsable:</strong> {{
                currentUser.responsable_id.username + ' ' + currentUser.responsable_id.nombres + ' ' +
                currentUser.responsable_id.apellidos }}</p>
              <p v-if="currentUser.fecha_expiracion !== null"><strong>Fecha de expiracion:</strong>{{
                formatDate(currentUser.fecha_expiracion) }}</p>
              <p v-if="currentUser.fecha_expiracion === null"><strong>Usuario temporal:</strong> No</p>
              <p v-if="currentUser.usuario_id.activo === true"><strong>Estado:</strong> Activo </p>
              <p v-if="currentUser.usuario_id.activo === false"><strong>Estado:</strong> Inactivo </p>
              <p><strong>Fecha de registro: </strong> {{ formatDate(currentUser.usuario_id.created_at) }}</p>
            </div>
          </div>
          <div class="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
            <button @click="closeModal"
              class="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-green-600 text-base font-medium text-white hover:bg-green-700 focus:outline-none sm:ml-3 sm:w-auto sm:text-sm">
              Cerrar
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
              <p>¿Estás seguro de que deseas eliminar este usuario?</p>
              <!-- Mensaje de error si la contraseña es incorrecta -->
              <p v-if="deleteError" class="mt-2 text-red-500">Contraseña incorrecta. Por favor, intentalo de nuevo.</p>
              <input v-model="deletePassword" type="password" placeholder="Contraseña"
                class="mt-2 px-4 py-2 border rounded-md w-full">
              <p v-if="justificationError" class="mt-2 text-red-500">
                La justificación no puede estar vacía.
              </p>
              <textarea v-model="deleteJustificacion" placeholder="Justificación de eliminación" required
                class="mt-2 px-4 py-2 border rounded-md w-full resize-none"></textarea>
            </div>
          </div>
          <div class="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
            <button @click="deleteUser"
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


// Usamos el hook de Vue Router para acceder a la instancia del router
const router = useRouter();

// Redirige al usuario a la página de "AgregarUsuario"
function redirectToAddUser() {
  router.push({ name: 'AgregarUsuario' });
}

// Redirige al usuario a la página de "EditarUsuario"
function editarUsuario(userId: number) {
  router.push({ name: 'EditarUsuario', params: { id: userId } });
}

// Importación y uso de refs para las variables reactivas
import { ref, computed, onMounted } from 'vue';
import { Usuarios, Usuarios_has_roles } from 'utils/types/types';
import { useRouter } from 'vue-router';
import { UsuariosService } from '../services/usuarios.service';
import { JwtService } from '../services/jwt.service';
import { LogsDto } from '../utils/types/dtos';
import { LogsService } from '../services/logs.service';
import { Roles_validos } from '../utils/types/enums';



const searchQuery = ref('');
const users = ref<Usuarios_has_roles[]>([]);
const currentUser = ref<Usuarios_has_roles>(null);
const usuarioIniciado = ref<Usuarios>()

const isUserModalVisible = ref(false);

const isDeleteModalVisible = ref(false);
const deletePassword = ref('');
const isReactivationModalVisible = ref(false); // Para controlar el modal de reactivación
const reactivationPassword = ref(''); // Para el campo de contraseña en el modal de reactivación
const deleteError = ref(false); // Para manejar el error de contraseña en eliminación
const reactivationError = ref(false); // Para manejar el error de contraseña en reactivación
const justificationError = ref(false); // Para manejar el error de justificación en eliminación
const deleteJustificacion = ref(''); // Para el campo de justificación en el modal de eliminacion
const reactJustificacion = ref(''); // Para el campo de justificación en el modal de reactivación

const jwtService = new JwtService();
const usuariosService = new UsuariosService(jwtService);
const logsService = new LogsService(jwtService);

// Filtrar los usuarios por la búsqueda
const filteredUsers = computed(() => {
  const q = searchQuery.value.trim().toLowerCase();
  if (!q) return users.value;

  return users.value.filter(user => {
    // Construye un array de campos sobre los que buscar
    const fields = [
      String(user.id_us_rol),
      // nombre completo
      `${user.usuario_id.nombres} ${user.usuario_id.apellidos}`,
      user.usuario_id.username,
      user.rol_id.nombre_rol,
      user.usuario_id.activo ? 'activo' : 'inactivo'
    ];
    // Comprueba si alguno contiene la query
    return fields.some(f => f.toLowerCase().includes(q));
  });
});

const rol = ref<string>()
onMounted(async () => {
  rol.value = await jwtService.getRol()
  const id_usuario: number = await Number(jwtService.getSub());

  const response = await usuariosService.getUsuariosConRolesSeparados();

  usuarioIniciado.value = await usuariosService.getUsuarioPorID(id_usuario);

  users.value = response;

  users.value = users.value.sort((a, b) => a.usuario_id.id_usuario - b.usuario_id.id_usuario)
})
// Función para mostrar el modal de reactivación
function openReactivationModal(user) {
  currentUser.value = user;
  isReactivationModalVisible.value = true;
  reactivationError.value = false; // Resetear el error al abrir el modal
}

// Función para cerrar el modal de reactivación
function closeReactivationModal() {
  isReactivationModalVisible.value = false;
  reactivationPassword.value = ''; // Limpiar la contraseña
  reactivationError.value = false; // Resetear el error al cerrar el modal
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

// Funciones para manejar los modales de "ver" y "eliminar"
function showModal(user) {
  currentUser.value = user;
  isUserModalVisible.value = true;
}

function closeModal() {
  isUserModalVisible.value = false;
}

function showDeleteModal(user) {
  currentUser.value = user;
  isDeleteModalVisible.value = true;
  deleteError.value = false; // Resetear error al abrir modal de eliminación
}

function closeDeleteModal() {
  isDeleteModalVisible.value = false;
  deletePassword.value = ''; // Limpiar la contraseña
  deleteError.value = false; // Resetear el error al cerrar el modal
  deleteJustificacion.value = ''
  justificationError.value = false

}

// Función para desactivar al usuario
async function deleteUser() {
  verificarCamposDelete();
  if (await usuariosService.compararContrasena(deletePassword.value, Number(jwtService.getSub()))) {
    try {
      //Agregar pantalla de carga o modal de carga
      await usuariosService.desactivarUsuario(currentUser.value.usuario_id.id_usuario)
      //Agregar pantalla o modal de usuario desactivado
      console.log('usuario desactivado', currentUser.value);
      const log: LogsDto = {
        usuario: usuarioIniciado.value.username + ' ' +
          usuarioIniciado.value.nombres + ' ' +
          usuarioIniciado.value.apellidos,
        modulo: 'Usuarios',
        accion: 'DESACTIVAR USUARIO',
        descripcion: `El usuario ${usuarioIniciado.value.nombres + ' ' +
          usuarioIniciado.value.apellidos} con código ${usuarioIniciado.value.username},
        desactivó el usuario ${currentUser.value.usuario_id.nombres + ' ' +
          currentUser.value.usuario_id.apellidos}
        con código ${currentUser.value.usuario_id.username}. `,
        justificacion: deleteJustificacion.value
      }
      await logsService.crearLog(log);
      users.value = await usuariosService.getUsuariosConRolesSeparados();
      users.value = users.value.sort((a, b) => a.usuario_id.id_usuario - b.usuario_id.id_usuario)
      closeReactivationModal();
    } catch (error) {
      console.error(error);
      //Agregar vista de error
    }

  } else {
    deleteError.value = true;
    setTimeout(() => {
      deleteError.value = false;
    }, 3000);
  }
}
// Función para reactivar al usuario
async function reactivateUser() {

  verificarCamposReactivacion();
  if (await usuariosService.compararContrasena(reactivationPassword.value, Number(jwtService.getSub()))) {
    try {
      //Agregar pantalla de carga o modal de carga
      await usuariosService.reactivarUsuario(currentUser.value.usuario_id.id_usuario)
      //Agregar pantalla o modal de usuario desactivado
      console.log('usuario reactivado', currentUser.value);
      const log: LogsDto = {
        usuario: usuarioIniciado.value.username + ' ' +
          usuarioIniciado.value.nombres + ' ' +
          usuarioIniciado.value.apellidos,
        modulo: 'Usuarios',
        accion: 'REACTIVAR USUARIO',
        descripcion: `El usuario ${usuarioIniciado.value.nombres + ' ' +
          usuarioIniciado.value.apellidos} con código ${usuarioIniciado.value.username},
        reactivó el usuario ${currentUser.value.usuario_id.nombres + ' ' +
          currentUser.value.usuario_id.apellidos}
        con código ${currentUser.value.usuario_id.username}.`,
        justificacion: reactJustificacion.value
      }
      await logsService.crearLog(log);
      users.value = await usuariosService.getUsuariosConRolesSeparados();
      users.value = users.value.sort((a, b) => a.usuario_id.id_usuario - b.usuario_id.id_usuario)
      closeReactivationModal();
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
const currentPage = ref(1)
const itemsPerPage = 7

const paginatedUsers = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  return filteredUsers.value.slice(start, start + itemsPerPage)
})

const totalPages = computed(() => Math.ceil(filteredUsers.value.length / itemsPerPage))

function goToPage(page: number) {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page
  }
}

</script>

<style scoped>
/* Aquí puedes agregar los estilos específicos para el componente */
.icon-hover {
  cursor: pointer;
  transition: transform 0.2s ease;
}

.icon-hover:hover {
  transform: scale(1.25);
}
</style>
