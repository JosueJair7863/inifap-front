<template>
  <div class="w-full h-full bg-white p-8">
    <h1 class="text-4xl font-bold text-green-600 mb-10">Editar Criopreservación</h1>
    <form @submit.prevent="handleSubmit">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
          <div>
            <label for="planta_id" class="block text-lg font-medium text-gray-700">Planta ID</label>
            <select v-model.number="form.planta_id" id="planta_id"
              class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
              disabled>
              <option>Selecciona una planta</option>
              <option v-for="dato in datos_pasaporte" :key="dato.id_dato" :value="dato.id_dato">{{
                dato.numero_trazabilidad }} {{ dato.nombre_comun }}</option>
            </select>
          </div>
          <div>
            <label for="tecnica" class="block text-lg font-medium text-gray-700">Técnica</label>
            <input type="text" id="tecnica" v-model="form.tecnica"
              class="mt-2 block w-full rounded-md  border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
              required />
          </div>
          <div>
            <label for="tamaño_explante" class="block text-lg font-medium text-gray-700">Tamaño explante</label>
            <input type="text" id="tamaño_explante" v-model="form.tamano_explante"
              class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
              required />
          </div>
          <div>
            <label for="medio_precultivo" class="block text-lg font-medium text-gray-700">Medio precultivo</label>
            <input type="text" id="medio_precultivo" v-model="form.medio_precultivo"
              class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
              required />
          </div>
          <div>
            <label for="tiempo_precultivo" class="block text-lg font-medium text-gray-700">Tiempo precultivo</label>
            <input type="text" id="tiempo_precultivo" v-model="form.tiempo_precultivo"
              class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
              required />
          </div>
          <div>
            <label for="concentracion_ls" class="block text-lg font-medium text-gray-700">Concentracion LS</label>
            <input type="text" id="concentracion_ls" v-model="form.concentracion_ls"
              class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
              required />
          </div>
          <div>
            <label for="tiempo_ls" class="block text-lg font-medium text-gray-700">Tiempo LS</label>
            <input type="text" id="tiempo_ls" v-model="form.concentracion_ls"
              class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
              required />
          </div>
          <div>
            <label for="concentracion_suc_precultivo" class="block text-lg font-medium text-gray-700">Concentración suc
              precultivo</label>
            <input type="text" id="concentracion_suc_precultivo" v-model="form.concentracion_suc_precultivo"
              class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
              required />
          </div>
          <div>
            <label for="concentracion_alginato" class="block text-lg font-medium text-gray-700">Concentración
              alginato</label>
            <input type="text" id="concentracion_alginato" v-model="form.concentracion_alginato"
              class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
              required />
          </div>
          <div>
            <label for="concentracion_cloruro" class="block text-lg font-medium text-gray-700">Concentración
              cloruro</label>
            <input type="text" id="concentracion_cloruro" v-model="form.concentracion_cloruro"
              class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
              required />
          </div>
          <div>
            <label for="tiempo_polimerizacion" class="block text-lg font-medium text-gray-700">Tiempo de
              polimerización</label>
            <input type="text" id="tiempo_polimerizacion" v-model="form.tiempo_polimerizacion"
              class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
              required />
          </div>
          <div>
            <label for="concentracion_sol_recalentamiento" class="block text-lg font-medium text-gray-700">Concentración
              sol recalentamiento</label>
            <input type="text" id="concentracion_sol_recalentamiento" v-model="form.concentracion_sol_recalentamiento"
              class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
              required />
          </div>
          <div>
            <label for="tiempo_sol_recalentamiento" class="block text-lg font-medium text-gray-700">Tiempo sol
              recalentamiento</label>
            <input type="text" id="tiempo_sol_recalentamiento" v-model="form.tiempo_sol_recalentamiento"
              class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
              required />
          </div>
          <div>
            <label for="medio_recuperacion" class="block text-lg font-medium text-gray-700">Medio de
              recuperación</label>
            <input type="text" id="medio_recuperacion" v-model="form.medio_recuperacion"
              class="mt-2 block w-full rounded-md border-gray-200 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
              required />
          </div>
          <div>
            <label for="rcv_recuperacion" class="block text-lg font-medium text-gray-700">RCV Recuperación</label>
            <input type="text" id="rcv_recuperacion" v-model="form.rcv_recuperacion"
              class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
              required />
          </div>
          <div>
            <label for="tipo_vitrificacion" class="block text-lg font-medium text-gray-700">Tipo de
              vitrificación</label>
            <input type="text" id="tipo_vitrificacion" v-model="form.tipo_vitrificacion"
              class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
              required />
          </div>
          <div>
            <label for="fecha_establecimiento" class="block text-lg font-medium text-gray-700">Fecha de
              establecimiento</label>
            <input type="date" id="fecha_establecimiento" v-model="form.fecha_establecimiento"
              class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
              required />
          </div>
          <div>
            <label for="fecha_ultima_recuperacion" class="block text-lg font-medium text-gray-700">Fecha de última
              recuperación</label>
            <input type="date" id="fecha_ultima_recuperacion" v-model="form.fecha_ultima_recuperacion"
              class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
              required />
          </div>
          <div>
            <label for="fecha_ultima_recuperacion" class="block text-lg font-medium text-gray-700">Fecha de siguiente
              recuperación</label>
            <input type="date" id="fecha_sig_recuperacion" v-model="form.fecha_sig_recuperacion"
              class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
              required />
          </div>
          <div>
            <div>
              <label for="responsable_id" class="block text-lg font-medium text-gray-700">Responsable</label>
              <select v-model.number="form.responsable_id" id="responsable_id"
                class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
                required>
                <option>Selecciona un usuario responsable</option>
                <option v-for="usuario in usuarios" :key="usuario.usuario_id.id_usuario"
                  :value="usuario.usuario_id.id_usuario">{{
                    usuario.usuario_id.username + ' ' + usuario.usuario_id.nombres + ' ' + usuario.usuario_id.apellidos }}
                </option>
              </select>
            </div>
            <label for="EstadoCrio" class="block text-lg font-medium text-gray-700">Estado</label>
            <select v-model="form.estado" id="EstadoCrMin"
              class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
              required>
              <option>Selecciona un estado</option>
              <option v-for="v in Object.values(EstadoCrio)" :key="v" :value="v">
                {{ v }}
              </option>
            </select>
          </div>
          <div>
            <label for="celda" class="block text-lg font-medium text-gray-700">Celda</label>
            <input type="text" id="celda" v-model="form.celda"
              class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
              required />
          </div>
        </div>
        <div>
          <label class="block text-lg font-medium text-gray-700">Observaciones</label>
          <textarea v-model="form.observaciones"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
            rows="2"></textarea>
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
import { DatosPasaporteService } from '../services/datos_pasaporte.service';
import { CriopreservacionService } from '../services/criopreservacion.service';
import { JwtService } from '../services/jwt.service'
import { LogsService } from '../services/logs.service';
import { UsuariosService } from '../services/usuarios.service';
import { CriopreservacionDTO, LogsDto } from '../utils/types/dtos';
import { EstadoCrio, Roles_validos } from '../utils/types/enums';
import { Criopreservacion, Datos_pasaporte, Usuario_has_roles, Usuarios } from '../utils/types/types';
import { onMounted, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const jwtService = new JwtService();
const logsService = new LogsService(jwtService);
const usuariosService = new UsuariosService(jwtService);
const datosPasaporteService = new DatosPasaporteService(jwtService);
const crioService = new CriopreservacionService(jwtService);



const router = useRouter()
const route = useRoute()

const datos_pasaporte = ref<Datos_pasaporte[]>([]);
const usuarios = ref<Usuario_has_roles[]>([]);
const usuarioIniciado = ref<Usuarios>();

const criopreservacion = ref<Criopreservacion>();

let id_criop: number = 0;

function goBack() {
  router.back()
}

const form = reactive<CriopreservacionDTO>({
  planta_id: 0,
  tecnica: '',
  tamano_explante: '',
  medio_precultivo: '',
  concentracion_ls: '',
  celda: '',
  tiempo_precultivo: '',
  concentracion_suc_precultivo: '',
  concentracion_alginato: '',
  concentracion_cloruro: '',
  tiempo_polimerizacion: '',
  tiempo_ls: '',
  concentracion_sol_recalentamiento: '',
  tiempo_sol_recalentamiento: '',
  medio_recuperacion: '',
  rcv_recuperacion: '',
  tipo_vitrificacion: '',
  tiempo_vitrificacion: '',
  fecha_ultima_recuperacion: undefined,
  fecha_sig_recuperacion: undefined,
  estado: EstadoCrio.no_especificado,
  responsable_id: 0,
  observaciones: '',
  fecha_establecimiento: undefined
})

onMounted(async () => {
  const id_usuario: number = Number(jwtService.getSub());

  usuarioIniciado.value = await usuariosService.getUsuarioPorID(id_usuario);
  usuarios.value = await usuariosService.getUsuariosConRoles();
  usuarios.value = filtrarUsuariosNoConsultantes(usuarios.value);
  datos_pasaporte.value = await datosPasaporteService.getDatosPasaporte();
  const rawId = route.params.id_criop;
  const idStr = Array.isArray(rawId) ? rawId.join('') : rawId;
  id_criop = parseInt(idStr, 10);

  criopreservacion.value = await crioService.getOneCriopreservacion(id_criop);

  Object.assign(form, {
      planta_id: criopreservacion.value.planta_id.id_dato,
      tecnica: criopreservacion.value.tecnica,
      tamano_explante: criopreservacion.value.tamano_explante,
      medio_precultivo: criopreservacion.value.medio_precultivo,
      concentracion_ls: criopreservacion.value.concentracion_ls,
      celda: criopreservacion.value.celda,
      tiempo_precultivo: criopreservacion.value.tiempo_precultivo,
      concentracion_suc_precultivo: criopreservacion.value.concentracion_suc_precultivo,
      concentracion_alginato: criopreservacion.value.concentracion_alginato,
      concentracion_cloruro: criopreservacion.value.concentracion_cloruro,
      tiempo_polimerizacion: criopreservacion.value.tiempo_polimerizacion,
      tiempo_ls: criopreservacion.value.tiempo_ls,
      concentracion_sol_recalentamiento: criopreservacion.value.concentracion_sol_recalentamiento,
      tiempo_sol_recalentamiento: criopreservacion.value.tiempo_sol_recalentamiento,
      medio_recuperacion: criopreservacion.value.medio_recuperacion,
      rcv_recuperacion: criopreservacion.value.rcv_recuperacion,
      tipo_vitrificacion: criopreservacion.value.tipo_vitrificacion,
      tiempo_vitrificacion: criopreservacion.value.tiempo_vitrificacion,
      fecha_ultima_recuperacion: criopreservacion.value.fecha_ultima_recuperacion,
      fecha_sig_recuperacion: criopreservacion.value.fecha_sig_recuperacion,
      estado: criopreservacion.value.estado,
      responsable_id: criopreservacion.value.responsable_id.id_usuario,
      observaciones: criopreservacion.value.observaciones
    });
});

function filtrarUsuariosNoConsultantes(usuariosHRol: Usuario_has_roles[]): Usuario_has_roles[] {
  return usuariosHRol.filter(us =>
    // true si **ninguno** de sus roles es "consulta"
    !us.rol_id.some(rol => rol.nombre_rol === Roles_validos.consulta)
    &&
    us.usuario_id.activo === true
  )
}
async function handleSubmit() {

  try {
    const payload: CriopreservacionDTO = {
      planta_id: Number(form.planta_id),
      tecnica: form.tecnica,
      tamano_explante: form.tamano_explante,
      medio_precultivo: form.medio_precultivo,
      concentracion_ls: form.concentracion_ls,
      celda: form.celda,
      tiempo_precultivo: form.tiempo_precultivo,
      concentracion_suc_precultivo: form.concentracion_suc_precultivo,
      concentracion_alginato: form.concentracion_alginato,
      concentracion_cloruro: form.concentracion_cloruro,
      tiempo_polimerizacion: form.tiempo_polimerizacion,
      tiempo_ls: form.tiempo_ls,
      concentracion_sol_recalentamiento: form.concentracion_sol_recalentamiento,
      tiempo_sol_recalentamiento: form.tiempo_sol_recalentamiento,
      medio_recuperacion: form.medio_recuperacion,
      rcv_recuperacion: form.rcv_recuperacion,
      tipo_vitrificacion: form.tipo_vitrificacion,
      tiempo_vitrificacion: form.tiempo_vitrificacion,
      fecha_establecimiento: form.fecha_establecimiento,
      fecha_ultima_recuperacion: form.fecha_ultima_recuperacion,
      fecha_sig_recuperacion: form.fecha_sig_recuperacion,
      estado: EstadoCrio.no_especificado,
      responsable_id: form.responsable_id,
      observaciones: form.observaciones,
    }
    console.log(payload);
    const response = await crioService.upCriopreservacion(criopreservacion.value.id_criop, payload);
    if (response) {
      const log: LogsDto = {
        usuario: usuarioIniciado.value.username + ' ' +
          usuarioIniciado.value.nombres + ' ' +
          usuarioIniciado.value.apellidos,
        accion: 'ACTUALIZAR CRIOPRESERVACIÓN',
        modulo: 'Criopreservación',
        descripcion: `El usuario ${usuarioIniciado.value.nombres + ' ' +
          usuarioIniciado.value.apellidos} con código ${usuarioIniciado.value.username},
        actualizó la planta ${criopreservacion.value.planta_id.nombre_comun + ' ' + criopreservacion.value.planta_id.nombre_cientifico} con número de trazabilidad de ${criopreservacion.value.planta_id.numero_trazabilidad} en protocolo de criopreservación`
      }
      await logsService.crearLog(log);
      console.log('Planta actualizada:', form);
      localStorage.setItem('operacionExitosa', 'true');
      router.push('/criopreservacion');
      //Modal Registro actualiado
    }
  } catch (error) {
    console.error(`Error al intentar actualizar el dato de pasaporte con id ${criopreservacion.value.id_criop}:`, error);
    localStorage.setItem('operacionFallida', 'true');
    router.push('/criopreservacion');
  }
}
</script>
