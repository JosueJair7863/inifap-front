<template>
  <div class="w-full h-full bg-white">
    <h1 class="text-4xl font-bold text-green-600 mb-10">Registro de usuario</h1>
    <form @submit.prevent="handleSubmit">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
        <div>
          <label for="nombre" class="block text-lg font-medium text-gray-700">Nombre(s)</label>
          <input v-model="formData.nombre" type="text" id="nombre" placeholder="Ingresa un nombre"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50">
        </div>
        <div>
          <label for="apellidos" class="block text-lg font-medium text-gray-700">Apellidos</label>
          <input v-model="formData.apellidos" type="text" id="apellidos" placeholder="Ingresa los apellidos"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50">
        </div>
        <div>
          <label for="correo" class="block text-lg font-medium text-gray-700">Correo electrónico</label>
          <input v-model="formData.correo" type="email" id="correo" placeholder="Ingresa un correo válido"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50">
        </div>
        <div>
          <label for="telefono" class="block text-lg font-medium text-gray-700">Teléfono</label>
          <input v-model="formData.telefono" type="tel" id="telefono" placeholder="Ingresa un número de teléfono"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50">
        </div>
        <div>
          <label for="rol" class="block text-lg font-medium text-gray-700">Rol de usuario</label>
          <select v-model="formData.rol" id="rol"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50">
            <option>Selecciona un rol</option>
            <!-- Agregar opciones dinámicas o fijas según sea necesario -->
            <option v-for="rol in roles" :key="rol.id_rol" :value="rol.id_rol">{{ rol.nombre_rol }}</option>

          </select>
        </div>
        <!--
        <div>
          <label for="departamento" class="block text-lg font-medium text-gray-700">Departamento</label>
          <input v-model="formData.departamento" type="text" id="departamento" placeholder="Selecciona un departamento" class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50">
        </div>
        -->
        <div>
          <label for="usuario" class="block text-lg font-medium text-gray-700">Usuario</label>
          <input v-model="formData.usuario" type="text" id="usuario" placeholder="Se generará automáticamente"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
            disabled>
        </div>
        <div>
          <label for="contrasena" class="block text-lg font-medium text-gray-700">Contraseña</label>
          <input v-model="formData.contrasena" type="password" id="contrasena"
            placeholder="Ingresa una contraseña segura"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50">
        </div>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
        <div>
          <label for="usuario-temporal" class="block text-lg font-medium text-gray-700">Usuario temporal</label>
          <select v-model="formData.usuarioTemporal" id="usuario-temporal"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50">
            <option>Selecciona una opción</option>
            <option value="Si">Si</option>
            <option value="No">No</option>
          </select>
        </div>
        <div v-if="formData.usuarioTemporal === 'Si'">
          <label for="fecha-expiracion" class="block text-lg font-medium text-gray-700">Fecha de expiracion</label>
          <input v-model="formData.fechaExpiracion" type="date" id="fecha-expiracion"
            placeholder="Selecciona la fecha de expiración"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50">
        </div>
        <div v-if="formData.usuarioTemporal === 'Si'">
          <label for="responsable" class="block text-lg font-medium text-gray-700">Responsable</label>
          <select v-model="formData.responsable" id="responsable"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50">
            <option>Selecciona un responsable</option>
            <option v-for="usuario in usuarios" :key="usuario.id_usuario" :value="usuario.id_usuario">{{ usuario.nombres
              + ' ' + usuario.apellidos}}</option>
          </select>
        </div>
      </div>
      <div class="flex justify-end space-x-4">
        <button type="button" @click="goBack"
          class="px-8 py-3 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500">Cancelar</button>
        <button type="submit"
          class="px-8 py-3 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500">Guardar</button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { CrUsuarioDto, CrUsuarios_has_rolesDto, LogsDto } from '../utils/types/dtos';
import { RolesService } from '../services/roles.service';
import { JwtService } from '../services/jwt.service';
import { UsuariosService } from '../services/usuarios.service';
import { Roles, Usuarios } from '../utils/types/types';
import { useRouter } from 'vue-router';
import { LogsService } from '../services/logs.service';

const router = useRouter();

function goBack() {
  router.back();
}
const usuarioIniciado = ref<Usuarios>();
// Instancias de servicios
const jwtService = new JwtService();
const rolesService = new RolesService(jwtService);
const usuariosService = new UsuariosService(jwtService);
const logsService = new LogsService(jwtService);

