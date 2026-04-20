<template>
  <div class="container mt-5">
    <h1 class="text-4xl font-bold text-green-600 mb-10">Agregar Criopreservación</h1>
    <form @submit.prevent="handleSubmit">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
        <div>
          <label for="planta_id" class="block text-lg font-medium text-gray-700">Planta ID</label>
          <select v-model.number="form.planta_id" id="planta_id"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
            >
            <option disabled>Selecciona una planta</option>
            <option v-for="dato in datos_pasaporte" :key="dato.id_dato" :value="dato.id_dato">{{
              dato.numero_trazabilidad }} {{ dato.nombre_comun }}</option>
          </select>
          <span v-if="errores.planta_id" class="text-red-500 text-sm">Este campo es obligatorio.</span>
        </div>
        <div>
          <label for="tecnica" class="block text-lg font-medium text-gray-700">Técnica</label>
          <input type="text" id="tecnica" v-model="form.tecnica"
            class="mt-2 block w-full rounded-md  border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
             />
          <span v-if="errores.tecnica" class="text-red-500 text-sm">Este campo es obligatorio.</span>
        </div>
        <div>
          <label for="tecnica" class="block text-lg font-medium text-gray-700">Tiempo de vitrificación</label>
          <input type="text" id="tiempo_vitrificacion" v-model="form.tiempo_vitrificacion"
            class="mt-2 block w-full rounded-md  border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
             />
          <span v-if="errores.tiempo_vitrificacion" class="text-red-500 text-sm">Este campo es obligatorio.</span>
        </div>
        <div>
          <label for="tamaño_explante" class="block text-lg font-medium text-gray-700">Tamaño explante</label>
          <input type="text" id="tamaño_explante" v-model="form.tamano_explante"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
             />
          <span v-if="errores.tamano_explante" class="text-red-500 text-sm">Este campo es obligatorio.</span>
        </div>
        <div>
          <label for="medio_precultivo" class="block text-lg font-medium text-gray-700">Medio precultivo</label>
          <input type="text" id="medio_precultivo" v-model="form.medio_precultivo"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
             />
          <span v-if="errores.medio_precultivo" class="text-red-500 text-sm">Este campo es obligatorio.</span>
        </div>
        <div>
          <label for="tiempo_precultivo" class="block text-lg font-medium text-gray-700">Tiempo precultivo</label>
          <input type="text" id="tiempo_precultivo" v-model="form.tiempo_precultivo"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
             />
          <span v-if="errores.tiempo_precultivo" class="text-red-500 text-sm">Este campo es obligatorio.</span>
        </div>
        <div>
          <label for="concentracion_ls" class="block text-lg font-medium text-gray-700">Concentracion LS</label>
          <input type="text" id="concentracion_ls" v-model="form.concentracion_ls"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
             />
          <span v-if="errores.concentracion_ls" class="text-red-500 text-sm">Este campo es obligatorio.</span>
        </div>
        <div>
          <label for="tiempo_ls" class="block text-lg font-medium text-gray-700">Tiempo LS</label>
          <input type="text" id="tiempo_ls" v-model="form.tiempo_ls"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
             />
          <span v-if="errores.tiempo_ls" class="text-red-500 text-sm">Este campo es obligatorio.</span>
        </div>
        <div>
          <label for="concentracion_suc_precultivo" class="block text-lg font-medium text-gray-700">Concentración suc
            precultivo</label>
          <input type="text" id="concentracion_suc_precultivo" v-model="form.concentracion_suc_precultivo"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
             />
          <span v-if="errores.concentracion_suc_precultivo" class="text-red-500 text-sm">Este campo es obligatorio.</span>
        </div>
        <div>
          <label for="concentracion_alginato" class="block text-lg font-medium text-gray-700">Concentración
            alginato</label>
          <input type="text" id="concentracion_alginato" v-model="form.concentracion_alginato"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
             />
          <span v-if="errores.concentracion_alginato" class="text-red-500 text-sm">Este campo es obligatorio.</span>
        </div>
        <div>
          <label for="concentracion_cloruro" class="block text-lg font-medium text-gray-700">Concentración
            cloruro</label>
          <input type="text" id="concentracion_cloruro" v-model="form.concentracion_cloruro"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
             />
          <span v-if="errores.concentracion_cloruro" class="text-red-500 text-sm">Este campo es obligatorio.</span>
        </div>
        <div>
          <label for="tiempo_polimerizacion" class="block text-lg font-medium text-gray-700">Tiempo de
            polimerización</label>
          <input type="text" id="tiempo_polimerizacion" v-model="form.tiempo_polimerizacion"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
             />
          <span v-if="errores.tiempo_polimerizacion" class="text-red-500 text-sm">Este campo es obligatorio.</span>
        </div>
        <div>
          <label for="concentracion_sol_recalentamiento" class="block text-lg font-medium text-gray-700">Concentración
            sol recalentamiento</label>
          <input type="text" id="concentracion_sol_recalentamiento" v-model="form.concentracion_sol_recalentamiento"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
             />
          <span v-if="errores.concentracion_sol_recalentamiento" class="text-red-500 text-sm">Este campo es obligatorio.</span>
        </div>
        <div>
          <label for="tiempo_sol_recalentamiento" class="block text-lg font-medium text-gray-700">Tiempo sol
            recalentamiento</label>
          <input type="text" id="tiempo_sol_recalentamiento" v-model="form.tiempo_sol_recalentamiento"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
             />
          <span v-if="errores.tiempo_sol_recalentamiento" class="text-red-500 text-sm">Este campo es obligatorio.</span>
        </div>
        <div>
          <label for="medio_recuperacion" class="block text-lg font-medium text-gray-700">Medio de recuperación</label>
          <input type="text" id="medio_recuperacion" v-model="form.medio_recuperacion"
            class="mt-2 block w-full rounded-md border-gray-200 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
             />
          <span v-if="errores.medio_recuperacion" class="text-red-500 text-sm">Este campo es obligatorio.</span>
        </div>
        <div>
          <label for="rcv_recuperacion" class="block text-lg font-medium text-gray-700">RCV Recuperación</label>
          <input type="text" id="rcv_recuperacion" v-model="form.rcv_recuperacion"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
             />
          <span v-if="errores.rcv_recuperacion" class="text-red-500 text-sm">Este campo es obligatorio.</span>
        </div>
        <div>
          <label for="tipo_vitrificacion" class="block text-lg font-medium text-gray-700">Tipo de vitrificación</label>
          <input type="text" id="tipo_vitrificacion" v-model="form.tipo_vitrificacion"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
             />
          <span v-if="errores.tipo_vitrificacion" class="text-red-500 text-sm">Este campo es obligatorio.</span>
        </div>
        <div>
          <label for="fecha_establecimiento" class="block text-lg font-medium text-gray-700">Fecha de establecimiento</label>
          <input type="date" id="fecha_establecimiento" v-model="form.fecha_establecimiento"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
             />
          <span v-if="errores.fecha_establecimiento" class="text-red-500 text-sm">Este campo es obligatorio.</span>
        </div>
        <div>
          <label for="fecha_ultima_recuperacion" class="block text-lg font-medium text-gray-700">Fecha de última
            recuperación</label>
          <input type="date" id="fecha_ultima_recuperacion" v-model="form.fecha_ultima_recuperacion"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
             />
          <span v-if="errores.fecha_ultima_recuperacion" class="text-red-500 text-sm">Este campo es obligatorio.</span>
        </div>
        <div>
          <label for="fecha_ultima_recuperacion" class="block text-lg font-medium text-gray-700">Fecha de siguiente
            recuperación</label>
          <input type="date" id="fecha_sig_recuperacion" v-model="form.fecha_sig_recuperacion"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
             />
          <span v-if="errores.fecha_sig_recuperacion" class="text-red-500 text-sm">Este campo es obligatorio.</span>
        </div>
        <div>
          <div>
            <label for="responsable_id" class="block text-lg font-medium text-gray-700">Responsable</label>
            <select v-model.number="form.responsable_id" id="responsable_id"
              class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
              >
              <option>Selecciona un usuario responsable</option>
              <option v-for="usuario in usuarios" :key="usuario.usuario_id.id_usuario"
                :value="usuario.usuario_id.id_usuario">{{
                  usuario.usuario_id.username + ' ' + usuario.usuario_id.nombres + ' ' + usuario.usuario_id.apellidos }}
              </option>
            </select>
            <span v-if="errores.responsable_id" class="text-red-500 text-sm">Este campo es obligatorio.</span>
          </div>
          <label for="EstadoCrio" class="block text-lg font-medium text-gray-700">Estado</label>
          <select v-model="form.estado" id="EstadoCrMin"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
            >
            <option disabled>Selecciona un estado</option>
            <option v-for="(label, key) in EstadoCrio" :key="key" :value="label">
              {{ label }}
            </option>
          </select>
        </div>
        <div>
          <label for="celda" class="block text-lg font-medium text-gray-700">Celda</label>
          <input type="text" id="celda" v-model="form.celda"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
             />
          <span v-if="errores.celda" class="text-red-500 text-sm">Este campo es obligatorio.</span>
        </div>
        <div>
        <label class="block text-lg font-medium text-gray-700">Observaciones</label>
        <textarea v-model="form.observaciones"
          class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
          rows="2"></textarea>
        <span v-if="errores.observaciones" class="text-red-500 text-sm">Este campo es obligatorio.</span>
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
import { JwtService } from '../services/jwt.service';
import { CriopreservacionDTO, LogsDto } from '../utils/types/dtos';
import { EstadoCrio, Roles_validos } from '../utils/types/enums';
import { Criopreservacion, Datos_pasaporte, Usuario_has_roles, Usuarios, } from '../utils/types/types';
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router';
import { DatosPasaporteService } from '../services/datos_pasaporte.service';
import { UsuariosService } from '../services/usuarios.service';
import { CriopreservacionService } from '../services/criopreservacion.service';
import { LogsService } from '../services/logs.service';

