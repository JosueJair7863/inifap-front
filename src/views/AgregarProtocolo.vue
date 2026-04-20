
<template>
  <div class="w-full h-full bg-white p-8">
    <h1 class="text-4xl font-bold text-green-600 mb-10">Agregar Protocolo</h1>
    <form @submit.prevent="handleSubmit">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">

        <div>
          <label for="plantaid" class="block text-lg font-medium text-gray-700">Planta ID</label>
          <input v-model="formData.plantaid" type="text" id="plantaid" placeholder="ID de la planta"
            class="mt-2 block w-full rounded-md border border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50">
        </div>

        <div>
          <label for="nombre" class="block text-lg font-medium text-gray-700">Nombre</label>
          <input v-model="formData.nombre" type="text" id="nombre" placeholder="Nombre del protocolo"
            class="mt-2 block w-full rounded-md border border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50">
        </div>

        <div>
          <label for="pcortoplazo" class="block text-lg font-medium text-gray-700">Protocolo a corto plazo</label>
          <input v-model="formData.pcortoplazo" type="text" id="pcortoplazo" placeholder="Sí / No"
            class="mt-2 block w-full rounded-md border border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50">
        </div>

        <div>
          <label for="crecimientomin" class="block text-lg font-medium text-gray-700">Crecimiento mínimo</label>
          <input v-model="formData.crecimientomin" type="text" id="crecimientomin" placeholder="Sí / No"
            class="mt-2 block w-full rounded-md border border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50">
        </div>

        <div>
          <label for="criopreservacion" class="block text-lg font-medium text-gray-700">Criopreservación</label>
          <input v-model="formData.criopreservacion" type="text" id="criopreservacion" placeholder="Sí / No"
            class="mt-2 block w-full rounded-md border border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50">
        </div>

        <div>
          <label for="duplicado" class="block text-lg font-medium text-gray-700">Duplicado</label>
          <input v-model="formData.duplicado" type="text" id="duplicado" placeholder="Sí / No"
            class="mt-2 block w-full rounded-md border border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50">
        </div>

        <div>
          <label for="ubicacion" class="block text-lg font-medium text-gray-700">Ubicación</label>
          <input v-model="formData.ubicacion" type="text" id="ubicacion" placeholder="Ubicación del protocolo"
            class="mt-2 block w-full rounded-md border border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50">
        </div>

      </div>

      <div class="flex justify-end space-x-4">
        <button type="button" @click="goBack" class="px-8 py-3 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500">Cancelar</button>
        <button type="submit"
          class="px-8 py-3 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500">Guardar</button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router';

const router = useRouter();

function goBack() {
  router.back();
}

const formData = ref({
  plantaid: '',
  nombre: '',
  pcortoplazo: '',
  crecimientomin: '',
  criopreservacion: '',
  duplicado: '',
  ubicacion: ''
})

function handleSubmit() {
  console.log('Protocolo registrado:', formData.value)
  alert('Protocolo registrado correctamente')
}
</script>
