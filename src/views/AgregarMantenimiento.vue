<template>
  <div class="w-full h-full bg-white">
    <h1 class="text-4xl font-bold text-green-600 mb-10">Registrar Mantenimiento</h1>

    <form @submit.prevent="guardarMantenimiento">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">

        <!-- Columna izquierda -->
        <div>
          <div>
            <label for="protocolos" class="block text-lg font-medium text-gray-700">
              Protocolo
            </label>
            <select v-model="mantenimiento.protocolo" id="protocolos"
              class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50">
              <option disabled>Selecciona un protocolo</option>
              <option v-for="protocolo in Protocolos" :key="protocolo" :value="protocolo">
                {{ protocolo }}
              </option>
            </select>
            <span v-if="errores.protocolo" class="text-red-500 text-sm">
              Este campo es obligatorio.
            </span>
          </div>

          <!-- Autocompletado ID planta -->
          <label class="block text-lg font-medium text-gray-700">ID de la planta</label>
          <div class="relative">
            <input v-model="plantaIdBusqueda" @input="mostrarOpcionesPlantaId = true"
              @focus="mostrarOpcionesPlantaId = true" @blur="blurPlantaId" type="text"
              placeholder="Escribe el ID de la planta"
              class="mt-2 w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500" />
            <ul v-if="mostrarOpcionesPlantaId && plantaIdBusqueda"
              class="absolute z-10 bg-white w-full border mt-1 rounded shadow max-h-48 overflow-y-auto">
              <li v-for="pl in plantasFiltradasPorId" :key="pl.id_dato" @click="seleccionarPlanta(pl)"
                class="px-4 py-2 hover:bg-green-100 cursor-pointer">
                {{ pl.numero_trazabilidad }} - {{ pl.nombre_comun }}
              </li>
              <li v-if="plantasFiltradasPorId.length === 0" class="px-4 py-2 text-sm text-gray-600">
                ¿No existe? <span @click="irACrearPlanta" class="text-green-600 hover:underline cursor-pointer">Crear
                  planta</span>
              </li>
            </ul>
          </div>
          <p v-if="errores.planta_id" class="text-red-500 text-sm mt-1">{{ errores.planta_id }}</p>

          <!-- Autocompletado Nombre planta -->
          <label class="block text-lg font-medium text-gray-700 mt-4">Nombre de la planta</label>
          <div class="relative">
            <input v-model="plantaNombreBusqueda" @input="mostrarOpcionesNombre = true"
              @focus="mostrarOpcionesNombre = true" @blur="blurNombre" type="text"
              placeholder="Escribe el nombre de la planta"
              class="mt-2 w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500" />
            <ul v-if="mostrarOpcionesNombre && plantaNombreBusqueda"
              class="absolute z-10 bg-white w-full border mt-1 rounded shadow max-h-48 overflow-y-auto">
              <li v-for="pl in plantasFiltradasPorNombre" :key="pl.id_dato" @click="seleccionarPlanta(pl)"
                class="px-4 py-2 hover:bg-green-100 cursor-pointer">
                {{ pl.nombre_comun }} (ID: {{ pl.numero_trazabilidad }})
              </li>
              <li v-if="plantasFiltradasPorNombre.length === 0" class="px-4 py-2 text-sm text-gray-600">
                ¿No existe? <span @click="irACrearPlanta" class="text-green-600 hover:underline cursor-pointer">Crear
                  planta</span>
              </li>
            </ul>
          </div>
          <p v-if="errores.nombre_planta" class="text-red-500 text-sm mt-1">{{ errores.nombre_planta }}</p>

          <!-- Tipo mantenimiento -->
          <label class="block text-lg font-medium text-gray-700 mt-4" for="tipo">Tipo</label>
          <select v-model="mantenimiento.tipo" id="tipo"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50">
            <option disabled>Tipo de mantenimiento</option>
            <option v-for="tipo in TipoMant" :key="tipo" :value="tipo">
              {{ tipo }}
            </option>
          </select>
          <p v-if="errores.objetivo" class="text-red-500 text-sm mt-1">{{ errores.objetivo }}</p>
        </div>

        <!-- Columna derecha -->
        <div>
          <label class="block text-lg font-medium text-gray-700">Fecha del mantenimiento</label>
          <input type="date" :value="fechaHoy" disabled
            class="mt-2 w-full rounded-md border-gray-300 bg-gray-100 shadow-sm" />

          <label class="block text-lg font-medium text-gray-700 mt-4">Fecha siguiente mantenimiento</label>
          <input v-model="mantenimiento.siguiente_fecha" type="date"
            class="mt-2 w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500" />
          <p v-if="errores.siguiente_fecha" class="text-red-500 text-sm mt-1">{{ errores.siguiente_fecha }}</p>

          <div>
            <label for="responsable_id" class="block text-lg font-medium text-gray-700">Responsable</label>
            <select v-model.number="mantenimiento.responsable_id" id="responsable_id"
              class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50">
              <option>Selecciona un usuario responsable</option>
              <option v-for="usuario in usuarios" :key="usuario.usuario_id.id_usuario"
                :value="usuario.usuario_id.id_usuario">{{
                  usuario.usuario_id.username + ' ' + usuario.usuario_id.nombres + ' ' + usuario.usuario_id.apellidos }}
              </option>
            </select>
            <span v-if="errores.responsable_id" class="text-red-500 text-sm">Este campo es obligatorio.</span>
          </div>
        </div>
      </div>
      <div>
        <label for="descripcion" class="block text-lg font-medium text-gray-700">Descripción</label>
        <textarea type="text" id="descripcion" v-model="mantenimiento.descripcion"
          class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50" />
        <span v-if="errores.descripcion" class="text-red-500 text-sm">Este campo es obligatorio.</span>
      </div>
      <div>
        <label for="observaciones" class="block text-lg font-medium text-gray-700">Observaciones</label>
        <textarea type="text" id="observaciones" v-model="mantenimiento.observaciones"
          class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50" />
        <span v-if="errores.observaciones" class="text-red-500 text-sm">Este campo es obligatorio.</span>
      </div>
      <!-- Botones -->
      <div class="flex justify-end space-x-4">
        <button type="button" @click="cancelar"
          class="px-8 py-3 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100">
          Cancelar
        </button>
        <button type="submit" class="px-8 py-3 bg-green-600 text-white rounded-md hover:bg-green-700">
          Guardar
        </button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { Protocolos, TipoMant } from '../utils/types/enums';
