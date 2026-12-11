<script setup lang="ts">
// Flocos com posição e velocidade sorteadas uma vez, na montagem
const flocos = Array.from({ length: 36 }, () => ({
  left: `${Math.random() * 100}%`,
  opacity: 0.25 + Math.random() * 0.7,
  fontSize: `${10 + Math.random() * 10}px`,
  animationDuration: `${6 + Math.random() * 6}s`,
  animationDelay: `-${Math.random() * 10}s`,
}))
</script>

<template>
  <div class="neve" aria-hidden="true">
    <span v-for="(floco, i) in flocos" :key="i" class="floco" :style="floco">*</span>
  </div>
</template>

<style scoped>
.neve {
  position: fixed;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  z-index: 0;
}

.floco {
  position: absolute;
  top: -24px;
  color: #fff;
  animation: cair linear infinite;
}

@keyframes cair {
  to {
    transform: translateY(calc(100vh + 60px));
  }
}

@media (prefers-reduced-motion: reduce) {
  .neve {
    display: none;
  }
}
</style>
