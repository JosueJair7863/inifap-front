<template>
  <div class="w-full h-full bg-white p-8">
    <h1 class="text-4xl font-bold text-green-600 mb-10">Editar Crecimiento Mínimo</h1>
    <form @submit.prevent="handleSubmit">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">

        <div>
          <label for="planta_id" class="block text-lg font-medium text-gray-700">Planta ID</label>
          <select v-model.number="formData.planta_id" id="planta_id"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
            required disabled>
            <option>Selecciona una planta</option>
            <option v-for="dato in datos_pasaporte" :key="dato.id_dato" :value="dato.id_dato">{{
              dato.numero_trazabilidad }} {{ dato.nombre_comun }}</option>
          </select>
        </div>

        <div>
          <label for="medio_cultivo" class="block text-lg font-medium text-gray-700">Medio cultivo</label>
          <input v-model="formData.medio_cultivo" type="text" id="medio_cultivo" placeholder="Nombre del medio"
            class="mt-2 block w-full rounded-md border border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50">
        </div>

        <div>
          <label for="concentracion_medio" class="block text-lg font-medium text-gray-700">Concentración medio</label>
          <input v-model="formData.concentracion_medio" type="text" id="concentracion_medio" placeholder="Ej. 10.5"
            class="mt-2 block w-full rounded-md border border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50">
        </div>

        <div>
          <label for="fuente_carbono" class="block text-lg font-medium text-gray-700">Fuente carbono</label>
          <input v-model="formData.fuente_carbono" type="text" id="fuente_carbono" placeholder="Ej. Sacarosa"
            class="mt-2 block w-full rounded-md border border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50">
        </div>

        <div>
          <label for="concentracion_fuente_carbono" class="block text-lg font-medium text-gray-700">Concentración fuente
            carbono</label>
          <input v-model="formData.concentracion_fuente_carbono" type="text" id="concentracion_fuente_carbono"
            placeholder="Ej. 3.2"
            class="mt-2 block w-full rounded-md border border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50">
        </div>

        <div>
          <label for="temperatura_incubacion" class="block text-lg font-medium text-gray-700">Temperatura
            incubación</label>
          <input v-model="formData.temperatura_incubacion" type="text" id="temperatura_incubacion"
            placeholder="Ej. 25.5"
            class="mt-2 block w-full rounded-md border border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50">
        </div>

        <div>
          <label for="periodo_conservacion" class="block text-lg font-medium text-gray-700">Periodo conservación</label>
          <input v-model="formData.periodo_conservacion" type="text" id="periodo_conservacion"
            placeholder="Ej. 3 semanas"
            class="mt-2 block w-full rounded-md border border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50">
        </div>

        <div>
          <label for="cm_fecha_establecimiento" class="block text-lg font-medium text-gray-700">Fecha
            establecimiento</label>
          <input v-model="formData.cm_fecha_establecimiento" type="date" id="cm_fecha_establecimiento"
            class="mt-2 block w-full rounded-md border border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50">
        </div>

        <div>
          <label for="ultimo_subcultivo" class="block text-lg font-medium text-gray-700">Último subcultivo</label>
          <input v-model="formData.ultimo_subcultivo" type="date" id="ultimo_subcultivo"
            class="mt-2 block w-full rounded-md border border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50">
        </div>

        <div>
          <label for="siguiente_subcultivo" class="block text-lg font-medium text-gray-700">Siguiente subcultivo</label>
          <input v-model="formData.siguiente_subcultivo" type="date" id="siguiente_subcultivo"
            class="mt-2 block w-full rounded-md border border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50">
        </div>

        <div>
          <label for="no_subcultivos" class="block text-lg font-medium text-gray-700">N° de subcultivos</label>
          <input v-model="formData.no_subcultivos" type="number" id="no_subcultivos" placeholder="Ej. 5"
            class="mt-2 block w-full rounded-md border border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50">
        </div>
        <div>
          <label for="responsable_id" class="block text-lg font-medium text-gray-700">Responsable</label>
          <select v-model.number="formData.responsable_id" id="responsable_id"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
            required>
            <option>Selecciona un usuario responsable</option>
            <option v-for="usuario in usuarios" :key="usuario.usuario_id.id_usuario"
              :value="usuario.usuario_id.id_usuario">{{
                usuario.usuario_id.username + ' ' + usuario.usuario_id.nombres + ' ' + usuario.usuario_id.apellidos }}
            </option>
          </select>
        </div>
        <div>
          <label for="celda_id" class="block text-lg font-medium text-gray-700">Celda</label>
          <select v-model.number="formData.celda_id" id="celda_id"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
            required>
            <option>Selecciona una celda</option>
            <option v-for="celda in celdas" :key="celda.id_celda" :value="celda.id_celda">{{
              celda.no_celda }}</option>
          </select>
        </div>
        <div>
          <label for="celda_temporal" class="block text-lg font-medium text-gray-700">Celda</label>
          <select v-model.number="formData.celda_temporal" id="celda_temporal"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
            required>
            <option>Selecciona una celda temporal</option>
            <option v-for="celda in celdas" :key="celda.no_celda" :value="celda.no_celda">{{
              celda.no_celda }}</option>
          </select>
        </div>
        <div>
          <label for="EstadoCrMin" class="block text-lg font-medium text-gray-700">Estado</label>
          <select v-model="formData.estado" id="EstadoCrMin"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
            required>
            <option>Selecciona un estado</option>
            <option v-for="v in Object.values(EstadoCrMin)" :key="v" :value="v">
              {{ v }}
            </option>
          </select>
        </div>
        <div>
          <label class="block text-lg font-medium text-gray-700">Observaciones</label>
          <textarea v-model="formData.observaciones"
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
import { Crecimiento_minimoService } from '../services/crecimiento-minimo.service'
import { DatosPasaporteService } from '../services/datos_pasaporte.service'
import { JwtService } from '../services/jwt.service'
import { LogsService } from '../services/logs.service'
import { PlanogramaService } from '../services/planograma.service'
import { UsuariosService } from '../services/usuarios.service'
import { CrMinDto, LogsDto } from '../utils/types/dtos'
import { EstadoCrMin, Roles_validos } from '../utils/types/enums'
import { Celda_temporal_crmin, Crecimiento_minimo, Datos_pasaporte, Planograma, Usuario_has_roles, Usuarios, } from '../utils/types/types'
import { onMounted, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const router = useRouter()
const route = useRoute()

const jwtService = new JwtService();
const crecimientoMinimoService = new Crecimiento_minimoService(jwtService);
const datosPasaporteService = new DatosPasaporteService(jwtService);
const usuariosService = new UsuariosService(jwtService);
const planogramaService = new PlanogramaService(jwtService);
const logsService = new LogsService(jwtService);

const datos_pasaporte = ref<Datos_pasaporte[]>([]);
const usuarios = ref<Usuario_has_roles[]>([]);
const celdas = ref<Planograma[]>([]);
const cr_minArray = ref<Crecimiento_minimo[]>([]);
const crecimiento_min = ref<Crecimiento_minimo>();
const celda_temporal = ref<Celda_temporal_crmin>();

function goBack() {
  router.back()
}

const usuarioIniciado = ref<Usuarios>();

const formData = reactive<CrMinDto>({
  medio_cultivo: '',
  concentracion_medio: '',
  fuente_carbono: '',
  concentracion_fuente_carbono: '',
  temperatura_incubacion: '',
  periodo_conservacion: '',
  cm_fecha_establecimiento: undefined,
  ultimo_subcultivo: undefined,
  siguiente_subcultivo: undefined,
  no_subcultivos: 0,
  celda_id: 0,
  estado: EstadoCrMin.no_especificado,
  responsable_id: 0,
  observaciones: '',
  planta_id: 0,
  celda_temporal: ''
});

let id_cr_min: number = 0;
onMounted(async () => {
  const id_usuario: number = Number(jwtService.getSub());

  const rawId = route.params.id_cr_min;
  const idStr = Array.isArray(rawId) ? rawId.join('') : rawId;
  id_cr_min = parseInt(idStr, 10);

  usuarioIniciado.value = await usuariosService.getUsuarioPorID(id_usuario);
  usuarios.value = await usuariosService.getUsuariosConRoles();
  celdas.value = await planogramaService.getCeldasPlanograma();
  datos_pasaporte.value = await datosPasaporteService.getDatosPasaporte();
  cr_minArray.value = await crecimientoMinimoService.getCrMins();
  crecimiento_min.value = await crecimientoMinimoService.getCrMin(Number(id_cr_min));
  celda_temporal.value = await crecimientoMinimoService.getCeldaTemporal(Number(id_cr_min));

  usuarios.value = filtrarUsuariosNoConsultantes(usuarios.value);
  datos_pasaporte.value = filtrarPlantasSinProtocoloCrMin(datos_pasaporte.value, cr_minArray.value);
  celda_temporal.value = await crecimientoMinimoService.getCeldaTemporal(Number(id_cr_min));
  if(celda_temporal.value){
  Object.assign(formData, {
    medio_cultivo: crecimiento_min.value.medio_cultivo,
    concentracion_medio: crecimiento_min.value.concentracion_medio,
    fuente_carbono: crecimiento_min.value.fuente_carbono,
    concentracion_fuente_carbono: crecimiento_min.value.concentracion_fuente_carbono,
    temperatura_incubacion: crecimiento_min.value.temperatura_incubacion,
    periodo_conservacion: crecimiento_min.value.periodo_conservacion,
    cm_fecha_establecimiento: crecimiento_min.value.cm_fecha_establecimiento,
    fecha_ult_inspeccion: crecimiento_min.value.ultimo_subcultivo,
    fecha_sig_inspeccion: crecimiento_min.value.siguiente_subcultivo,
    no_subcultivos: crecimiento_min.value.no_subcultivos,
    planta_id: crecimiento_min.value.planta_id.id_dato,
    estado: crecimiento_min.value.estado,
    celda_id: crecimiento_min.value.celda_id.id_celda,
    celda_temporal: celda_temporal.value.celda_id.no_celda,
    responsable_id: crecimiento_min.value.responsable_id.id_usuario,
    observaciones: crecimiento_min.value.observaciones,
  });}
})

function filtrarUsuariosNoConsultantes(usuariosHRol: Usuario_has_roles[]): Usuario_has_roles[] {
  return usuariosHRol.filter(us =>
    // true si **ninguno** de sus roles es "consulta"
    !us.rol_id.some(rol => rol.nombre_rol === Roles_validos.consulta)
    &&
    us.usuario_id.activo === true
  )
}

function filtrarPlantasSinProtocoloCrMin(
  plantas: Datos_pasaporte[],
  conservaciones: Crecimiento_minimo[]
): Datos_pasaporte[] {
  // 1) Obtenemos un Set con todos los id_dato de plantas ya en protocolo
  const plantasConCrMin = new Set<number>(
    conservaciones.map(c => c.planta_id.id_dato)
  );

  // 2) Devolvemos sólo las plantas cuyo id_dato NO esté en ese Set
  return plantas.filter(p => !plantasConCrMin.has(p.id_dato));
}
async function handleSubmit() {
  try {
    //Modal pregunte esta seguro de editar el registro
    const payload: CrMinDto = {
      medio_cultivo: formData.medio_cultivo, // string
      concentracion_medio: formData.concentracion_medio,
      fuente_carbono: formData.fuente_carbono, // string
      concentracion_fuente_carbono: formData.concentracion_fuente_carbono,
      temperatura_incubacion: formData.temperatura_incubacion,
      periodo_conservacion: formData.periodo_conservacion, // string
      cm_fecha_establecimiento: new Date(formData.cm_fecha_establecimiento), // Date
      ultimo_subcultivo: new Date(formData.ultimo_subcultivo), // Date
      siguiente_subcultivo: new Date(formData.siguiente_subcultivo), // Date
      no_subcultivos: Number(formData.no_subcultivos), // number
      celda_id: Number(formData.celda_id), // number
      responsable_id: Number(formData.responsable_id), // number
      estado: formData.estado, // enum string
      observaciones: formData.observaciones, // string
      planta_id: Number(formData.planta_id),
      celda_temporal: formData.celda_temporal
    }
    console.log(payload)
    const response = await crecimientoMinimoService.upCrMin(crecimiento_min.value.id_cr_min, payload);
    if (response) {
      const log: LogsDto = {
        usuario: usuarioIniciado.value.username + ' ' +
          usuarioIniciado.value.nombres + ' ' +
          usuarioIniciado.value.apellidos,
        accion: 'ACTUALIZAR CRECIMIENTO MÍNIMO',
        modulo: 'Crecimiento mínimo',
        descripcion: `El usuario ${usuarioIniciado.value.nombres + ' ' +
          usuarioIniciado.value.apellidos} con código ${usuarioIniciado.value.username},
        actualizó la planta ${crecimiento_min.value.planta_id.nombre_comun + ' ' + crecimiento_min.value.planta_id.nombre_cientifico} con número de trazabilidad de ${crecimiento_min.value.planta_id.numero_trazabilidad} en protocolo de crecimiento mínimo`
      }
      await logsService.crearLog(log);
      console.log('Planta actualizada:', formData);
      localStorage.setItem("operacionExitosa", "true");
      router.push("/crecimientomin");
      //Modal Registro actualiado
    }
  } catch (error) {
    console.error(`Error al intentar actualizar el dato de pasaporte con id ${crecimiento_min.value.id_cr_min}:`, error);
    localStorage.setItem("operacionFallida", "true");
    router.push("/crecimientomin");

  }
}
</script>
