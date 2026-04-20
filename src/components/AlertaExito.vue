<template>
  <transition name="fade">
    <div v-if="visible" class="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-30">
      <div class="bg-white p-8 rounded-2xl shadow-lg text-center max-w-sm w-full animate-scale-in">
        <div class="mx-auto mb-4 flex items-center justify-center w-16 h-16 rounded-full bg-green-100">
          <svg class="w-10 h-10 text-green-500" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/>
          </svg>
        </div>
        <p class="text-lg text-gray-800 font-medium">{{ mensaje }}</p>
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
      default: 'Operación exitosa',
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
