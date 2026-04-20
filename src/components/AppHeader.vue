<template>
  <div class="flex justify-end items-center space-x-6 text-base border-b border-gray-200 pb-2 mb-2 mt-10">
    <button class="text-gray-600 hover:text-green-600 focus:outline-none">
      <i class="fas fa-cog icon-hover" @click="redirectToConfig"></i>
    </button>
    <div class="relative">
      <button @click="toggleModal('notificationsModal')"
        class="text-gray-600 hover:text-green-600 focus:outline-none notification-icon">
        <i class="fas fa-bell icon-hover"></i>
        <span class="unread-indicator" v-if="hasUnread"></span>
      </button>
      <NotificationsModal :visible="activeModal === 'notificationsModal'" @updateCount="notificationCount = $event"
        @close="closeModal" />

    </div>
    <div class="relative">
      <button @click="toggleModal('profileModal')"
        class="flex items-center space-x-3 text-gray-600 hover:text-green-600 focus:outline-none">
        <div class="flex flex-col items-center" v-if="usuarioIniciado">
          <span>{{ usuarioIniciado.usuario_id.nombres }}</span>
          <span class="text-gray-400">{{ rol }}</span>
        </div>
        <img class="w-10 h-10 rounded-full" :src="fotoPerfil" alt="avatar" />
      </button>
      <ProfileModal :visible="activeModal === 'profileModal'" @close="closeModal" />
    </div>
  </div>
</template>


<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import NotificationsModal from './NotificationsModal.vue'
import ProfileModal from './ProfileModal.vue'
import userImg from '@/assets/user.jpg'
import { Usuario_has_roles } from '../utils/types/types'
import { JwtService } from '../services/jwt.service'
import { UsuariosService } from '../services/usuarios.service'
import { ImgUsService } from '../services/img-us.service'
import { environment } from '../utils/environment'
import { useRouter } from 'vue-router'

const router = useRouter()
const activeModal = ref(null)
const jwtService = new JwtService();
const usuariosService = new UsuariosService(jwtService);
const imgUsService = new ImgUsService(jwtService);

const usuarioIniciado = ref<Usuario_has_roles>();
const rol = ref<string>();

const fotoPerfil = ref(userImg);

const notificationCount = ref(0)

const hasUnread = computed(() => notificationCount.value > 0)
onMounted(async () => {
  const id_usuario: number = await Number(jwtService.getSub());

  usuarioIniciado.value = await usuariosService.getUsuarioConRoles(id_usuario);
  const ruta = await imgUsService.getRutaImgPorUs(id_usuario);
  if (ruta) {
    fotoPerfil.value = `${environment.ApiUP}/img-us/${ruta.ruta_img}`;
  } else {
    fotoPerfil.value = userImg;
  }
  rol.value = await jwtService.getRol();
})

function redirectToConfig() {
  router.push({ name: 'ConfiguracionPerfil' })
}

function toggleModal(modalName) {
  activeModal.value = activeModal.value === modalName ? null : modalName
}

function closeModal() {
  activeModal.value = null
}


// Esto se debe conectar con la lógica de Vuex o props más adelante
</script>

<style scoped>
.unread-indicator {
  position: absolute;
  top: -5px;
  right: -5px;
  width: 10px;
  height: 10px;
  background-color: #ef4444;
  border-radius: 50%;
}

.icon-hover {
  cursor: pointer;
  transition: transform 0.2s ease;
}

.icon-hover:hover {
  transform: scale(1.25);
}
</style>
