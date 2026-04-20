<template>
  <div class="container mt-5">
    <h1 class="text-4xl font-bold text-green-600 mb-10">Agregar protocolo Corto Plazo</h1>
    <form @submit.prevent="handleSubmit">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
        <div>
          <label for="planta_id" class="block text-lg font-medium text-gray-700">Planta ID</label>
          <select v-model.number="form.planta_id" id="planta_id"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50">
            <option disabled>Selecciona una planta</option>
            <option v-for="dato in datos_pasaporte" :key="dato.id_dato" :value="dato.id_dato">{{
              dato.numero_trazabilidad }} {{ dato.nombre_comun }}</option>
          </select>
          <span v-if="errores.planta_id" class="text-red-500 text-sm">Este campo es obligatorio.</span>
        </div>
        <div>
          <label for="medio_cultivo" class="block text-lg font-medium text-gray-700">Medio cultivo</label>
          <input type="text" id="medio_cultivo" v-model="form.medio_cultivo"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
             />
          <span v-if="errores.medio_cultivo" class="text-red-500 text-sm">Este campo es obligatorio.</span>
        </div>
        <div>
          <label for="concentracion_medio" class="block text-lg font-medium text-gray-700">Concentración del
            medio</label>
          <input type="text" id="concentracion_medio" v-model="form.concentracion_medio" step="any"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
             />
            <span v-if="errores.concentracion_medio" class="text-red-500 text-sm">Este campo es obligatorio.</span>
        </div>
        <div>
          <label for="fuente_carbono" class="block text-lg font-medium text-gray-700">Fuente de carbono</label>
          <input type="text" id="fuente_carbono" v-model="form.fuente_carbono"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
             />
          <span v-if="errores.fuente_carbono" class="text-red-500 text-sm">Este campo es obligatorio.</span>
        </div>
        <div>
          <label for="concentracion_fuente_carbono" class="block text-lg font-medium text-gray-700">Concentración fuente
            carbono</label>
          <input type="text" id="concentracion_fuente_carbono" v-model="form.concentracion_fuente_carbono" step="any"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
             />
          <span v-if="errores.concentracion_fuente_carbono" class="text-red-500 text-sm">Este campo es obligatorio.</span>
        </div>
        <div>
          <label for="temperatura_incubacion" class="block text-lg font-medium text-gray-700">Temperatura
            incubación</label>
          <input type="text" id="temperatura_incubacion" v-model="form.temperatura_incubacion" step="0.01"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
             />
          <span v-if="errores.temperatura_incubacion" class="text-red-500 text-sm">Este campo es obligatorio.</span>
        </div>
        <div>
          <label for="periodo_conservacion" class="block text-lg font-medium text-gray-700">Periodo de
            conservación</label>
          <input type="text" id="periodo_conservacion" v-model="form.periodo_conservacion"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
             />
          <span v-if="errores.periodo_conservacion" class="text-red-500 text-sm">Este campo es obligatorio.</span>
        </div>
        <div>
          <label for="cm_fecha_establecimiento" class="block text-lg font-medium text-gray-700">Fecha de
            establecimiento</label>
          <input type="date" id="cm_fecha_establecimiento" v-model="form.cm_fecha_establecimiento"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
             />
          <span v-if="errores.cm_fecha_establecimiento" class="text-red-500 text-sm">Este campo es obligatorio.</span>
        </div>
        <div>
          <label for="fecha_ult_inspeccion" class="block text-lg font-medium text-gray-700">Último subcultivo</label>
          <input type="date" id="fecha_ult_inspeccion" v-model="form.fecha_ult_inspeccion"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
             />
          <span v-if="errores.fecha_ult_inspeccion" class="text-red-500 text-sm">Este campo es obligatorio.</span>
        </div>
        <div>
          <label for="fecha_sig_inspeccion" class="block text-lg font-medium text-gray-700">Siguiente subcultivo</label>
          <input type="date" id="fecha_sig_inspeccion" v-model="form.fecha_sig_inspeccion"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
             />
          <span v-if="errores.fecha_sig_inspeccion" class="text-red-500 text-sm">Este campo es obligatorio.</span>
        </div>
        <div>
          <label for="no_subcultivos" class="block text-lg font-medium text-gray-700">Número de subcultivos</label>
          <input type="number" id="no_subcultivos" v-model.number="form.no_subcultivos"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
             />
          <span v-if="errores.no_subcultivos" class="text-red-500 text-sm">Este campo es obligatorio.</span>
        </div>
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
        <div>
          <label for="celda_id" class="block text-lg font-medium text-gray-700">Celda</label>
          <select v-model.number="form.celda_id" id="celda_id"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
            >
            <option>Selecciona una celda</option>
            <option v-for="celda in celdas" :key="celda.id_celda" :value="celda.id_celda">{{
              celda.no_celda }}</option>
          </select>
          <span v-if="errores.celda_id" class="text-red-500 text-sm">Este campo es obligatorio.</span>
        </div>
        <div>
          <label for="celda_temporal" class="block text-lg font-medium text-gray-700">Celda temporal</label>
          <select v-model.number="form.celda_temporal" id="celda_temporal"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
            >
            <option>Selecciona una celda temporal</option>
            <option v-for="celda in celdas" :key="celda.no_celda" :value="celda.no_celda">{{
              celda.no_celda }}</option>
          </select>
          <span v-if="errores.celda_temporal" class="text-red-500 text-sm">Este campo es obligatorio.</span>
        </div>
        <div>
          <label for="EstadoCortoPlazo" class="block text-lg font-medium text-gray-700">Estado</label>
          <select v-model="form.estado" id="EstadoCortoPlazo"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
            >
            <option disabled>Selecciona un estado</option>
            <option v-for="estado in EstadoCortoPlazo" :key="estado" :value="estado">{{
              estado }}</option>
          </select>
          <span v-if="errores.estado" class="text-red-500 text-sm">Este campo es obligatorio.</span>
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
import { JwtService } from '../services/jwt.service'
import { CortoPlazoDto, LogsDto } from '../utils/types/dtos'
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { Corto_plazoService } from '../services/corto-plazo.service';
import { UsuariosService } from '../services/usuarios.service';
import { LogsService } from '../services/logs.service';
import { Corto_plazo, Datos_pasaporte, Planograma, Usuario_has_roles, Usuarios } from '../utils/types/types';
import { DatosPasaporteService } from '../services/datos_pasaporte.service';
import { PlanogramaService } from '../services/planograma.service';
import { EstadoCortoPlazo, Roles_validos } from '../utils/types/enums';

