<template>
  <div v-if="visible"
    class="modal z-50 absolute right-0 mt-2 w-72 bg-white rounded-lg shadow-lg border border-gray-300">
    <div class="modal-content p-4">
      <div class="modal-header flex justify-between items-center border-b pb-2 mb-3">
        <h2 class="font-bold text-gray-800">Notificaciones</h2>
        <button @click="$emit('close')" class="text-gray-600 hover:text-red-600 text-xl font-bold">&times;</button>
      </div>
      <div>
        <div v-for="(notification, index) in notifications" :key="index"
          class="notification border-b pb-2 mb-2 last:border-b-0">
          <strong v-if="notifications.length === 0">Aún no hay notificaciones que atender</strong>
          <div class="font-bold text-gray-800">{{ notification.title }}</div>
          <div class="text-gray-600 text-sm">{{ notification.description }}</div>
          <button class="notification-button mt-2 py-1 px-3 text-sm text-white rounded"
            :class="notification.read ? 'bg-red-500 hover:bg-red-600' : 'bg-blue-500 hover:bg-blue-600'"
            @click="toggleRead(index)">
            {{ notification.read ? 'Marcar como no leído' : 'Marcar como leído' }}
          </button>

        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useSocket } from '../composable/socketIO'
import { EstadoCortoPlazo, EstadoCrio, EstadoCrMin } from '../utils/types/enums'
import { onMounted, ref } from 'vue'
const emit = defineEmits(['updateCount'])
defineProps({ visible: Boolean })

const socketCorto = useSocket('corto-plazo_gt')
const socketCrMin = useSocket('crecimiento-minimo_gt')
const socketCriop = useSocket('criopreservacion_gt')
//Se maneja any debido a que las propiedades de las notificaciones cambian según el tipo
// de protocolo o si es un reactivo. Si deseas saber los tipos de datos: revisa los
// gateways del backend
//eslint-disable-next-line @typescript-eslint/no-explicit-any
const notifications = ref<any[]>([])
const STORAGE_KEY = 'notifications_storage'

function saveNotificationsToLocalStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notifications.value))
}

function loadNotificationsFromLocalStorage() {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored) {
    notifications.value = JSON.parse(stored)
    emit('updateCount', notifications.value.filter(n => !n.read).length)
  }
}

function addNotification(nueva) {
  const exists = notifications.value.some(n =>
    n.title === nueva.title && n.description === nueva.description
  )
  if (!exists) {
    notifications.value.unshift(nueva)
    saveNotificationsToLocalStorage()
    emit('updateCount', notifications.value.filter(n => !n.read).length)
  }
}

onMounted(() => {
  // 1) carga inicial
  loadNotificationsFromLocalStorage()

  // 2) corto plazo
  socketCorto.on('estadoCortoPlazo', payload => {
    if ([EstadoCortoPlazo.prox_mant, EstadoCortoPlazo.sin_mant].includes(payload.nuevoEstado)) {
      addNotification({
        title: `${payload.id_cr_plazo} -> ${payload.nuevoEstado}`,
        description: `La planta ${payload.numero_trazabilidad} está ${payload.nuevoEstado}`,
        read: false
      })
    }
  })

  // 3) crecimiento mínimo
  socketCrMin.on('estadoCrMin', payload => {
    if ([EstadoCrMin.prox_mant, EstadoCrMin.sin_mant].includes(payload.nuevoEstado)) {
      addNotification({
        title: `${payload.id_cr_min} -> ${payload.nuevoEstado}`,
        description: `La planta ${payload.numero_trazabilidad} está ${payload.nuevoEstado}`,
        read: false
      })
    }
  })

  // 4) criopreservación
  socketCriop.on('estadoCriop', payload => {
    if ([EstadoCrio.prox_rec, EstadoCrio.sin_rec].includes(payload.nuevoEstado)) {
      addNotification({
        title: `${payload.id_criop} -> ${payload.nuevoEstado}`,
        description: `La planta ${payload.numero_trazabilidad} está ${payload.nuevoEstado}`,
        read: false
      })
    }
  })
})

// función para marcar leídas
function toggleRead(index) {
  notifications.value.splice(index, 1)
  emit('updateCount', notifications.value.length)
  saveNotificationsToLocalStorage()
}
</script>


<style scoped>
.modal {
  display: block;
}
</style>
