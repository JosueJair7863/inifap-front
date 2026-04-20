<template>
    <transition name="fade">
      <div v-if="visible" class="fixed z-10 inset-0 overflow-y-auto">
        <div class="flex items-center justify-center min-h-screen px-4">
          <div class="bg-white rounded-lg shadow-xl w-full max-w-md p-6 relative border-t-4 border-red-500 flex flex-col items-center text-center">

        <!-- Ícono X grande y centrado -->
        <div class="mb-4">
          <div class="w-24 h-24 rounded-full bg-red-100 flex items-center justify-center shadow-lg">
            <svg class="w-14 h-14 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10" fill="rgba(255, 0, 0, 0.15)" />
              <path stroke-linecap="round" stroke-linejoin="round" d="M15 9l-6 6m0-6l6 6" />
            </svg>
          </div>
        </div>

        <!-- Título y mensaje -->
        <h2 class="text-xl font-bold text-red-600 mb-2">Error</h2>

        <!-- Botón cerrar -->
        <button @click="visible = false"
          class="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">
          Cerrar
        </button>
      </div>
    </div>
  </div>
</transition>
</template>

<script lang="ts">
export default {
  props: {
    mostrar: {
      type: Boolean,
      default: false,
    },
    mensaje: {
      type: String,
      default: 'Ocurrió un error',
    },
    duracion: {
      type: Number,
      default: 3000,
    }
  },
  data() {
    return {
      visible: false,
    };
  },
  watch: {
    mostrar(val) {
      if (val) {
        this.visible = true;
        setTimeout(() => {
          this.visible = false;
          this.$emit('ocultar');
        }, this.duracion);
      }
    }
  }
};
</script>

<style scoped>
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}

@keyframes scaleIn {
  0% {
    transform: scale(0.85);
    opacity: 0;
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}

.animate-scale-in {
  animation: scaleIn 0.3s ease-out forwards;
}

</style>