import { JwtService } from '../services/jwt.service';
import { LogsService } from '../services/logs.service';
import { UsuariosService } from '../services/usuarios.service';
import { HistMantDto, LogsDto } from '../utils/types/dtos'
import { Corto_plazo, Crecimiento_minimo, Criopreservacion, Datos_pasaporte, Usuario_has_roles, Usuarios } from '../utils/types/types'
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { DatosPasaporteService } from '../services/datos_pasaporte.service';
import { Corto_plazoService } from '../services/corto-plazo.service';
import { CriopreservacionService } from '../services/criopreservacion.service';
import { Crecimiento_minimoService } from '../services/crecimiento-minimo.service';
import { HistMantService } from '../services/historial_mantenimiento.service';

const jwtService = new JwtService();
const usuariosService = new UsuariosService(jwtService);
const datos_pasaporteService = new DatosPasaporteService(jwtService);
const cortoPlazoService = new Corto_plazoService(jwtService)
const crioService = new CriopreservacionService(jwtService)
const crMinService = new Crecimiento_minimoService(jwtService)
const historial_mantenimientoService = new HistMantService(jwtService);
const logsService = new LogsService(jwtService);

const router = useRouter()
const cancelar = () => router.back()

const usuarios = ref<Usuario_has_roles[]>([])
const usuarioIniciado = ref<Usuarios>();

const fechaHoy = new Date().toISOString().split('T')[0]

const mantenimiento = ref<HistMantDto>({
  planta_id: 0,
  observaciones: '',
  descripcion: '',
  protocolo: Protocolos.criopreservacion,
  tipo: TipoMant.correctivo,
  siguiente_fecha: undefined,
  responsable_id: 0
})

