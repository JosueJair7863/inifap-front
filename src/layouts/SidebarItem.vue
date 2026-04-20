<template>
  <div>
    <!-- Enlace normal con router-link -->
    <router-link
      v-if="!logout"
      :to="to"
      class="flex items-center px-4 py-3 hover:bg-green-100 hover:text-green-600 text-lg"
      :class="{'text-green-600 bg-green-100': $route.path === to}"
    >
      <i :class="`fas fa-${icon} w-8`"></i>
      <span class="ml-3">{{ label }}</span>
    </router-link>

    <!-- Botón para acciones como logout -->
    <button
      v-else
      class="w-full text-left flex items-center px-4 py-3 hover:bg-green-100 hover:text-green-600 text-lg"
      @click="$emit('logout')"
    >
      <i :class="`fas fa-${icon} w-8`"></i>
      <span class="ml-3">{{ label }}</span>
    </button>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  icon: string
  label: string
  to?: string
  logout?: boolean
}>()

defineEmits(['logout'])
</script>

<style scoped>
/* Puedes agregar estilos específicos aquí si es necesario */
</style>
