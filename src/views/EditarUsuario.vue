<template>
  <div class="w-full h-full bg-white">
    <h1 class="text-4xl font-bold text-green-600 mb-10">Editar usuario</h1>
    <form @submit.prevent="handleSubmit">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
        <div>
          <label for="nombre" class="block text-lg font-medium text-gray-700">Nombre(s)</label>
          <input v-model="formData.nombres" type="text" id="nombre" placeholder="Ingresa un nombre"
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
            <option v-for="rol in roles" :key="rol.id_rol" :value="rol.id_rol">{{ rol.nombre_rol }}</option>
          </select>
        </div>
        <div>
          <label for="usuario" class="block text-lg font-medium text-gray-700">Usuario</label>
          <input v-model="formData.usuario" type="text" id="usuario" placeholder="Usuario asignado"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
            disabled>
        </div>
        <div>
          <label for="contrasena" class="block text-lg font-medium text-gray-700">Nueva contraseña (opcional)</label>
          <input v-model="formData.contrasena" type="password" id="contrasena"
            placeholder="Ingresa una nueva contraseña si deseas cambiarla"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50">
        </div>
      </div>
      <!-- Contenedor rol temporal -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
        <div>
          <label for="rolTemporal" class="block text-lg font-medium text-gray-700">Rol temporal</label>
          <select v-model="formData.usuarioTemporal" id="rolTemporal" @change="handleUsuarioTemporalChange"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50">
            <option>Selecciona una opción</option>
            <option value="Sí">Sí</option>
            <option value="No">No</option>
          </select>
        </div>
        <template v-if="formData.usuarioTemporal === 'Sí'">
          <div>
            <label for="fechaExpiracion" class="block text-lg font-medium text-gray-700">Fecha de expiración</label>
            <input v-model="formData.fechaExpiracion" type="date" id="fechaExpiracion"
              class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50">
          </div>
          <div>
            <label for="responsable" class="block text-lg font-medium text-gray-700">Responsable</label>
            <select v-model="formData.responsable" id="responsable"
              class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50">
              <option>Selecciona un responsable</option>
              <option v-for="usuario in usuarios" :key="usuario.id_usuario" :value="usuario.id_usuario">
                {{ usuario.nombres + ' ' + usuario.apellidos }}
              </option>
            </select>
          </div>
          <div>
            <label for="rolTemporalAsignado" class="block text-lg font-medium text-gray-700">Rol asignado
              temporal</label>
            <select v-model="formData.rolTemporalAsignado" id="rolTemporalAsignado"
              class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50">
              <option>Selecciona un rol</option>
              <option v-for="rol in roles" :key="rol.id_rol" :value="rol.id_rol">{{ rol.nombre_rol }}</option>
            </select>
          </div>
        </template>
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
import { ref, onMounted, reactive } from 'vue';
import { CrUsuarios_has_rolesDto, UpUsuarioDto, } from 'utils/types/dtos';
import { RolesService } from '../services/roles.service';
import { JwtService } from '../services/jwt.service';
import { UsuariosService } from '../services/usuarios.service';
import { Roles, Usuarios_has_roles, Usuarios } from 'utils/types/types';
import { useRoute, useRouter } from 'vue-router';

const router = useRouter();
const route = useRoute();

function goBack() {
  router.back();
}

const jwtService = new JwtService();
const rolesService = new RolesService(jwtService);
const usuariosService = new UsuariosService(jwtService);

const roles = ref<Roles[]>([]);
const usuarios = ref<Usuarios[]>([]);
const user = ref<Usuarios_has_roles>();
const userRoles = ref<Usuarios_has_roles[]>();
const isFechaExpiracionDisabled = ref(true);


const formData = reactive({
  id_usuario: 0,
  nombres: '',
  apellidos: '',
  correo: '',
  telefono: '',
  rol: '',
  usuario: '',
  contrasena: '',
  usuarioTemporal: 'No',
  fechaExpiracion: '',
  responsable: '',
  rolTemporalAsignado: ''
});



