<template>
  <div class="bg-gray-100 flex items-center justify-center min-h-screen">
    <div
      class="bg-white rounded-lg shadow-lg p-16 flex flex-col md:flex-row items-center justify-center w-full max-w-7xl h-[800px]">
      <div class="flex flex-1 items-center justify-center p-8">
        <img :src="inifapLogoCompleto" alt="Logo INIFAP" width="400" height="200" />
      </div>
      <div class="flex flex-1 items-center justify-center p-8">
        <div class="max-w-lg w-full">
          <h2 class="text-3xl font-bold mb-6">Sistema de Gestión de Conservación</h2>
          <p class="mb-8 text-lg">Por favor, inicia sesión para acceder a la plataforma.</p>

          <!-- Mostrar mensajes de error aquí -->
          <div v-if="errorMessage" class="bg-[#cb2500] text-white text-center p-3 rounded-lg shadow-md mb-4">
            {{ errorMessage }}
          </div>

          <form @submit.prevent="handleLogin">
            <div class="mb-6">
              <label for="username" class="block text-sm font-medium text-gray-700">Usuario</label>
              <input v-model="username" id="username" name="username" type="text" placeholder="Ingresa tu usuario"
                class="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-base" />
            </div>
            <div class="mb-8">
              <label for="password" class="block text-sm font-medium text-gray-700">Contraseña</label>
              <input v-model="password" id="password" name="password" type="password"
                placeholder="Ingresa tu contraseña"
                class="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-base" />
            </div>
            <button type="submit"
              class="w-full bg-green-600 text-white py-3 px-4 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500">
              Iniciar sesión
            </button>
          </form>
          <p class="mt-8 text-center text-gray-500 text-sm">© 2025 ALL RIGHTS RESERVED</p>
        </div>
      </div>
    </div>
  </div>


</template>

<script setup lang="ts">
import { ref } from 'vue';
import { AuthService } from '../services/auth.service';
import { JwtService } from '../services/jwt.service';
import { onBeforeUnmount } from 'vue';
import axios from 'axios';
import { useRouter } from 'vue-router';
import inifapLogoCompleto from '@/assets/inifap-logocompleto.png'

const router = useRouter();
let errorTimeout: ReturnType<typeof setTimeout> | null = null;
const errorMessage = ref<string>('');
const authService = new AuthService(axios);
const jwtService = new JwtService();
const username = ref('');
const password = ref('');


const handleLogin = async () => {
  if (errorTimeout) clearTimeout(errorTimeout);
  errorMessage.value = ''
  try {
    const response = await authService.Login({
      username: username.value,
      password: password.value
    });

    if (await response === true) {
      // Ya se guardó el token internamente, ahora decodificamos para guardar info útil
      await jwtService.getInfo();
      await jwtService.getToken()

      // Luego redirigimos a /home
      router.push({ name: 'Home' });
    } else {
      errorMessage.value = 'Usuario o contraseña incorrectos.';
      errorTimeout = setTimeout(() => {
        errorMessage .value= '';
      }, 3000);
    }
  } catch (error) {
    console.error('Error en login:', error);
    errorMessage.value = 'Usuario o contraseña incorrectos, intenta de nuevo.';
    setTimeout(() => (errorMessage.value = ''), 3000)
  }
};


onBeforeUnmount(() => {
  // Limpieza del timeout si el componente se desmonta
  if (errorTimeout) {
    clearTimeout(errorTimeout);
  }
});
</script>
