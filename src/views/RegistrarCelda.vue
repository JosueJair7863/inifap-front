<template>
  <div class="w-full h-full bg-white p-8">
    <h1 class="text-4xl font-bold text-green-600 mb-10">Registrar nueva celda</h1>
    <form @submit.prevent="handleSubmit">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
        <div>
          <label class="block text-lg font-medium text-gray-700 mt-4">Cuarto</label>
          <select v-model="celda.cuarto"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
            required>
            <option disabled value="">Seleccione</option>
            <option value="C1">Cuarto 1</option>
            <option value="C2">Cuarto 2</option>
            <option value="C3">Cuarto 3</option>
            <option value="C4">Cuarto 4</option>
          </select>
        </div>
        <div>
          <label class="block text-lg font-medium text-gray-700 mt-4">Anaquel</label>
          <select v-model="celda.anaquel"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
            required>
            <option disabled value="">Seleccione</option>
            <option value="A1">Anaquel 1</option>
            <option value="A2">Anaquel 2</option>
            <option value="A3">Anaquel 3</option>
            <option value="A4">Anaquel 4</option>
          </select>
        </div>
        <div>
          <label class="block text-lg font-medium text-gray-700 mt-4">Sector</label>
          <select v-model="celda.sector"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
            required>
            <option disabled value="">Seleccione</option>
            <option value="SA">Sector A</option>
            <option value="SB">Sector B</option>
            <option value="SC">Sector C</option>
            <option value="SD">Sector D</option>
          </select>
        </div>
        <div>
          <label class="block text-lg font-medium text-gray-700 mt-4">Fila</label>
          <select v-model="celda.fila"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
            required>
            <option disabled value="">Seleccione</option>
            <option value="N1">Fila 1</option>
            <option value="N2">Fila 2</option>
            <option value="N3">Fila 3</option>
            <option value="N4">Fila 4</option>
            <option value="N5">Fila 5</option>
            <option value="N6">Fila 6</option>
          </select>
        </div>
        <div>
          <label class="block text-lg font-medium text-gray-700 mt-4">No. celda</label>
          <select v-model="celda.no_celda"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50"
            required>
            <option disabled value="">Seleccione</option>
            <option value="G1">No. celda 1</option>
            <option value="G2">No. celda 2</option>
            <option value="G3">No. celda 3</option>
            <option value="G4">No. celda 4</option>
            <option value="G5">No. celda 5</option>
            <option value="G6">No. celda 6</option>
          </select>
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
import { LogsDto, PlanogramaDTO } from '../utils/types/dtos';
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router';
import { UsuariosService } from '../services/usuarios.service';
import { PlanogramaService } from '../services/planograma.service';
import { Planograma, Usuarios } from '../utils/types/types';
import { LogsService } from '../services/logs.service';

const router = useRouter();
const jwtService = new JwtService();
const usuariosService = new UsuariosService(jwtService);
const planogramaService = new PlanogramaService(jwtService);
const logsService = new LogsService(jwtService);

const usuarioIniciado = ref<Usuarios>();
function goBack() {
  router.back();
}
const celda = ref<PlanogramaDTO>({
  cuarto: '',
  anaquel: '',
  sector: '',
  fila: '',
  no_celda: ''
})
const celdas = ref<Planograma[]>([])
onMounted(async () => {
  const id_usuario: number = Number(jwtService.getSub());
  usuarioIniciado.value = await usuariosService.getUsuarioPorID(id_usuario);

  celdas.value = await planogramaService.getCeldasPlanograma();
})
async function handleSubmit() {
  console.log('Solucion registrada:', celda.value)
  if (celda.value.cuarto !== '' &&
    celda.value.anaquel !== '' &&
    celda.value.sector !== '' &&
    celda.value.fila !== '' &&
    celda.value.no_celda !== '') {
    const celdaRegistrar = `${celda.value.cuarto}${celda.value.anaquel}${celda.value.fila}${celda.value.sector}${celda.value.no_celda}`;

    // Verificamos si la celda ya existe
    const yaExiste = celdas.value.some(c => c.no_celda === celdaRegistrar);

    if (yaExiste) {
      alert(`La celda "${celdaRegistrar}" ya existe en el planograma.`);
      return;
    }

    try {
      const body: PlanogramaDTO = {
        cuarto: celda.value.cuarto,
        anaquel: celda.value.anaquel,
        sector: celda.value.sector,
        no_celda: celdaRegistrar,
        fila: celda.value.fila,
      }
      const celdaRegistrada = await planogramaService.crCeldasPlanograma(body);
      if (celdaRegistrada) {
        const log: LogsDto = {
          usuario: usuarioIniciado.value.username + ' ' +
            usuarioIniciado.value.nombres + ' ' +
            usuarioIniciado.value.apellidos,
          accion: 'AGREGAR CELDA A PLANOGRAMA',
          modulo: 'Planograma',
          descripcion: `El usuario ${usuarioIniciado.value.nombres + ' ' +
            usuarioIniciado.value.apellidos} con código ${usuarioIniciado.value.username},
        agregó la celda ${celdaRegistrada.no_celda} en el planograma`
        }
        await logsService.crearLog(log);
        localStorage.setItem('operacionExitosa', 'true');
        router.push('/planograma');
      }
    } catch (error) {
      console.error(error);
    }
  }

}


</script>
