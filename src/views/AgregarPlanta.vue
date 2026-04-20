<template>
  <div class="w-full h-full bg-white">
    <h1 class="text-4xl font-bold text-green-600 mb-10">Registro de planta</h1>
    <form @submit.prevent="guardarPlanta">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
        <!-- Columna izquierda -->
        <div>
          <label for="numeroTrazabilidad" class="block text-lg font-medium text-gray-700">Número de trazabilidad</label>
          <input v-model="planta.numero_trazabilidad" type="text" id="numero_trazabilidad"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50" />
          <p v-if="errores.numero_trazabilidad" class="text-red-500 text-sm mt-1">{{ errores.numero_trazabilidad }}</p>

          <label for="etiqueta" class="block text-lg font-medium text-gray-700 mt-4">Etiqueta</label>
          <input v-model="planta.etiqueta" type="text" id="etiqueta"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50" />

          <label for="numeroPrevioCNRG" class="block text-lg font-medium text-gray-700 mt-4">Número previo CNRG</label>
          <input v-model="planta.numero_previo_CNRG" type="text" id="numero_previo_CNRG"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50" />

          <label for="familia" class="block text-lg font-medium text-gray-700 mt-4">Familia</label>
          <input v-model="planta.familia" type="text" id="familia"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50" />
          <p v-if="errores.familia" class="text-red-500 text-sm mt-1">{{ errores.familia }}</p>

          <label for="genero" class="block text-lg font-medium text-gray-700 mt-4">Género</label>
          <input v-model="planta.genero" type="text" id="genero"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50" />

          <label for="especie" class="block text-lg font-medium text-gray-700 mt-4">Especie</label>
          <input v-model="planta.especie" type="text" id="especie"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50" />
          <p v-if="errores.especie" class="text-red-500 text-sm mt-1">{{ errores.especie }}</p>

          <label for="subespecie" class="block text-lg font-medium text-gray-700 mt-4">Subespecie</label>
          <input v-model="planta.subespecie" type="text" id="subespecie"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50" />

          <label for="variedad" class="block text-lg font-medium text-gray-700 mt-4">Variedad</label>
          <input v-model="planta.variedad" type="text" id="variedad"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50" />

          <label for="raza" class="block text-lg font-medium text-gray-700 mt-4">Raza</label>
          <input v-model="planta.raza" type="text" id="raza"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50" />

          <label for="madre" class="block text-lg font-medium text-gray-700 mt-4">Madre</label>
          <input v-model="planta.madre" type="text" id="madre"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50" />

          <label for="padre" class="block text-lg font-medium text-gray-700 mt-4">Padre</label>
          <input v-model="planta.padre" type="text" id="padre"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50" />
        </div>

        <!-- Columna enmedio -->
        <div>
          <label for="nombreComun" class="block text-lg font-medium text-gray-700 mt-4">Nombre común</label>
          <input v-model="planta.nombre_comun" type="text" id="nombre_comun"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50" />

          <label for="nombreCientifico" class="block text-lg font-medium text-gray-700 mt-4">Nombre científico</label>
          <input v-model="planta.nombre_cientifico" type="text" id="nombre_cientifico"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50" />
          <p v-if="errores.nombre_cientifico" class="text-red-500 text-sm mt-1">{{ errores.nombre_cientifico }}</p>

          <label class="block text-lg font-medium text-gray-700">Latitud</label>
          <input v-model.number="planta.latitud" type="number" step="any"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50" />

          <label class="block text-lg font-medium text-gray-700">Longitud</label>
          <input v-model.number="planta.longitud" type="number" step="any"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50" />

          <label class="block text-lg font-medium text-gray-700">Localidad</label>
          <input v-model="planta.localidad" type="text"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50" />

          <label class="block text-lg font-medium text-gray-700">Municipio</label>
          <input v-model="planta.municipio" type="text"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50" />

          <label class="block text-lg font-medium text-gray-700">Estado</label>
          <input v-model="planta.estado" type="text"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50" />

          <label class="block text-lg font-medium text-gray-700">País</label>
          <input v-model="planta.pais" type="text"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50" />

          <label class="block text-lg font-medium text-gray-700">Colector</label>
          <input v-model="planta.colector" type="text"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50" />

          <label class="block text-lg font-medium text-gray-700">Fecha de colecta</label>
          <input v-model="planta.fecha_colecta" type="date"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50" />

          <label class="block text-lg font-medium text-gray-700">Tipo de muestra</label>
          <select v-model="planta.tipo_muestra"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50">
            <option disabled value="">Seleccione</option>
            <option value="Semilla">Semilla</option>
            <option value="Tejido">Tejido</option>
            <option value="Fruto">Fruto</option>
          </select>
          <p v-if="errores.tipo_muestra" class="text-red-500 text-sm mt-1">{{ errores.tipo_muestra }}</p>

          <label class="block text-lg font-medium text-gray-700">Unidad</label>
          <input v-model="planta.unidad" type="text"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50" />

          <label class="block text-lg font-medium text-gray-700">Cantidad</label>
          <input v-model="planta.cantidad" type="number"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50" />
          <p v-if="errores.cantidad" class="text-red-500 text-sm mt-1">{{ errores.cantidad }}</p>
        </div>

        <!--Columna derecha-->
        <div>
          <label class="block text-lg font-medium text-gray-700">Viabilidad</label>
          <input v-model="planta.viabilidad" type="text"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50" />

          <label class="block text-lg font-medium text-gray-700">Fecha de recepción</label>
          <input v-model="planta.fecha_recepcion" type="date"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50" />

          <label class="block text-lg font-medium text-gray-700">Ingreso a colección</label>
          <select v-model="planta.ingreso_coleccion"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50">
            <option disabled value="">Seleccione</option>
            <option :value="true">Sí</option>
            <option :value="false">No</option>
          </select>

          <label v-if="planta.ingreso_coleccion === true" class="block text-lg font-medium text-gray-700">Fecha ingreso colección</label>
          <input v-if="planta.ingreso_coleccion === true" v-model="planta.fecha_ingreso_coleccion" type="date"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50" />

          <label class="block text-lg font-medium text-gray-700">Observaciones</label>
          <textarea v-model="planta.observaciones"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
            rows="2"></textarea>

          <label class="block text-lg font-medium text-gray-700">Caracterización</label>
          <textarea v-model="planta.caracterizacion"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
            rows="2"></textarea>

          <label class="block text-lg font-medium text-gray-700">Esquema de depósito</label>
          <input v-model="planta.esquema_deposito" type="text"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50" />

          <label class="block text-lg font-medium text-gray-700">Subsistema</label>
          <select v-model="planta.subsistema"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50">
            <option disabled value="">Seleccione</option>
            <option :value="SubsistemaEnum.agricola">Agrícola</option>
            <option :value="SubsistemaEnum.forestal">Forestal</option>
            <option :value="SubsistemaEnum.silvestre">Silvestre</option>
          </select>

          <label class="block text-lg font-medium text-gray-700">Grado de peligro (Red List)</label>
          <select v-model="planta.grado_peligro_red_list"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50">
            <option disabled value="">Seleccione</option>
            <option :value="Grado_peligro_red_list.en_peligro">En peligro</option>
            <option :value="Grado_peligro_red_list.vulnerable">Vulnerable</option>
            <option :value="Grado_peligro_red_list.casi_amenazado">Casi amenazado</option>
            <option :value="Grado_peligro_red_list.no_evaluado">No evaluado</option>
          </select>

          <label class="block text-lg font-medium text-gray-700">Grado de peligro (NOM-059)</label>
          <select v-model="planta.grado_peligro_nom059"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50">
            <option disabled value="">Seleccione</option>
            <option :value="Grado_peligro_nom059.peligro">Peligro de extinción</option>
            <option :value="Grado_peligro_nom059.amenazado">Amenazado</option>
            <option :value="Grado_peligro_nom059.prot_esp">Sujeto a protección especial</option>
            <option :value="Grado_peligro_nom059.no_evaluado">No evaluado</option>
          </select>

          <label class="block text-lg font-medium text-gray-700">Uso</label>
          <select v-model="planta.uso"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50">
            <option disabled value="">Seleccione</option>
            <option :value="UsosEnum.alimento">Alimento</option>
            <option :value="UsosEnum.destilado">Destilado</option>
            <option :value="UsosEnum.medicinal">Medicinal</option>
            <option :value="UsosEnum.ornamental">Ornamental</option>
            <option :value="UsosEnum.otro">Otro</option>
          </select>
          <p v-if="errores.uso" class="text-red-500 text-sm mt-1">{{ errores.uso }}</p>

          <label class="block text-lg font-medium text-gray-700">Proyecto asociado</label>
          <input v-model="planta.proyecto_asociado" type="text"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50" />
        </div>
      </div>

      <div class="flex justify-end space-x-4">
        <button type="button" @click="cancelar"
          class="px-8 py-3 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500">
          Cancelar
        </button>
        <button type="submit"
          class="px-8 py-3 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500">
          Guardar
        </button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { LogsService } from '../services/logs.service'
