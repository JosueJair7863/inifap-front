<template>
  <div class="w-64 bg-white border-r border-gray-200 flex flex-col">
    <!-- Logo + texto fijo -->
    <div class="flex flex-col items-center justify-center h-28 border-b border-gray-200 px-2">
      <img :src="inifapLogo" alt="INIFAP logo" class="h-12" />
      <p class="text-xs text-center text-gray-700 font-medium mt-1 leading-tight">
        Centro Nacional de Recursos Genéticos
      </p>
    </div>

    <!-- Navegación -->
    <nav class="mt-4 flex-1 overflow-y-auto">
      <SidebarItem icon="home" label="Inicio" to="/home" />
      <SidebarItem icon="seedling" label="Plantas" to="/plantas" />
      <SidebarItem icon="tools" label="Mantenimiento" to="/mantenimientos" />
      <SidebarItem icon="vials" label="Protocolos" to="/protocolos" />
      <SidebarItem icon="flask" label="Soluciones" to="/soluciones" />
      <SidebarItem icon="vial" label="Reactivos" to="/reactivos" />
      <SidebarItem icon="chart-line" label="Crecimiento mínimo" to="/crecimientomin" />
      <SidebarItem icon="hourglass-half" label="Corto plazo" to="/corto-plazo" />
      <SidebarItem icon="snowflake" label="Criopreservación" to="/criopreservacion" />
      <SidebarItem v-if="rol !== Roles_validos.consulta" icon="map" label="Planograma" to="/planograma" />
      <SidebarItem icon="user" label="Usuarios" to="/Usuarios" />
      <SidebarItem icon="file-alt" label="Reportes" to="/logs" />
      <SidebarItem icon="cog" label="Ajustes" to="/configuracion" />
      <SidebarItem icon="sign-out-alt" label="Cerrar sesión" logout @logout="handleLogout" />
    </nav>
  </div>
</template>

<script setup lang="ts">
import SidebarItem from '../layouts/SidebarItem.vue'
import inifapLogo from '../assets/inifap-logo.png'
import { JwtService } from '../services/jwt.service'
import { useRouter } from 'vue-router'
import { onMounted, ref } from 'vue'
import { Roles_validos } from '../utils/types/enums'

const jwtService = new JwtService()
const rol = ref('');
const router = useRouter()

onMounted(async() => {
  rol.value = await jwtService.getRol()
})

function handleLogout() {
  jwtService.cerrarSesion()
  router.push('/login')
}
</script>

<style>
 .cnrg-text-sdb {
  font-size: 10px;
 }
</style>
