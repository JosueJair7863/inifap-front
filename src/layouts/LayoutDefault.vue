<template>
  <div class="flex h-screen">
    <!-- AppSidebar -->
    <AppSidebar />

    <!-- Main content -->
    <div class="flex-1 flex flex-col">
      <!-- AppHeader -->
      <AppHeader />

      <!-- Page content -->
      <main class="overflow-y-auto flex-1 bg-white">
        <!-- Aquí va el container -->
        <div class="container mx-auto p-6">
          <router-view />
        </div>
      </main>
    </div>
  </div>
</template>


<script setup lang="ts">
import AppSidebar from '../components/AppSidebar.vue'
import AppHeader from '../components/AppHeader.vue'
</script>

<style scoped>
/* Puedes agregar estilos personalizados para el layout si es necesario */
</style>
