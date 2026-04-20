<template>
  <div v-if="visible"
    class="modal z-50 absolute right-0 mt-2 w-72 bg-white rounded-lg shadow-lg border border-gray-300">
    <div class="modal-content p-4">
      <div class="modal-header flex justify-between items-center border-b pb-2 mb-3">
        <h2 class="font-bold text-gray-800">Perfil de Usuario</h2>
        <button @click="$emit('close')" class="text-gray-600 hover:text-red-600 text-xl font-bold">&times;</button>
      </div>
      <div class="text-center">
        <img :src="fotoPerfil" alt="User avatar" class="w-20 h-20 rounded-full mx-auto" />
        <h3 class="mt-2 text-lg font-semibold text-gray-800">{{ usuarioIniciado.usuario_id.nombres + ' ' +
          usuarioIniciado.usuario_id.apellidos}}</h3>
        <h3 class="mt-2 text-lg font-semibold text-gray-800">{{ usuarioIniciado.usuario_id.username }}</h3>
        <p class="text-gray-400">{{ rol }}</p>
      </div>
      <div class="mt-4 space-y-2">
        <router-link to="/configuracion"
          class="w-full px-4 py-2 text-white bg-blue-500 rounded hover:bg-blue-600 text-center block">
          Configuraciones
        </router-link>

        <button class="w-full px-4 py-2 text-white bg-red-500 rounded hover:bg-red-600" @click="handleLogout">
          Cerrar sesión
        </button>

      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import userImg from '../assets/user.jpg'
import { onMounted, ref } from 'vue'
import { JwtService } from '../services/jwt.service'
import { UsuariosService } from '../services/usuarios.service'
import { Usuario_has_roles } from '../utils/types/types'
import { ImgUsService } from '../services/img-us.service'
import { environment } from '../utils/environment'

const router = useRouter()
const jwtService = new JwtService();
const usuariosService = new UsuariosService(jwtService);
const imgUsService = new ImgUsService(jwtService);
const fotoPerfil = ref(userImg);
const usuarioIniciado = ref<Usuario_has_roles>();
const rol = ref<string>();
onMounted(async () => {
  const id_usuario = Number(jwtService.getSub())
  usuarioIniciado.value = await usuariosService.getUsuarioConRoles(id_usuario);
  const ruta = await imgUsService.getRutaImgPorUs(id_usuario);
  if (ruta) {
    fotoPerfil.value = `${environment.ApiUP}/img-us/${ruta.ruta_img}`;
  } else {
    fotoPerfil.value = userImg;
  }
  rol.value = usuarioIniciado.value.rol_id[0].nombre_rol;
})

function handleLogout() {
  // 1. Elimina el token
  jwtService.cerrarSesion()

  // 2. Redirige al login
  router.push('/login')
}

defineProps({
  visible: Boolean
})
</script>

<style scoped>
.modal {
  display: block;
}
</style>