onMounted(async () => {
  try {
    let response = await rolesService.obtenerRoles();
    roles.value = response;
    response = await usuariosService.getUsuarios();
    usuarios.value = response;

    console.log(route.params.id)
    const id_usuario: string[] | string = route.params.id;
    const idNum = Number(id_usuario);
    // Aquí podrías cargar datos del usuario actual si se pasa como prop o parámetro
    const [first] = await usuariosService.getUsuarioConRolesSeparados(idNum)
    userRoles.value = await usuariosService.getUsuarioConRolesSeparados(idNum)
    user.value = first;
    console.log(user.value);
    console.log(userRoles.value);


    const definitive = getDefinitiveRole(userRoles.value);
    const temporary = getTemporaryRole(userRoles.value);

    if (!definitive && !temporary) {
      // no hay roles: posible error
      return;
    }

    // valores comunes
    Object.assign(formData, {
      id_usuario: userRoles.value[0].usuario_id.id_usuario,
      nombres: userRoles.value[0].usuario_id.nombres,
      apellidos: userRoles.value[0].usuario_id.apellidos,
      correo: userRoles.value[0].usuario_id.email,
      telefono: userRoles.value[0].usuario_id.telefono || '',
      usuario: userRoles.value[0].usuario_id.username,
      contrasena: '',
    });

    // rol definitivo
    if (definitive) {
      formData.rol = String(definitive.rol_id.id_rol);
    }

    // dentro de onMounted, donde ya tienes `temporary`
    if (temporary) {
      formData.usuarioTemporal = 'Sí';

      // 1) Asegurarte de obtener un Date
      const exp = typeof temporary.fecha_expiracion === 'string'
        ? new Date(temporary.fecha_expiracion)
        : temporary.fecha_expiracion;

      // 2) Ahora sí puedes llamar a toISOString()
      formData.fechaExpiracion = exp.toISOString().substr(0, 10);

      formData.responsable = String(temporary.responsable_id!.id_usuario);
      formData.rolTemporalAsignado = String(temporary.rol_id.id_rol);
    }


  } catch (error) {
    console.error("Error al obtener los datos:", error);
  }
});

function getTemporaryRole(roles: Usuarios_has_roles[]) {
  return roles.find(r => r.fecha_expiracion != null);
}
function getDefinitiveRole(roles: Usuarios_has_roles[]) {
  return roles.find(r => r.fecha_expiracion == null);
}


function handleUsuarioTemporalChange() {
  if (formData.usuarioTemporal === 'No') {
    isFechaExpiracionDisabled.value = true;
    formData.fechaExpiracion = '';
    formData.responsable = '';
    formData.rolTemporalAsignado = '';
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
    fecha_expiracion: new Date(formData.fechaExpiracion),
    responsable_id: parseInt(formData.responsable),
  };

  return await usuariosService.crearUsuarioTemporal(body);
}
/**
 * Debido a la complejidad de esta función, intentare explicar paso a paso
 *
 * 1.- *** Obtencion de roles (definido y temporal) ***
 *      ** selectedRol es el rol seleccionado como rol definido al usuario (no temporal)
 *      ** selectedTemporaryrol es el rol temporal designado al usuario
 * Si no hay ningún rol seleccionado, arroja un error de fallo
 *
 * El usuario, dado un momento pueden suceder los siguientes 3 casos
 *
 *   1.- El usuario tiene un rol definido, se cambia a otro rol definido
 *   2.- Se trata de un usuario unicamente temporal, se actualiza algún dato y/o el rol
 *       temporal
 *   3.- El usuario tiene (o va a tener) un rol definido y uno temporal
 *
 * En esta función (en conjunto con el back), se plantea que cubran estos tres casos.
 *
 *  2.- *** Manejo  de casos ***
 *
 *  * Si el select de usuarioTemporal se mantiene en 'No', entonces, quiere decir que
 *  solo maneja un rol definitivo, se concentra en solo actualizar los datos base del usuario
 *  y en dado caso, cambio de rol definitivo.
 *
 * Si el select de usuarioTemporal tiene de valor Sí. Esto se parte en dos casos:
 *
 *  *  Hay un rol definitivo y un rol temporal: Cuando se agrega un rol temporal a un usuario
 *     que ya tenía un rol definitivo, entonces, en primer lugar, ajusta la petición con ambos roles
 *     actualiza/inserta datos en usuarios_has_roles de ambos roles.
 *     Posteriormente, se llama la función crearUsuarioTemporal, donde debe ingresar los
 *     datos faltantes de responsable y fecha_expiracion en la fila correspondiente.
 *
 *     NOTA: la función se llama crear, pero también está preparada para actualizar datos, en
 *     caso de que la fila exista.
 *
 *  *  Hay solo un rol temporal: Es decir, se trata de un usuario con solo un rol temporal
 *     , por lo tanto, actualiza los datos base y asigna el rol como si fuera definitivo, este
 *     se asigna como temporal llamando a la función crearUsuarioTemporal.
 *
 */
