<template>
  <div class="w-full h-full bg-white p-6">
    <h1 class="text-3xl font-bold text-green-600 mb-6">
      Asignar Reactivos a Solución
    </h1>

    <div v-if="loading" class="text-gray-500">Cargando reactivos...</div>
    <div v-else-if="reactivos.length === 0" class="text-gray-500">No hay reactivos disponibles.</div>

    <div v-else class="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
      <div v-for="reactivo in reactivos" :key="reactivo.id_reactivo"
        class="flex items-center border rounded-md p-3 shadow-sm">
        <!-- Checkbox controlado manualmente -->
        <input type="checkbox" :id="'reactivo-' + reactivo.id_reactivo" :checked="!!seleccionados[reactivo.id_reactivo]"
          @change="toggleSeleccion(reactivo.id_reactivo)" class="mr-3" />

        <label :for="'reactivo-' + reactivo.id_reactivo" class="w-64 font-medium">
          {{ reactivo.nombre_reactivo }}
        </label>

        <!-- Input de cantidad solo si está seleccionado -->
        <input v-if="seleccionados[reactivo.id_reactivo]" type="number" min="1" :max="reactivo.cantidad"
          :placeholder="'Cantidad'" v-model="seleccionados[reactivo.id_reactivo].cantidad"
          class="ml-auto w-32 px-2 py-1 border rounded-md" />
      </div>
    </div>

    <!-- Botones de acción -->
    <div class="mt-6 flex justify-end gap-2">
      <button @click="cancelar" class="px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400">
        Cancelar
      </button>
      <button @click="guardarAsignacion" class="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
        Guardar
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { Reactivos, Soluciones_con_reactivos } from '../utils/types/types';
import { JwtService } from '../services/jwt.service';
import { ReactivosService } from '../services/reactivos.service';
import { EstadoReactivo } from '../utils/types/enums';
import { SolucionesService } from '../services/soluciones.service';

const jwtService = new JwtService();
const reactivosService = new ReactivosService(jwtService);
const solucionesService = new SolucionesService(jwtService);

const route = useRoute();
const router = useRouter();

const id_solucion = ref<number>(0);
const solucion = ref<Soluciones_con_reactivos>()
const reactivos = ref<Reactivos[]>([]);
const loading = ref(true);

// Estructura: { [id_reactivo]: { cantidad: 'valor' } }
const seleccionados = ref<Record<number, { cantidad: string }>>({});

onMounted(async () => {
  try {
    if (route.params.id_solucion) {
      const rawId = route.params.id_solucion;
      const idStr = Array.isArray(rawId) ? rawId.join('') : rawId;
      id_solucion.value = Number(idStr);
      solucion.value = await solucionesService.getSolucionConReactivos(id_solucion.value);
    }

    reactivos.value = await reactivosService.getReactivos();
    reactivos.value = filtrarReactivosNoAgotados(reactivos.value);

    // Si estamos en modo edición, pre-llenamos `seleccionados`
    if (solucion.value) {
      // solucion.value.reactivo_id  es Reactivos[]
      // solucion.value.cantidades_utilizadas es number[]
      solucion.value.reactivo_id.forEach((r, idx) => {
        const cantidad = solucion.value!.cantidades_utilizadas[idx];
        // Guarda como string para v-model
        seleccionados.value[r.id_reactivo] = { cantidad: String(cantidad) };
      });
    }
  } catch (error) {
    console.error('Error al obtener reactivos:', error);
  } finally {
    loading.value = false;
  }
});


function toggleSeleccion(id: number) {
  if (seleccionados.value[id]) {
    // Si ya estaba seleccionado, lo quitamos
    delete seleccionados.value[id];
  } else {
    // Si no, lo añadimos con cantidad vacía
    seleccionados.value[id] = { cantidad: '' };
  }
}

function filtrarReactivosNoAgotados(reactivosArr: Reactivos[]) {
  return reactivosArr.filter((r) => r.estado !== EstadoReactivo.inactivo);
}
function guardarAsignacion() {
  const asignaciones = Object.entries(seleccionados.value)
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    .filter(([_, val]) => Number(val.cantidad) > 0)
    .map(([id, val]) => ({
      solucion_id: id_solucion.value,
      reactivo_id: Number(id),
      cantidad_utilizada: Number(val.cantidad)
    }));

  if (asignaciones.length === 0) {
    alert('Selecciona al menos un reactivo con una cantidad válida.');
    return;
  }

  // Guardar en localStorage o en un store si usas uno (ej: Pinia o Vuex)
  localStorage.setItem('reactivosAsignados', JSON.stringify(asignaciones));

  console.log('Asignaciones guardadas en localStorage:', asignaciones);
  if (solucion.value) {
    router.push({ name: 'EditarSoluciones', params: { id_solucion: id_solucion.value.toString() } })
  } else {
    // Redirigir a la vista de registro de soluciones
  router.push('/agregar-soluciones');
  }

}

function cancelar() {
  if (route.params.id_solucion) {
    // Para ruta nombrada, los params van en un objeto:
    router.push({
      name: 'EditarSoluciones',
      params: { id_solucion: id_solucion.value.toString() }
    })
  } else {
    router.push({ name: 'AgregarSoluciones' })
  }
}

</script>

<style scoped>
input[type="checkbox"] {
  transform: scale(1.2);
}
</style>