// Variables reactivas
const roles = ref<Roles[]>([]);
const usuarios = ref<Usuarios[]>([]); // Si es necesario obtener usuarios
const formData = ref({
  nombre: '',
  apellidos: '',
  correo: '',
  telefono: '',
  rol: '',         // Aquí se almacenará el id de rol (por ejemplo, "1", "2", etc.)
  usuario: '',
  contrasena: '',
  usuarioTemporal: '',
  fechaExpiracion: '',   // Usamos camelCase de forma consistente
  responsable: ''        // Asegúrate que este campo coincida con lo que necesitas (por ejemplo, id del responsable)
});

// Flag para el estado del input de fecha y responsable
const isFechaExpiracionDisabled = ref(true);

// Al montar el componente, carga los roles
onMounted(async () => {
  try {
    const id_usuario: number = await Number(jwtService.getSub());

    let response = await rolesService.obtenerRoles();

    roles.value = response;

    response = await usuariosService.getUsuarios();

    usuarios.value = response;
    usuarioIniciado.value = await usuariosService.getUsuarioPorID(id_usuario);

    console.log("Roles cargados:", roles.value);
    console.log("Usuarios cargados:", usuarios.value);
  } catch (error) {
    console.error("Error al obtener los roles:", error);
  }
});

// Función para manejar el cambio en el campo 'Usuario temporal'
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function handleUsuarioTemporalChange() {
  if (formData.value.usuarioTemporal === 'No') {
    isFechaExpiracionDisabled.value = true;
    formData.value.fechaExpiracion = '';
    formData.value.responsable = '';
  } else {
    isFechaExpiracionDisabled.value = false;
  }
}

// Función para manejar el registro de usuario temporal (si es necesario)
async function handleUsuarioTemporal(usuario_id: number, rol_id: number) {
  // Construir el DTO para la relación usuario-temporal
  const body: CrUsuarios_has_rolesDto = {
    usuario_id: usuario_id,
    rol_id: rol_id,
    fecha_expiracion: new Date(formData.value.fechaExpiracion),
    responsable_id: parseInt(formData.value.responsable),
  };

  return await usuariosService.crearUsuarioTemporal(body);
}

// Función para manejar el envío del formulario
async function handleSubmit() {
  try {
    // Busca el rol seleccionado en el array de roles según el id almacenado en formData.rol
    const selectedRole = roles.value.find((r) => r.id_rol === Number(formData.value.rol));
    if (!selectedRole) {
      throw new Error("No se encontró el rol seleccionado.");
    }
    const createdAt = Date.now();
    const fecha = new Date(createdAt)

    const username = generateUsername(formData.value.nombre, formData.value.apellidos, fecha); // Asigna el username según tu lógica
    const body: CrUsuarioDto = {
      nombres: formData.value.nombre,
      apellidos: formData.value.apellidos,
      username: username,
      password: formData.value.contrasena,
      email: formData.value.correo,
      telefono: formData.value.telefono,
      rol: [{
        id_rol: Number(formData.value.rol),
        nombre_rol: selectedRole.nombre_rol,
        descripcion: selectedRole.descripcion,
      }]
    };

    console.log("Datos del formulario:", formData.value);
    const usuario: Usuarios = await usuariosService.crearUsuario(body);
    // Si el usuario es temporal, registrar la información adicional
    if (formData.value.usuarioTemporal === 'Si') {
      await handleUsuarioTemporal(usuario.id_usuario, Number(formData.value.rol));
    }
    const log: LogsDto = {
      usuario: usuarioIniciado.value.username + ' ' +
        usuarioIniciado.value.nombres + ' ' +
        usuarioIniciado.value.apellidos,
      accion: 'CREAR USUARIO',
      modulo: 'Usuarios',
      descripcion: `El usuario ${usuarioIniciado.value.nombres + ' ' +
        usuarioIniciado.value.apellidos} con código ${usuarioIniciado.value.username},
        creó el usuario ${formData.value.nombre + ' ' +
        formData.value.apellidos}`
    }
    await logsService.crearLog(log);
  } catch (error) {
    console.error("Error al intentar crear el usuario:", error);
  }
}

function generateUsername(firstName: string, lastName: string, createdAt: Date): string {
  // Extrae la primera letra de cada nombre y la convierte a mayúsculas.
  const initialFirst = firstName.trim()[0].toUpperCase();
  const initialLast = lastName.trim()[0].toUpperCase();

  // Extrae el día, mes y año (últimos dos dígitos) de la fecha.
  const day = String(createdAt.getDate()).padStart(2, '0');
  // getMonth() devuelve un valor entre 0 y 11, por lo que se suma 1.
  const month = String(createdAt.getMonth() + 1).padStart(2, '0');
  const year = String(createdAt.getFullYear()).slice(-2);

  // Concatena las iniciales y la fecha formateada.
  return `${initialFirst}${initialLast}${day}${month}${year}`;
}
</script>


<style scoped>
/* Estilos adicionales si es necesario */
</style>