async function handleSubmit() {
  try {
    const selectedRole = roles.value.find((r) => r.id_rol === Number(formData.rol));
    const selectedTemporaryRol = roles.value.find((r) => r.id_rol === Number(formData.rolTemporalAsignado));
    if (!selectedRole && !selectedTemporaryRol) throw new Error("No se encontró el rol seleccionado.");

    if (formData.usuarioTemporal === 'No') {//Solo actualiza el rol definitvo
      const body: UpUsuarioDto = {
        nombres: formData.nombres,
        apellidos: formData.apellidos,
        email: formData.correo,
        telefono: formData.telefono,
        password: formData.contrasena !== '' ? formData.contrasena : undefined,
        rol: [{
          id_rol: Number(selectedRole.id_rol),
          nombre_rol: selectedRole.nombre_rol,
          descripcion: selectedRole.descripcion,
        }]
      };
      await usuariosService.actualizarUsuario(formData.id_usuario, body);
    } else { //Hay un rol temporal
      if (selectedRole && selectedTemporaryRol) { //Existe un rol definitivo y uno temporal
        const body: UpUsuarioDto = {
          nombres: formData.nombres,
          apellidos: formData.apellidos,
          email: formData.correo,
          telefono: formData.telefono,
          password: formData.contrasena !== '' ? formData.contrasena : undefined,
          rol: [{
            id_rol: Number(selectedRole.id_rol),
            nombre_rol: selectedRole.nombre_rol,
            descripcion: selectedRole.descripcion,
          }, {
            id_rol: Number(selectedTemporaryRol.id_rol),
            nombre_rol: selectedTemporaryRol.nombre_rol,
            descripcion: selectedTemporaryRol.descripcion,
          }]
        };
        console.log(body);
        await usuariosService.actualizarUsuario(formData.id_usuario, body);
        await handleUsuarioTemporal(formData.id_usuario, selectedTemporaryRol.id_rol)

      } else if (selectedTemporaryRol) { //Solo hay un rol temporal
        const body: UpUsuarioDto = {
          nombres: formData.nombres,
          apellidos: formData.apellidos,
          email: formData.correo,
          telefono: formData.telefono,
          password: formData.contrasena !== '' ? formData.contrasena : undefined,
          rol: [
            {
              id_rol: Number(selectedTemporaryRol.id_rol),
              nombre_rol: selectedTemporaryRol.nombre_rol,
              descripcion: selectedTemporaryRol.descripcion,
            }]
        };
        await usuariosService.actualizarUsuario(formData.id_usuario, body);
        await handleUsuarioTemporal(formData.id_usuario, selectedTemporaryRol.id_rol)
      }

    }



  } catch (error) {
    console.error("Error al intentar actualizar el usuario:", error);
  }


}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&display=swap');

body {
  font-family: 'Roboto', sans-serif;
}
</style>