// === Plantas ===
const plantaIdBusqueda = ref('')
const plantaNombreBusqueda = ref('')
const mostrarOpcionesPlantaId = ref(false)
const mostrarOpcionesNombre = ref(false)
const datos_pasaporte = ref<Datos_pasaporte[]>([])
const plantas = ref<Datos_pasaporte[]>([])
const plantasFiltradasPorId = computed(() =>
  plantas.value.filter(p =>
    p.numero_trazabilidad.toLowerCase().includes(plantaIdBusqueda.value.toLowerCase())
  )
)
const plantasFiltradasPorNombre = computed(() =>
  plantas.value.filter(p =>
    p.nombre_comun.toLowerCase().includes(plantaNombreBusqueda.value.toLowerCase())
  )
)
function seleccionarPlanta(planta: Datos_pasaporte) {
  mantenimiento.value.planta_id = planta.id_dato
  plantaIdBusqueda.value = planta.numero_trazabilidad
  plantaNombreBusqueda.value = planta.nombre_comun
  mostrarOpcionesPlantaId.value = false
  mostrarOpcionesNombre.value = false
}
function irACrearPlanta() {
  router.push({ name: 'AgregarPlanta' })
}


// **Protocolos**
const cortos_plazos = ref<Corto_plazo[]>([])
const crMins = ref<Crecimiento_minimo[]>([])
const criopreservacion = ref<Criopreservacion[]>([])

onMounted(async () => {
  const id_usuario = await Number(jwtService.getSub())
  usuarioIniciado.value = await usuariosService.getUsuarioPorID(id_usuario);
  usuarios.value = await usuariosService.getUsuariosConRoles();
  datos_pasaporte.value = await datos_pasaporteService.getDatosPasaporte();
  plantas.value = await datos_pasaporteService.getDatosPasaporte();

  cortos_plazos.value = await cortoPlazoService.getCortoPlazos()
  crMins.value = await crMinService.getCrMins();
  criopreservacion.value = await crioService.getCriopreservacion()
})

// Refs
const errores = ref<Record<string, string>>({})


watch(
  () => mantenimiento.value.protocolo,
  (nuevo) => {
    // si aún no tengo datos cargados, salgo
    if (!datos_pasaporte.value.length) {
      plantas.value = []
      return
    }

    // si no hay protocolo, muestro TODO
    if (!nuevo) {
      plantas.value = [...datos_pasaporte.value]
      return
    }

    // el mapa de listas
    const lista =
      nuevo === Protocolos.corto_plazo
        ? cortos_plazos.value
        : nuevo === Protocolos.crecimiento_minimo
          ? crMins.value
          : nuevo === Protocolos.criopreservacion
            ? criopreservacion.value
            : []

    plantas.value = datos_pasaporte.value.filter((planta) =>
      lista.some((item) => item.planta_id.id_dato === planta.id_dato)
    )
  },
  { immediate: true }
)


// === Validación y envío ===
function validarFormulario() {
  errores.value = {}
  if (!mantenimiento.value.planta_id) errores.value.planta_id = 'Campo obligatorio.'
  if (!mantenimiento.value.planta_id) errores.value.nombre_planta = 'Campo obligatorio.'
  if (!mantenimiento.value.siguiente_fecha) errores.value.siguiente_fecha = 'Campo obligatorio.'
  return Object.keys(errores.value).length === 0
}

