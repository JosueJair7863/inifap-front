<template>
  <div class="w-full h-full bg-white">
    <h1 class="text-4xl font-bold text-green-600 mb-10">Editar planta</h1>
    <form @submit.prevent="actualizarPlanta">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
        <!-- Columna 1 -->
        <div>
          <label for="numero_trazabilidad" class="block text-lg font-medium text-gray-700">Número de
            trazabilidad</label>
          <input v-model="plantaForm.numero_trazabilidad" id="numero_trazabilidad" class="input" type="text" />
          <p v-if="errores.numero_trazabilidad" class="error-text">{{ errores.numero_trazabilidad }}</p>

          <label class="block text-lg font-medium text-gray-700">Etiqueta</label>
          <input v-model="plantaForm.etiqueta" class="input" type="text" />
          <p v-if="errores.etiqueta" class="error-text">{{ errores.etiqueta }}</p>

          <label class="block text-lg font-medium text-gray-700">Número previo CNRG</label>
          <input v-model="plantaForm.numero_previo_CNRG" class="input" type="text" />
          <p v-if="errores.numero_previo_CNRG" class="error-text">{{ errores.numero_previo_CNRG }}</p>

          <label class="block text-lg font-medium text-gray-700">Familia</label>
          <input v-model="plantaForm.familia" class="input" type="text" />
          <p v-if="errores.familia" class="error-text">{{ errores.familia }}</p>

          <label class="block text-lg font-medium text-gray-700">Género</label>
          <input v-model="plantaForm.genero" class="input" type="text" />
          <p v-if="errores.genero" class="error-text">{{ errores.genero }}</p>

          <label class="block text-lg font-medium text-gray-700">Especie</label>
          <input v-model="plantaForm.especie" class="input" type="text" />
          <p v-if="errores.especie" class="error-text">{{ errores.especie }}</p>

          <label class="block text-lg font-medium text-gray-700">Subespecie</label>
          <input v-model="plantaForm.subespecie" class="input" type="text" />
          <p v-if="errores.subespecie" class="error-text">{{ errores.subespecie }}</p>

          <label class="block text-lg font-medium text-gray-700">Variedad</label>
          <input v-model="plantaForm.variedad" class="input" type="text" />
          <p v-if="errores.variedad" class="error-text">{{ errores.variedad }}</p>

          <label class="block text-lg font-medium text-gray-700">Raza</label>
          <input v-model="plantaForm.raza" class="input" type="text" />
          <p v-if="errores.raza" class="error-text">{{ errores.raza }}</p>

          <label class="block text-lg font-medium text-gray-700">Madre</label>
          <input v-model="plantaForm.madre" class="input" type="text" />
          <p v-if="errores.madre" class="error-text">{{ errores.madre }}</p>

          <label class="block text-lg font-medium text-gray-700">Padre</label>
          <input v-model="plantaForm.padre" class="input" type="text" />
          <p v-if="errores.padre" class="error-text">{{ errores.padre }}</p>
        </div>

        <!-- Columna 2 -->
        <div>
          <label class="block text-lg font-medium text-gray-700">Nombre común</label>
          <input v-model="plantaForm.nombre_comun" class="input" type="text" />
          <p v-if="errores.nombre_comun" class="error-text">{{ errores.nombre_comun }}</p>

          <label class="block text-lg font-medium text-gray-700">Nombre científico</label>
          <input v-model="plantaForm.nombre_cientifico" class="input" type="text" />
          <p v-if="errores.nombre_cientifico" class="error-text">{{ errores.nombre_cientifico }}</p>

          <label class="block text-lg font-medium text-gray-700">Latitud</label>
          <input v-model.number="plantaForm.latitud" class="input" type="number" step="any" />
          <p v-if="errores.latitud" class="error-text">{{ errores.latitud }}</p>

          <label class="block text-lg font-medium text-gray-700">Longitud</label>
          <input v-model.number="plantaForm.longitud" class="input" type="number" step="any" />
          <p v-if="errores.longitud" class="error-text">{{ errores.longitud }}</p>

          <label class="block text-lg font-medium text-gray-700">Localidad</label>
          <input v-model="plantaForm.localidad" class="input" type="text" />
          <p v-if="errores.localidad" class="error-text">{{ errores.localidad }}</p>

          <label class="block text-lg font-medium text-gray-700">Municipio</label>
          <input v-model="plantaForm.municipio" class="input" type="text" />
          <p v-if="errores.municipio" class="error-text">{{ errores.municipio }}</p>

          <label class="block text-lg font-medium text-gray-700">Estado</label>
          <input v-model="plantaForm.estado" class="input" type="text" />
          <p v-if="errores.estado" class="error-text">{{ errores.estado }}</p>

          <label class="block text-lg font-medium text-gray-700">País</label>
          <input v-model="plantaForm.pais" class="input" type="text" />
          <p v-if="errores.pais" class="error-text">{{ errores.pais }}</p>

          <label class="block text-lg font-medium text-gray-700">Colector</label>
          <input v-model="plantaForm.colector" class="input" type="text" />
          <p v-if="errores.colector" class="error-text">{{ errores.colector }}</p>

          <label class="block text-lg font-medium text-gray-700">Fecha de colecta</label>
          <input v-model="plantaForm.fecha_colecta" class="input" type="date" />
          <p v-if="errores.fecha_colecta" class="error-text">{{ errores.fecha_colecta }}</p>

          <label class="block text-lg font-medium text-gray-700">Tipo de muestra</label>
          <select v-model="plantaForm.tipo_muestra" class="input">
            <option disabled value="">Seleccione</option>
            <option value="Semilla">Semilla</option>
            <option value="Tejido">Tejido</option>
            <option value="Fruto">Fruto</option>
          </select>
          <p v-if="errores.tipo_muestra" class="error-text">{{ errores.tipo_muestra }}</p>
        </div>

        <!-- Columna 3 -->
        <div>
          <label class="block text-lg font-medium text-gray-700">Unidad</label>
          <input v-model="plantaForm.unidad" class="input" type="text" />
          <p v-if="errores.unidad" class="error-text">{{ errores.unidad }}</p>

          <label class="block text-lg font-medium text-gray-700">Cantidad</label>
          <input v-model="plantaForm.cantidad" class="input" type="number" />
          <p v-if="errores.cantidad" class="error-text">{{ errores.cantidad }}</p>

          <label class="block text-lg font-medium text-gray-700">Viabilidad</label>
          <input v-model="plantaForm.viabilidad" class="input" type="text" />
          <p v-if="errores.viabilidad" class="error-text">{{ errores.viabilidad }}</p>

          <label class="block text-lg font-medium text-gray-700">Fecha de recepción</label>
          <input v-model="plantaForm.fecha_recepcion" class="input" type="date" />
          <p v-if="errores.fecha_recepcion" class="error-text">{{ errores.fecha_recepcion }}</p>

          <label class="block text-lg font-medium text-gray-700">Ingreso a colección</label>
          <select v-model="plantaForm.ingreso_coleccion" class="input">
            <option disabled value="">Seleccione</option>
            <option :value="true">Sí</option>
            <option :value="false">No</option>
          </select>
          <p v-if="errores.ingreso_coleccion" class="error-text">{{ errores.ingreso_coleccion }}</p>

          <label v-if="plantaForm.ingreso_coleccion === true" class="block text-lg font-medium text-gray-700">Fecha
            ingreso colección</label>
          <input v-if="plantaForm.ingreso_coleccion === true" v-model="plantaForm.fecha_ingreso_coleccion" class="input"
            type="date" />
          <p v-if="errores.fecha_ingreso_coleccion" class="error-text">{{ errores.fecha_ingreso_coleccion }}</p>

          <label class="block text-lg font-medium text-gray-700">Observaciones</label>
          <textarea v-model="plantaForm.observaciones" class="input" rows="2"></textarea>
          <p v-if="errores.observaciones" class="error-text">{{ errores.observaciones }}</p>

          <label class="block text-lg font-medium text-gray-700">Caracterización</label>
          <textarea v-model="plantaForm.caracterizacion" class="input" rows="2"></textarea>
          <p v-if="errores.caracterizacion" class="error-text">{{ errores.caracterizacion }}</p>

          <label class="block text-lg font-medium text-gray-700">Esquema de depósito</label>
          <input v-model="plantaForm.esquema_deposito" class="input" type="text" />
          <p v-if="errores.esquema_deposito" class="error-text">{{ errores.esquema_deposito }}</p>

          <label class="block text-lg font-medium text-gray-700">Subsistema</label>
          <select v-model="plantaForm.subsistema" class="input">
            <option disabled value="">Seleccione</option>
            <option :value="SubsistemaEnum.agricola">Agrícola</option>
            <option :value="SubsistemaEnum.forestal">Forestal</option>
            <option :value="SubsistemaEnum.silvestre">Silvestre</option>
          </select>
          <p v-if="errores.subsistema" class="error-text">{{ errores.subsistema }}</p>

          <label class="block text-lg font-medium text-gray-700">Grado de peligro (Red List)</label>
          <select v-model="plantaForm.grado_peligro_red_list" class="input">
            <option disabled value="">Seleccione</option>
            <option :value="Grado_peligro_red_list.en_peligro">En peligro</option>
            <option :value="Grado_peligro_red_list.vulnerable">Vulnerable</option>
            <option :value="Grado_peligro_red_list.casi_amenazado">Casi amenazado</option>
            <option :value="Grado_peligro_red_list.no_evaluado">No evaluado</option>
          </select>
          <p v-if="errores.grado_peligro_red_list" class="error-text">{{ errores.grado_peligro_red_list }}</p>

          <label class="block text-lg font-medium text-gray-700">Grado de peligro (NOM-059)</label>
          <select v-model="plantaForm.grado_peligro_nom059" class="input">
            <option disabled value="">Seleccione</option>
            <option :value="Grado_peligro_nom059.peligro">Peligro de extinción</option>
            <option :value="Grado_peligro_nom059.amenazado">Amenazado</option>
            <option :value="Grado_peligro_nom059.prot_esp">Sujeto a protección especial</option>
            <option :value="Grado_peligro_nom059.no_evaluado">No evaluado</option>
          </select>
          <p v-if="errores.grado_peligro_nom059" class="error-text">{{ errores.grado_peligro_nom059 }}</p>

          <label class="block text-lg font-medium text-gray-700">Uso</label>
          <select v-model="plantaForm.uso" class="input">
            <option disabled value="">Seleccione</option>
            <option :value="UsosEnum.alimento">Alimento</option>
            <option :value="UsosEnum.destilado">Destilado</option>
            <option :value="UsosEnum.medicinal">Medicinal</option>
            <option :value="UsosEnum.ornamental">Ornamental</option>
            <option :value="UsosEnum.otro">Otro</option>
          </select>
          <p v-if="errores.uso" class="error-text">{{ errores.uso }}</p>

          <label class="block text-lg font-medium text-gray-700">Proyecto asociado</label>
          <input v-model="plantaForm.proyecto_asociado" class="input" type="text" />
          <p v-if="errores.proyecto_asociado" class="error-text">{{ errores.proyecto_asociado }}</p>
        </div>
      </div>

      <div class="flex justify-end space-x-4">
        <button @click="cancelar" type="button"
          class="px-8 py-3 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500">Cancelar</button>
        <button type="submit"
          class="px-8 py-3 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500">
          Actualizar
        </button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { JwtService } from '../services/jwt.service'