const jwtService = new JwtService();
const cortoPlazoService = new Corto_plazoService(jwtService);
const datosPasaporteService = new DatosPasaporteService(jwtService);
const planogramaService = new PlanogramaService(jwtService);
const usuariosService = new UsuariosService(jwtService);
const logsService = new LogsService(jwtService);

const usuarioIniciado = ref<Usuarios>();
const usuarios = ref<Usuario_has_roles[]>();
const datos_pasaporte = ref<Datos_pasaporte[]>();
const celdas = ref<Planograma[]>();
const crPlazoArray = ref<Corto_plazo[]>([]);
const router = useRouter();
const errores = ref<Record<string, boolean>>({});

onMounted(async () => {
  const id_usuario: number = Number(await jwtService.getSub());
  datos_pasaporte.value = await datosPasaporteService.getDatosPasaporte();
  usuarioIniciado.value = await usuariosService.getUsuarioPorID(id_usuario);
  usuarios.value = await usuariosService.getUsuariosConRoles();
  celdas.value = await planogramaService.getCeldasPlanograma();
  crPlazoArray.value = await cortoPlazoService.getCortoPlazos();

  usuarios.value = filtrarUsuariosNoConsultantes(usuarios.value);
  if (crPlazoArray.value.length !== 0) {
    datos_pasaporte.value = filtrarPlantasSinProtocoloCrPlazo(datos_pasaporte.value, crPlazoArray.value)
  }

  celdas.value = filtrarCeldasNoOcupadas(crPlazoArray.value, celdas.value)
})