import { DatosPasaporteService } from '../services/datos_pasaporte.service'
import { JwtService } from '../services/jwt.service'
import { Datos_pasaporteDTO, LogsDto } from '../utils/types/dtos'
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { Datos_pasaporte, Usuarios, } from '../utils/types/types'
import { UsuariosService } from '../services/usuarios.service'
import { Grado_peligro_nom059, Grado_peligro_red_list, SubsistemaEnum, UsosEnum } from '../utils/types/enums'

const router = useRouter()
const jwtService = new JwtService();
const datosPasaporteService = new DatosPasaporteService(jwtService);
const logsService = new LogsService(jwtService);
const usuariosService = new UsuariosService(jwtService);
const usuarioIniciado = ref<Usuarios>()//Usuario que inició sesión
const cancelar = () => router.back()
const plantas = ref<Datos_pasaporte[]>([]);
const planta = ref<Datos_pasaporteDTO>({
  numero_trazabilidad: '',
  etiqueta: '',
  numero_previo_CNRG: '',
  familia: '',
  genero: '',
  especie: '',
  subespecie: '',
  variedad: '',
  raza: '',
  madre: '',
  padre: '',
  nombre_comun: '',
  nombre_cientifico: '',
  localidad: '',
  latitud: 0,
  longitud: 0,
  municipio: '',
  estado: '',
  pais: '',
  colector: '',
  fecha_colecta: new Date(),
  tipo_muestra: '',
  unidad: '',
  cantidad: 0,
  viabilidad: '',
  ingreso_coleccion: false,
  fecha_ingreso_coleccion: new Date(),
  fecha_recepcion: new Date(),
  observaciones: '',
  caracterizacion: '',
  esquema_deposito: '',
  subsistema: '',
  grado_peligro_red_list: undefined,
  grado_peligro_nom059: undefined,
  uso: '',
  proyecto_asociado: '',
})