import { Datos_pasaporteDTO, LogsDto } from '../utils/types/dtos'
import { ref, onMounted, reactive } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { DatosPasaporteService } from '../services/datos_pasaporte.service'
import { UsuariosService } from '../services/usuarios.service'
import { Usuarios } from '../utils/types/types'
import { LogsService } from '../services/logs.service'
import { Grado_peligro_nom059, Grado_peligro_red_list, SubsistemaEnum, UsosEnum } from '../utils/types/enums'

const router = useRouter()
const route = useRoute()
const cancelar = () => router.back()

const jwtService = new JwtService();
const datosPasaporteService = new DatosPasaporteService(jwtService);
const usuariosService = new UsuariosService(jwtService);
const logsService = new LogsService(jwtService);
let idNum: number = 0;
const plantaForm = reactive<Datos_pasaporteDTO>({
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

const usuarioIniciado = ref<Usuarios>();
const errores = ref<Partial<Record<keyof Datos_pasaporteDTO, string>>>({})

/**
 * Esta función sirve para convertir los registros de fechas
 * en un formato compatible con los inputs de los formularios a editar.
 * @param d fecha la cual se debe cambiar el formato
 */
function formatForDateInput(d: string | Date): string {
  const date = new Date(d);
  return date.toISOString().split('T')[0];
}

onMounted(async () => {

  const rawId = route.params.id_dato;
  const idStr = Array.isArray(rawId) ? rawId.join('') : rawId;
  idNum = parseInt(idStr, 10);

  const planta = await datosPasaporteService.getDatoPasaporte(idNum);
  usuarioIniciado.value = await usuariosService.getUsuarioPorID(Number(jwtService.getSub()));

  Object.assign(plantaForm, {
    numero_trazabilidad: planta.numero_trazabilidad,
    etiqueta: planta.etiqueta,
    numero_previo_CNRG: planta.numero_previo_CNRG,
    familia: planta.familia,
    genero: planta.genero,
    especie: planta.especie,
    subespecie: planta.subespecie,
    variedad: planta.variedad,
    raza: planta.raza,
    madre: planta.madre,
    padre: planta.padre,
    nombre_comun: planta.nombre_comun,
    nombre_cientifico: planta.nombre_cientifico,
    latitud: Number(planta.latitud),
    longitud: Number(planta.longitud),
    municipio: planta.municipio,
    estado: planta.estado,
    pais: planta.pais,
    colector: planta.colector,
    fecha_colecta: formatForDateInput(planta.fecha_colecta),
    tipo_muestra: planta.tipo_muestra,
    unidad: planta.unidad,
    cantidad: Number(planta.cantidad),
    viabilidad: planta.viabilidad,
    fecha_recepcion: formatForDateInput(planta.fecha_recepcion),
    ingreso_coleccion: planta.ingreso_coleccion,
    fecha_ingreso_coleccion: formatForDateInput(planta.fecha_ingreso_coleccion),
    observaciones: planta.observaciones,
    caracterizacion: planta.caracterizacion,
    esquema_deposito: planta.esquema_deposito,
    subsistema: planta.subsistema,
    uso: planta.uso,
    localidad: planta.localidad,
    grado_peligro_red_list: planta.grado_peligro_red_list,
    grado_peligro_nom059: planta.grado_peligro_nom059,
    proyecto_asociado: planta.proyecto_asociado,

  });

});


function validarFormulario() {
  errores.value = {}

  // Campos opcionales que pueden estar vacíos o nulos
  const camposOpcionales: (keyof Datos_pasaporteDTO)[] = [
    'numero_previo_CNRG',
    'subespecie',
    'variedad',
    'raza',
    'madre',
    'padre',
    'observaciones',
    'caracterizacion',
    'proyecto_asociado',
    'localidad',
    'fecha_ingreso_coleccion',
  ]

  for (const campo in plantaForm) {
    if (camposOpcionales.includes(campo as keyof Datos_pasaporteDTO)) continue

    const valor = plantaForm[campo as keyof Datos_pasaporteDTO]

    // Validar cantidad > 0
    if (campo === 'cantidad' && (typeof valor !== 'number' || valor <= 0)) {
      errores.value.cantidad = 'Debe ser un número mayor a 0.'
      continue
    }

    // Validar campos obligatorios: que no estén vacíos, nulos o solo con espacios
    if (
      valor === null ||
      valor === undefined ||
      (typeof valor === 'string' && valor.trim() === '')
    ) {
      errores.value[campo as keyof Datos_pasaporteDTO] = 'Este campo es obligatorio.'
    }
  }

  return Object.keys(errores.value).length === 0
}


async function actualizarPlanta() {
  if (!validarFormulario()) {
    console.warn('Formulario inválido', errores.value)
    return
  }
  else {
    try {
      const response = await datosPasaporteService.upDatoPasaporte(idNum, plantaForm);
      if (response) {
        const log: LogsDto = {
          usuario: usuarioIniciado.value.username + ' ' +
            usuarioIniciado.value.nombres + ' ' +
            usuarioIniciado.value.apellidos,
          accion: 'ACTUALIZAR DATO PASAPORTE',
          modulo: 'Plantas (Datos pasaporte)',
          descripcion: `El usuario ${usuarioIniciado.value.nombres + ' ' +
            usuarioIniciado.value.apellidos} con código ${usuarioIniciado.value.username},
        actualizó la planta ${plantaForm.nombre_comun} con número de trazabilidad de ${plantaForm.numero_trazabilidad}`
        }
        await logsService.crearLog(log);
        console.log('Planta actualizada:', plantaForm);
        localStorage.setItem('operacionExitosa', 'true');
        router.push('/plantas');
      }
    } catch (error) {
      console.error(`Error al intentar actualizar el dato de pasaporte con id ${idNum}:`, error);
      localStorage.setItem('operacionFallida', 'true');
      router.push('/plantas');
    }
  }

}


</script>

<style scoped>
.input {
  @apply mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50;
}

.error-text {
  @apply text-red-500 text-sm mt-1;
}
</style>