const jwtService = new JwtService();
const datosPasaporteService = new DatosPasaporteService(jwtService);
const usuariosService = new UsuariosService(jwtService);
const crioService = new CriopreservacionService(jwtService);
const logsService = new LogsService(jwtService);
const errores = ref<Record<string, boolean>>({});

const router = useRouter();

function goBack() {
  router.back();
}
const datos_pasaporte = ref<Datos_pasaporte[]>([]);
const usuarios = ref<Usuario_has_roles[]>([]);
const conservaciones = ref<Criopreservacion[]>([]);
const usuarioIniciado = ref<Usuarios>();
const form = ref<CriopreservacionDTO>({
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

function filtrarUsuariosNoConsultantes(usuariosHRol: Usuario_has_roles[]): Usuario_has_roles[] {
  return usuariosHRol.filter(us =>
    // true si **ninguno** de sus roles es "consulta"
    !us.rol_id.some(rol => rol.nombre_rol === Roles_validos.consulta)
    &&
    us.usuario_id.activo === true
  )
}

function filtrarPlantasSinProtocoloCrio(
  plantas: Datos_pasaporte[],
  conservaciones: Criopreservacion[]
): Datos_pasaporte[] {
  // 1) Obtenemos un Set con todos los id_dato de plantas ya en protocolo
  const plantasConCrio = new Set<number>(
    conservaciones.map(c => c.planta_id.id_dato)
  );
  console.log(plantasConCrio)
  // 2) Devolvemos sólo las plantas cuyo id_dato NO esté en ese Set
  return plantas.filter(p => !plantasConCrio.has(p.id_dato));
}

onMounted(async () => {
  const id_usuario = await Number(jwtService.getSub());
  conservaciones.value = await crioService.getCriopreservacion();
  usuarios.value = await usuariosService.getUsuariosConRoles();
  console.log(usuarios.value);
  usuarios.value = filtrarUsuariosNoConsultantes(usuarios.value);

  usuarioIniciado.value = await usuariosService.getUsuarioPorID(id_usuario);

  datos_pasaporte.value = await datosPasaporteService.getDatosPasaporte();
  if (conservaciones.value.length !== 0) {
    datos_pasaporte.value = filtrarPlantasSinProtocoloCrio(datos_pasaporte.value, conservaciones.value);
  }
})

async function handleSubmit() {
  errores.value = {
    planta_id: !form.value.planta_id,
    tecnica: !form.value.tecnica.trim(),
    tamano_explante: !form.value.tamano_explante.trim(),
    medio_precultivo: !form.value.medio_precultivo.trim(),
    concentracion_ls: !form.value.concentracion_ls.trim(),
    celda: !form.value.celda.trim(),
    tiempo_precultivo: !form.value.tiempo_precultivo.trim(),
    concentracion_suc_precultivo: !form.value.concentracion_suc_precultivo.trim(),
    concentracion_alginato: !form.value.concentracion_alginato.trim(),
    concentracion_cloruro: !form.value.concentracion_cloruro.trim(),
    tiempo_polimerizacion: !form.value.tiempo_polimerizacion.trim(),
    tiempo_ls: !form.value.tiempo_ls.trim(),
    concentracion_sol_recalentamiento: !form.value.concentracion_sol_recalentamiento.trim(),
    tiempo_sol_recalentamiento: !form.value.tiempo_sol_recalentamiento.trim(),
    medio_recuperacion: !form.value.medio_recuperacion.trim(),
    rcv_recuperacion: !form.value.rcv_recuperacion.trim(),
    tipo_vitrificacion: !form.value.tipo_vitrificacion.trim(),
    tiempo_vitrificacion: !form.value.tiempo_vitrificacion.trim(),
    fecha_ultima_recuperacion: !form.value.fecha_ultima_recuperacion,
    fecha_sig_recuperacion: !form.value.fecha_sig_recuperacion,
    responsable_id: !form.value.responsable_id,
    fecha_establecimiento: !form.value.fecha_establecimiento,
    observaciones: !form.value.observaciones?.trim(),
  };

  const hayErrores = Object.values(errores.value).some(Boolean);
  if (hayErrores) return;

  try {
    console.log('criopreservacion registrada:', form.value);
    const response = await crioService.crearCriopreservacion(form.value);

    if (response) {
      console.log('Criopreservacion creado: ', response);
      const log: LogsDto = {
        usuario: usuarioIniciado.value.username + ' ' +
          usuarioIniciado.value.nombres + ' ' +
          usuarioIniciado.value.apellidos,
        accion: 'AGREGAR PLANTA A PROTOCOLO DE CRIOPRESERVACIÓN',
        modulo: 'Criopreservación',
        descripcion: `El usuario ${usuarioIniciado.value.nombres + ' ' +
          usuarioIniciado.value.apellidos} con código ${usuarioIniciado.value.username},
        agregó la planta ${response.planta_id.numero_trazabilidad} al protocolo de conservación de criopreservación`
      };
      await logsService.crearLog(log);
      localStorage.setItem('operacionExitosa', 'true');
      router.push('/criopreservacion');
    }
  } catch (error) {
    console.error(error);
  }
}


</script>