async function guardarMantenimiento() {
  if (!validarFormulario()) {
    console.warn('Formulario inválido', errores.value)
    return
  }

  try {
    switch (mantenimiento.value.protocolo) {
      case Protocolos.corto_plazo:
        const cr_plF = cortos_plazos.value.find((cl) => cl.planta_id.id_dato === mantenimiento.value.planta_id)
        const responseCL = await cortoPlazoService.mantenimientoCortoPlazo(cr_plF.id_cr_plazo, { fecha_sig_inspeccion: mantenimiento.value.siguiente_fecha, fecha_ult_inspeccion: new Date() })
        if (responseCL) {
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          const { siguiente_fecha, ...rawPayload } = mantenimiento.value;

          const histMantPayload = {
            ...rawPayload,
            planta_id: Number(rawPayload.planta_id),
            responsable_id: Number(rawPayload.responsable_id),
          };
          const histMantCL = await historial_mantenimientoService.crearHistMant(histMantPayload);
          if (histMantCL) {
            const log: LogsDto = {
              usuario: usuarioIniciado.value.username + ' ' +
                usuarioIniciado.value.nombres + ' ' +
                usuarioIniciado.value.apellidos,
              accion: 'MANTENIMIENTO A PLANTA EN CORTO PLAZO',
              modulo: 'Mantenimientos',
              descripcion: `El usuario ${usuarioIniciado.value.nombres + ' ' +
                usuarioIniciado.value.apellidos} con código ${usuarioIniciado.value.username}, dió mantenimiento
                a la planta ${cr_plF.planta_id.numero_trazabilidad} en corto plazo`
            }
            await logsService.crearLog(log);
          }
        }
        break;
      case Protocolos.crecimiento_minimo:
        const cr_minF = crMins.value.find((crMin) => crMin.planta_id.id_dato === mantenimiento.value.planta_id)
        const responseCrM = await crMinService.mantenimientoCrMin(cr_minF.id_cr_min, { siguiente_inspeccion: mantenimiento.value.siguiente_fecha, ultima_inspeccion: new Date() })
        if (responseCrM) {
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          const { siguiente_fecha, ...rawPayload } = mantenimiento.value;

          const histMantPayload = {
            ...rawPayload,
            planta_id: Number(rawPayload.planta_id),
            responsable_id: Number(rawPayload.responsable_id),
          };
          const histMantCrM = await historial_mantenimientoService.crearHistMant(histMantPayload);
          if (histMantCrM) {
            const log: LogsDto = {
              usuario: usuarioIniciado.value.username + ' ' +
                usuarioIniciado.value.nombres + ' ' +
                usuarioIniciado.value.apellidos,
              accion: 'MANTENIMIENTO A PLANTA EN CRECIMIENTO MÍNIMO',
              modulo: 'Mantenimientos',
              descripcion: `El usuario ${usuarioIniciado.value.nombres + ' ' +
                usuarioIniciado.value.apellidos} con código ${usuarioIniciado.value.username}, dió mantenimiento
                a la planta ${cr_minF.planta_id.numero_trazabilidad} en crecimiento mínimo`
            }
            await logsService.crearLog(log);
          }
        }
        break;
      case Protocolos.criopreservacion:
        console.log(criopreservacion.value)
        console.log(mantenimiento.value.planta_id)
        const crioF = criopreservacion.value.find((criop) => criop.planta_id.id_dato === mantenimiento.value.planta_id)
        console.log(crioF);
        const responseCR = await crioService.mantenimientoCriop(crioF.id_criop, { fecha_sig_recuperacion: mantenimiento.value.siguiente_fecha, fecha_ultima_recuperacion: new Date() })
        if (responseCR) {
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          const { siguiente_fecha, ...rawPayload } = mantenimiento.value;

          const histMantPayload = {
            ...rawPayload,
            planta_id: Number(rawPayload.planta_id),
            responsable_id: Number(rawPayload.responsable_id),
          };
          const histMantCr = await historial_mantenimientoService.crearHistMant(histMantPayload);
          if (histMantCr) {
            const log: LogsDto = {
              usuario: usuarioIniciado.value.username + ' ' +
                usuarioIniciado.value.nombres + ' ' +
                usuarioIniciado.value.apellidos,
              accion: 'MANTENIMIENTO A PLANTA EN CRIOPRESERVACIÓN',
              modulo: 'Mantenimientos',
              descripcion: `El usuario ${usuarioIniciado.value.nombres + ' ' +
                usuarioIniciado.value.apellidos} con código ${usuarioIniciado.value.username}, dió mantenimiento
                a la planta ${crioF.planta_id.numero_trazabilidad} en criopreservación`
            }
            await logsService.crearLog(log);
          }
        }
        break;
    }
    // Como simulación, después de enviar:
    localStorage.setItem('operacionExitosa', 'true')
    router.push('/mantenimientos') // ajusta a la ruta correcta
  } catch (error) {
    console.error(error)
  }

}

function blurPlantaId() {
  setTimeout(() => {
    mostrarOpcionesPlantaId.value = false
  }, 200)
}
function blurNombre() {
  setTimeout(() => {
    mostrarOpcionesNombre.value = false
  }, 200)
}


</script>