function goBack() {
  router.back()
}

const form = ref<CortoPlazoDto>({
  planta_id: 0,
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
  responsable_id: 0,
  observaciones: '',
  celda_temporal: '',
})

function filtrarUsuariosNoConsultantes(usuariosHRol: Usuario_has_roles[]): Usuario_has_roles[] {
  return usuariosHRol.filter(us =>
    // true si **ninguno** de sus roles es "consulta"
    !us.rol_id.some(rol => rol.nombre_rol === Roles_validos.consulta)
    &&
    us.usuario_id.activo === true
  )
}

function filtrarPlantasSinProtocoloCrPlazo(
  plantas: Datos_pasaporte[],
  conservaciones: Corto_plazo[]
): Datos_pasaporte[] {
  // 1) Obtenemos un Set con todos los id_dato de plantas ya en protocolo
  const plantasConCrPlazo = new Set<number>(
    conservaciones.map(c => c.planta_id.id_dato)
  );

  // 2) Devolvemos sólo las plantas cuyo id_dato NO esté en ese Set
  return plantas.filter(p => !plantasConCrPlazo.has(p.id_dato));
}

function filtrarCeldasNoOcupadas(conservaciones: Corto_plazo[], celdasPlano: Planograma[]) {
  const plantasConCelda = new Set<number>(
    conservaciones.map(c => c.celda_id.id_celda)
  );

  return celdasPlano.filter(c => !plantasConCelda.has(c.id_celda));
}
async function handleSubmit() {
  errores.value = {
    planta_id: !form.value.planta_id,
    medio_cultivo: !form.value.medio_cultivo.trim(),
    concentracion_medio: !form.value.concentracion_medio.trim(),
    fuente_carbono: !form.value.fuente_carbono.trim(),
    concentracion_fuente_carbono: !form.value.concentracion_fuente_carbono.trim(),
    temperatura_incubacion: !form.value.temperatura_incubacion.trim(),
    periodo_conservacion: !form.value.periodo_conservacion.trim(),
    cm_fecha_establecimiento: !form.value.cm_fecha_establecimiento,
    fecha_ult_inspeccion: !form.value.fecha_ult_inspeccion,
    fecha_sig_inspeccion: !form.value.fecha_sig_inspeccion,
    no_subcultivos: !form.value.no_subcultivos,
    celda_id: !form.value.celda_id,
    responsable_id: !form.value.responsable_id,
    celda_temporal: !form.value.celda_temporal.trim(),
    estado: !form.value.estado, // esto detecta '' o null como inválido
    observaciones: !form.value.observaciones?.trim(),
  };

  const hayErrores = Object.values(errores.value).some(Boolean);
  if (hayErrores) return;

  try {
    console.log('Body:', form.value)
    const response = await cortoPlazoService.crearCortoPlazo(form.value);
    if (response) {
      console.log('Corto plazo creado: ', response);
      const log: LogsDto = {
        usuario: usuarioIniciado.value.username + ' ' +
          usuarioIniciado.value.nombres + ' ' +
          usuarioIniciado.value.apellidos,
        accion: 'AGREGAR PLANTA A PROTOCOLO DE CORTO PLAZO',
        modulo: 'Corto plazo',
        descripcion: `El usuario ${usuarioIniciado.value.nombres + ' ' +
          usuarioIniciado.value.apellidos} con código ${usuarioIniciado.value.username},
        agregó la planta ${response.planta_id.numero_trazabilidad} al protocolo de conservación de corto plazo`
      }
      await logsService.crearLog(log);
      localStorage.setItem('operacionExitosa', 'true');
      router.push('/corto-plazo');
    } else {
      return;
    }
  } catch (error) {
    console.error(error);
  }
}

</script>
