<template>

  <div class="w-full h-full bg-white p-8">
    <h1 class="text-4xl font-bold text-green-600 mb-10">Editar protocolo Corto Plazo</h1>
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
          <label for="fecha_ult_inspeccion" class="block text-lg font-medium text-gray-700">Último subcultivo</label>
          <input v-model="formData.fecha_ult_inspeccion" type="date" id="fecha_ult_inspeccion"
            class="mt-2 block w-full rounded-md border border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50">
        </div>

        <div>
          <label for="fecha_sig_inspeccion" class="block text-lg font-medium text-gray-700">Siguiente subcultivo</label>
          <input v-model="formData.fecha_sig_inspeccion" type="date" id="fecha_sig_inspeccion"
            class="mt-2 block w-full rounded-md border border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50">
        </div>

        <div>
          <label for="no_subcultivos" class="block text-lg font-medium text-gray-700">N° de subcultivos</label>
          <input v-model.number="formData.no_subcultivos" type="number" id="no_subcultivos" placeholder="Ej. 5"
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
          <select v-model="formData.celda_temporal" id="celda_temporal"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
            required>
            <option>Selecciona una celda temporal</option>
            <option v-for="celda in celdas" :key="celda.no_celda" :value="celda.no_celda">{{
              celda.no_celda }}</option>
          </select>
        </div>
        <div>
          <label for="EstadoCortoPlazo" class="block text-lg font-medium text-gray-700">Estado</label>
          <select v-model="formData.estado" id="EstadoCortoPlazo"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
            required>
            <option>Selecciona un estado</option>
            <option v-for="v in Object.values(EstadoCortoPlazo)" :key="v" :value="v">
              {{ v }}
            </option>
          </select>
        </div>
      </div>
      <div>
        <label class="block text-lg font-medium text-gray-700">Observaciones</label>
        <textarea v-model="formData.observaciones"
          class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
          rows="2"></textarea>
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
import { JwtService } from '../services/jwt.service'
import { EstadoCortoPlazo, Roles_validos } from '../utils/types/enums'
import { Celda_temporal_cr_plazo, Corto_plazo, Datos_pasaporte, Planograma, Usuario_has_roles, Usuarios, } from '../utils/types/types'
import { onMounted, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { UsuariosService } from '../services/usuarios.service'
import { DatosPasaporteService } from '../services/datos_pasaporte.service'
import { Corto_plazoService } from '../services/corto-plazo.service'
import { PlanogramaService } from '../services/planograma.service'
import { CortoPlazoDto, LogsDto } from 'utils/types/dtos'
import { LogsService } from '../services/logs.service'


const jwtService = new JwtService();
const usuariosService = new UsuariosService(jwtService);
const datosPasaporteService = new DatosPasaporteService(jwtService);
const cortoPlazoService = new Corto_plazoService(jwtService);
const planogramaService = new PlanogramaService(jwtService);
const logsService = new LogsService(jwtService);
const router = useRouter()
const route = useRoute()

function goBack() {
  router.back()
}

const datos_pasaporte = ref<Datos_pasaporte[]>([]);
const usuarios = ref<Usuario_has_roles[]>([]);
const celdas = ref<Planograma[]>([]);

const usuarioIniciado = ref<Usuarios>();
const corto_plazo = ref<Corto_plazo>();
const cortos_plazos = ref<Corto_plazo[]>([]);
const celda_temporal = ref<Celda_temporal_cr_plazo | boolean>();
const formData = reactive<CortoPlazoDto>({
  medio_cultivo: '',
  concentracion_medio: '',
  fuente_carbono: '',
  concentracion_fuente_carbono: '',
  temperatura_incubacion: '',
  periodo_conservacion: '',
  cm_fecha_establecimiento: undefined,
  fecha_ult_inspeccion: undefined,
  fecha_sig_inspeccion: undefined,
  no_subcultivos: 0,
  celda_id: 0,
  celda_temporal: '',
  estado: EstadoCortoPlazo.no_especificado,
  responsable_id: 0,
  observaciones: '',
  planta_id: 0,
})

let id_cr_plazo: number = 0;
onMounted(async () => {
  const id_usuario: number = Number(jwtService.getSub());
  const rawId = route.params.id_cr_plazo;
  const idStr = Array.isArray(rawId) ? rawId.join('') : rawId;
  id_cr_plazo = parseInt(idStr, 10);
  usuarioIniciado.value = await usuariosService.getUsuarioPorID(id_usuario);
  datos_pasaporte.value = await datosPasaporteService.getDatosPasaporte();
  celdas.value = await planogramaService.getCeldasPlanograma();
  usuarios.value = await usuariosService.getUsuariosConRoles();
  usuarios.value = filtrarUsuariosNoConsultantes(usuarios.value);
  corto_plazo.value = await cortoPlazoService.getCortoPlazo(Number(id_cr_plazo));
  celdas.value = filtrarCeldasNoOcupadas(cortos_plazos.value, celdas.value);
  celda_temporal.value = await cortoPlazoService.getCeldaTemporal(Number(id_cr_plazo));
  console.log(corto_plazo.value)
  console.log(celda_temporal.value)

  if (celda_temporal.value) {
    Object.assign(formData, {
      medio_cultivo: corto_plazo.value.medio_cultivo,
      concentracion_medio: corto_plazo.value.concentracion_medio,
      fuente_carbono: corto_plazo.value.fuente_carbono,
      concentracion_fuente_carbono: corto_plazo.value.concentracion_fuente_carbono,
      temperatura_incubacion: corto_plazo.value.temperatura_incubacion,
      periodo_conservacion: corto_plazo.value.periodo_conservacion,
      cm_fecha_establecimiento: corto_plazo.value.cm_fecha_establecimiento,
      fecha_ult_inspeccion: corto_plazo.value.fecha_ult_inspeccion,
      fecha_sig_inspeccion: corto_plazo.value.fecha_sig_inspeccion,
      no_subcultivos: corto_plazo.value.no_subcultivos,
      planta_id: corto_plazo.value.planta_id.id_dato,
      estado: corto_plazo.value.estado,
      celda_id: corto_plazo.value.celda_id.id_celda,
      celda_temporal: celda_temporal.value.celda_id.no_celda,
      responsable_id: corto_plazo.value.responsable_id.id_usuario,
      observaciones: corto_plazo.value.observaciones,
    });
  } else {
    Object.assign(formData, {
      medio_cultivo: corto_plazo.value.medio_cultivo,
      concentracion_medio: corto_plazo.value.concentracion_medio,
      fuente_carbono: corto_plazo.value.fuente_carbono,
      concentracion_fuente_carbono: corto_plazo.value.concentracion_fuente_carbono,
      temperatura_incubacion: corto_plazo.value.temperatura_incubacion,
      periodo_conservacion: corto_plazo.value.periodo_conservacion,
      cm_fecha_establecimiento: corto_plazo.value.cm_fecha_establecimiento,
      fecha_ult_inspeccion: corto_plazo.value.fecha_ult_inspeccion,
      fecha_sig_inspeccion: corto_plazo.value.fecha_sig_inspeccion,
      no_subcultivos: corto_plazo.value.no_subcultivos,
      planta_id: corto_plazo.value.planta_id.id_dato,
      estado: corto_plazo.value.estado,
      celda_id: corto_plazo.value.celda_id.id_celda,
      celda_temporal: '',
      responsable_id: corto_plazo.value.responsable_id.id_usuario,
      observaciones: corto_plazo.value.observaciones,
    });
  }

  usuarios.value = usuarios.value.filter((us) => us.rol_id.filter((rol) => rol.nombre_rol !== Roles_validos.consulta))
});
function filtrarUsuariosNoConsultantes(usuariosHRol: Usuario_has_roles[]): Usuario_has_roles[] {
  return usuariosHRol.filter(us =>
    // true si **ninguno** de sus roles es "consulta"
    !us.rol_id.some(rol => rol.nombre_rol === Roles_validos.consulta)
    &&
    us.usuario_id.activo === true
  )
}
function filtrarCeldasNoOcupadas(conservaciones: Corto_plazo[], celdasPlano: Planograma[]) {
  const plantasConCelda = new Set<number>(
    conservaciones.map(c => c.celda_id.id_celda)
  );

  return celdasPlano.filter(c => !plantasConCelda.has(c.id_celda));
}
async function handleSubmit() {
  console.log('Corto plazo editado:', formData)
  try {
    const payload: CortoPlazoDto = {
      medio_cultivo: formData.medio_cultivo,                                    // string
      concentracion_medio: formData.concentracion_medio,
      fuente_carbono: formData.fuente_carbono,
      concentracion_fuente_carbono: formData.concentracion_fuente_carbono,
      temperatura_incubacion: formData.temperatura_incubacion,
      periodo_conservacion: formData.periodo_conservacion,                    // string
      cm_fecha_establecimiento: new Date(formData.cm_fecha_establecimiento),     // Date
      fecha_ult_inspeccion: new Date(formData.fecha_ult_inspeccion),       // Date
      fecha_sig_inspeccion: new Date(formData.fecha_sig_inspeccion),       // Date
      no_subcultivos: Number(formData.no_subcultivos),                // number
      celda_id: Number(formData.celda_id),                      // number
      responsable_id: Number(formData.responsable_id),                // number
      estado: formData.estado,                                 // enum string
      observaciones: formData.observaciones,                         // string
      planta_id: Number(formData.planta_id),                     // number
      celda_temporal: formData.celda_temporal,
    }
    console.log(payload)
    const response = await cortoPlazoService.upCrPlazo(corto_plazo.value.id_cr_plazo, payload);
    if (response) {
      const log: LogsDto = {
        usuario: usuarioIniciado.value.username + ' ' +
          usuarioIniciado.value.nombres + ' ' +
          usuarioIniciado.value.apellidos,
        accion: 'ACTUALIZAR CORTO PLAZO',
        modulo: 'Corto plazo',
        descripcion: `El usuario ${usuarioIniciado.value.nombres + ' ' +
          usuarioIniciado.value.apellidos} con código ${usuarioIniciado.value.username},
        actualizó la planta ${corto_plazo.value.planta_id.nombre_comun + ' ' + corto_plazo.value.planta_id.nombre_cientifico} con número de trazabilidad de ${corto_plazo.value.planta_id.numero_trazabilidad} en protocolo de corto plazo`
      }
      await logsService.crearLog(log);
      console.log('Planta actualizada:', formData);
      localStorage.setItem("operacionExitosa", "true");
      router.push("/corto-plazo");
    }
  } catch (error) {
    console.error(`Error al intentar actualizar el dato de pasaporte con id ${corto_plazo.value.id_cr_plazo}:`, error);
    localStorage.setItem("operacionFallida", "true");
    router.push("/corto-plazo");
  }
}
</script>
