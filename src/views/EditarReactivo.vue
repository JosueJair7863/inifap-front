<template>
  <div class="w-full h-full bg-white p-8">
    <h1 class="text-4xl font-bold text-green-600 mb-10">Editar reactivo</h1>
    <form @submit.prevent="handleSubmit">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
        <div>
          <label for="nombre" class="block text-lg font-medium text-gray-700">Nombre del reactivo</label>
          <input v-model="formData.nombre_reactivo" type="text" id="nombre" placeholder="Ingresa el nombre"
            class="mt-2 block w-full rounded-md border shadow-sm focus:ring focus:ring-opacity-50" />
          <span v-if="errores.nombre_reactivo" class="text-red-500 text-sm">Este campo es obligatorio.</span>
        </div>

        <div>
          <label for="lote" class="block text-lg font-medium text-gray-700">Lote</label>
          <input v-model="formData.lote" type="text" id="lote" placeholder="Ingresa el lote"
            class="mt-2 block w-full rounded-md border shadow-sm focus:ring focus:ring-opacity-50" />
          <span v-if="errores.lote" class="text-red-500 text-sm">Este campo es obligatorio.</span>
        </div>

        <div>
          <label for="fechaCaducidad" class="block text-lg font-medium text-gray-700">Fecha de Caducidad</label>
          <input v-model="formData.fecha_caducidad" type="date" id="fechaCaducidad"
            class="mt-2 block w-full rounded-md border shadow-sm focus:ring focus:ring-opacity-50" />
          <span v-if="errores.fecha_caducidad" class="text-red-500 text-sm">Este campo es obligatorio.</span>
        </div>
        <div>
          <label for="estado" class="block text-lg font-medium text-gray-700">Estado del reactivo</label>
          <select v-model="formData.estado" id="estado"
            class="mt-2 block w-full rounded-md border shadow-sm focus:ring focus:ring-opacity-50">
            <option :value="EstadoReactivo.disponible">Disponible</option>
            <option :value="EstadoReactivo.por_agotarse">Por agotarse</option>
            <option :value="EstadoReactivo.agotado">Agotado</option>
            <option :value="EstadoReactivo.inactivo">Inactivo</option>
            <option :value="EstadoReactivo.no_especificado">No especificado</option>
          </select>
        </div>
        <div>
          <label for="cantidad" class="block text-lg font-medium text-gray-700">Cantidad</label>
          <input v-model.number="formData.cantidad" type="number" step="0.01" id="cantidad"
            placeholder="Ingresa la cantidad"
            class="mt-2 block w-full rounded-md border border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50">
          <span v-if="errores.cantidad" class="text-red-500 text-sm">Este campo es obligatorio.</span>
        </div>

        <div>
          <label for="unidad" class="block text-lg font-medium text-gray-700">Unidad</label>
          <input v-model="formData.unidad" type="text" id="unidad" placeholder="Ej: ml, gr, kg"
            class="mt-2 block w-full rounded-md border shadow-sm focus:ring focus:ring-opacity-50" />
          <span v-if="errores.unidad" class="text-red-500 text-sm">Este campo es obligatorio.</span>
        </div>

        <div>
          <label for="ubicacion" class="block text-lg font-medium text-gray-700">Ubicacion</label>
          <input v-model="formData.ubicacion" type="text" id="ubicacion" placeholder="Ingresa la ubicacion"
            class="mt-2 block w-full rounded-md border shadow-sm focus:ring focus:ring-opacity-50" />
          <span v-if="errores.ubicacion" class="text-red-500 text-sm">Este campo es obligatorio.</span>
        </div>

        <div>
          <label for="observaciones" class="block text-lg font-medium text-gray-700">Observaciones</label>
          <input v-model="formData.observaciones" type="text" id="observaciones" placeholder="Ingresa las observaciones"
            class="mt-2 block w-full rounded-md border shadow-sm focus:ring focus:ring-opacity-50" />
          <span v-if="errores.observaciones" class="text-red-500 text-sm">Este campo es obligatorio.</span>
        </div>
        <div>
          <label for="investigador_id" class="block text-lg font-medium text-gray-700">Responsable</label>
          <select v-model.number="formData.investigador_id" id="investigador_id"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
            required>
            <option>Selecciona un usuario responsable</option>
            <option v-for="usuario in usuarios" :key="usuario.usuario_id.id_usuario"
              :value="usuario.usuario_id.id_usuario">{{
                usuario.usuario_id.username + ' ' + usuario.usuario_id.nombres + ' ' + usuario.usuario_id.apellidos }}
            </option>
          </select>
          <span v-if="errores.investigador_id" class="text-red-500 text-sm">Este campo es obligatorio.</span>
        </div>
        <div>
          <label for="proyecto" class="block text-lg font-medium text-gray-700">Proyecto Asociado</label>
          <input v-model="formData.proyecto_asociado" type="text" id="proyecto"
            placeholder="Ingresa el proyecto asociado"
            class="mt-2 block w-full rounded-md border shadow-sm focus:ring focus:ring-opacity-50" />
          <span v-if="errores.ubicacion" class="text-red-500 text-sm">Este campo es obligatorio.</span>
        </div>
      </div>
      <!--Botones-->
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
import { JwtService } from '../services/jwt.service';
import { LogsDto, ReactivoDto } from '../utils/types/dtos';
import { EstadoReactivo, Roles_validos } from '../utils/types/enums';
import { Usuario_has_roles, Usuarios } from '../utils/types/types';
import { onMounted, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router';
import { LogsService } from '../services/logs.service';
import { UsuariosService } from '../services/usuarios.service';
import { ReactivosService } from '../services/reactivos.service';

const jwtService = new JwtService();
const logsService = new LogsService(jwtService);
const usuariosService = new UsuariosService(jwtService);
const reactivosService = new ReactivosService(jwtService);

const router = useRouter();
const route = useRoute();
const usuarios = ref<Usuario_has_roles[]>([])
const usuarioIniciado = ref<Usuarios>()

const id_reactivo = ref<number>();

const errores = ref<Partial<Record<keyof ReactivoDto, boolean>>>({})

function goBack() {
  router.back();
}
onMounted(async () => {
  const id_usuario = await Number(jwtService.getSub())
  usuarioIniciado.value = await usuariosService.getUsuarioPorID(id_usuario)
  usuarios.value = await usuariosService.getUsuariosConRoles()

  usuarios.value = filtrarUsuariosNoConsultantes(usuarios.value);

  const rawId = route.params.id_reactivo;
  const idStr = Array.isArray(rawId) ? rawId.join('') : rawId;
  console.log(idStr)
  id_reactivo.value = Number(idStr);

  const reactivo = await reactivosService.getReactivo(id_reactivo.value);
  console.log(reactivo)
  Object.assign(formData, {
    nombre_reactivo: reactivo.nombre_reactivo,
    lote: reactivo.lote,
    fecha_caducidad: formatForDateInput(reactivo.fecha_caducidad),
    estado: reactivo.estado,
    cantidad: reactivo.cantidad,
    unidad: reactivo.unidad,
    ubicacion: reactivo.ubicacion,
    investigador_id: reactivo.investigador_id.id_usuario,
    proyecto_asociado: reactivo.proyecto_asociado
  })
})
const formData = reactive<ReactivoDto>({
  nombre_reactivo: '',
  lote: '',
  fecha_caducidad: undefined,
  estado: EstadoReactivo.disponible,
  cantidad: 0,
  unidad: '',
  ubicacion: '',
  investigador_id: 0,
  proyecto_asociado: ''
});

function filtrarUsuariosNoConsultantes(usuariosHRol: Usuario_has_roles[]): Usuario_has_roles[] {
  return usuariosHRol.filter(us =>
    // true si **ninguno** de sus roles es "consulta"
    !us.rol_id.some(rol => rol.nombre_rol === Roles_validos.consulta)
    &&
    us.usuario_id.activo === true
  )
}

/**
 * Esta función sirve para convertir los registros de fechas
 * en un formato compatible con los inputs de los formularios a editar.
 * @param d fecha la cual se debe cambiar el formato
 */
function formatForDateInput(d: string | Date): string {
  const date = new Date(d);
  return date.toISOString().split('T')[0];
}

async function handleSubmit() {
  console.log('Reactivo editado:', formData)
  errores.value = {
    nombre_reactivo: !formData.nombre_reactivo.trim(),
    lote: !formData.lote.trim(),
    fecha_caducidad: !formData.fecha_caducidad,
    estado: !formData.estado,
    cantidad: !formData.cantidad,
    unidad: !formData.unidad.trim(),
    ubicacion: !formData.ubicacion.trim(),
    observaciones: !formData.observaciones?.trim(),
    investigador_id: formData.investigador_id <= 0,
    proyecto_asociado: !formData.proyecto_asociado.trim()
  };
  const hayErrores = Object.values(errores.value).some(Boolean);
  if (hayErrores) return;
  try {
    const dto: ReactivoDto = {
      nombre_reactivo: formData.nombre_reactivo,
      lote: formData.lote,
      fecha_caducidad: new Date(formData.fecha_caducidad),
      estado: formData.estado,
      cantidad: Number(formData.cantidad),
      unidad: formData.unidad,
      ubicacion: formData.ubicacion,
      investigador_id: Number(formData.investigador_id),
      proyecto_asociado: formData.proyecto_asociado,
      observaciones: formData.observaciones
    };

    const response = await reactivosService.upReactivo(id_reactivo.value, dto);
    if (response) {
      const log: LogsDto = {
        usuario: usuarioIniciado.value.username + ' ' +
          usuarioIniciado.value.nombres + ' ' +
          usuarioIniciado.value.apellidos,
        accion: 'ACTUALIZAR REACTIVO',
        modulo: 'reactivos',
        descripcion: `El usuario ${usuarioIniciado.value.nombres + ' ' +
          usuarioIniciado.value.apellidos} con código ${usuarioIniciado.value.username},
        actualizó el reactivo ${formData.nombre_reactivo}`
      }
      await logsService.crearLog(log);
      console.log('Reactivo actualizado:', formData);
      localStorage.setItem('operacionExitosa', 'true');
      router.push('/reactivos');
    }
  } catch (error) {
    console.error(error)
    localStorage.setItem('operacionFallida', 'true');
    router.push('/reactivos');
  }
}
</script>
