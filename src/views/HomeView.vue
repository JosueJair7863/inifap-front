<template>
  <div class="mt-20 text-center">
    <br>
    <br>

    <h1 class="text-4xl font-bold text-gray-800">
      👋 Bienvenido al Sistema de Conservación de Recursos Genéticos
    </h1>
    <p class="mt-2 text-2xl text-gray-600">
      🌱 Tu trabajo ayuda a preservar el futuro de nuestra biodiversidad.
    </p>

    <div class="mt-10">
      <img
        :src="inifapLogoCompleto"
        alt="INIFAP logo"
        class="mx-auto"
        width="600"
        height="450"
      />

    </div>
  </div>
</template>

<script setup lang="ts">
import inifapLogoCompleto from '@/assets/inifap-logocompleto.png'
</script>