const errores = ref<Partial<Record<keyof Datos_pasaporteDTO, string>>>({})



onMounted(async () => {
  const id: number = Number(await jwtService.getSub());
  usuarioIniciado.value = await usuariosService.getUsuarioPorID(id);
  plantas.value = await datosPasaporteService.getDatosPasaporte();
})
const errorCantidad = ref({ cantidad: '' });

function validarFormulario() {
  errores.value = {}; // Limpia errores anteriores

  if (!planta.value.numero_trazabilidad) {
    errores.value.numero_trazabilidad = 'Este campo es obligatorio.';
  }

  if (!planta.value.familia) errores.value.familia = 'Este campo es obligatorio.';
  if (!planta.value.especie) errores.value.especie = 'Este campo es obligatorio.';
  if (!planta.value.nombre_cientifico) errores.value.nombre_cientifico = 'Este campo es obligatorio.';
  if (!planta.value.tipo_muestra) errores.value.tipo_muestra = 'Seleccione una opción válida.';
  if (!planta.value.uso) errores.value.uso = 'Seleccione una opción válida.';
  if (!planta.value.cantidad || planta.value.cantidad <= 0) {
    errorCantidad.value.cantidad = 'Debe ser mayor a 0.';
  }

  // Validación de número de trazabilidad duplicado
  const yaExiste = plantas.value.some(
    pl => pl.numero_trazabilidad === planta.value.numero_trazabilidad
  );

  if (yaExiste) {
    errores.value.numero_trazabilidad = 'El número de trazabilidad ya existe.';
    return false;
  }

  return Object.keys(errores.value).length === 0;
}


async function guardarPlanta() {
  if (!validarFormulario()) {
    console.warn('Formulario inválido', errores.value)
    return
  } else {
    const response: Datos_pasaporte = await datosPasaporteService.crearDatoPasaporte(planta.value);
    if (response) {
      console.log('Planta registrada: ', response);
      const log: LogsDto = {
        usuario: usuarioIniciado.value.username + ' ' +
          usuarioIniciado.value.nombres + ' ' +
          usuarioIniciado.value.apellidos,
        accion: 'CREAR DATO PASAPORTE',
        modulo: 'Plantas (Datos pasaporte)',
        descripcion: `El usuario ${usuarioIniciado.value.nombres + ' ' +
          usuarioIniciado.value.apellidos} con código ${usuarioIniciado.value.username},
        creó la planta ${response.nombre_comun} con número de trazabilidad de ${response.numero_trazabilidad}`
      }
      await logsService.crearLog(log);
      //reinicia el formulario
      planta.value = {
        numero_trazabilidad: '',
        etiqueta: '',
        numero_previo_CNRG: '',
        familia: '',
        genero: '',
        especie: '',
        subespecie: '',
        variedad: '',
        raza: '',
        madre: '',
        padre: '',
        nombre_comun: '',
        nombre_cientifico: '',
        localidad: '',
        latitud: 0,
        longitud: 0,
        municipio: '',
        estado: '',
        pais: '',
        colector: '',
        fecha_colecta: undefined,
        tipo_muestra: '',
        unidad: '',
        cantidad: 0,
        viabilidad: '',
        ingreso_coleccion: false,
        fecha_ingreso_coleccion: undefined,
        fecha_recepcion: undefined,
        observaciones: '',
        caracterizacion: '',
        esquema_deposito: '',
        subsistema: '',
        grado_peligro_red_list: undefined,
        grado_peligro_nom059: undefined,
        uso: '',
        proyecto_asociado: '',
      }
    }

  }
  console.log('Planta registrada:', planta.value)

  // Guardar estado para animación
  localStorage.setItem('operacionExitosa', 'true');

  // Redirigir a la vista que quieras (por ejemplo, /plantas o /listar-plantas)
  router.push('/plantas');
}


</script>
