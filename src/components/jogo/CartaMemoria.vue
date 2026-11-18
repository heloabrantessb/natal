<script setup lang="ts">
import type { Carta } from '@/types/carta'

defineProps<{
  carta: Carta
}>()

const emit = defineEmits<{
  virar: []
}>()
</script>

<template>
  <button
    type="button"
    class="carta"
    :class="{ 'carta--virada': carta.virada, 'carta--combinada': carta.combinada }"
    :aria-label="carta.virada ? `Carta ${carta.valor}` : 'Carta virada para baixo'"
    @click="emit('virar')"
  >
    <span v-if="carta.virada">{{ carta.valor }}</span>
    <span v-else>?</span>
  </button>
</template>

<style scoped>
.carta {
  width: 100%;
  aspect-ratio: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  font: inherit;
  /* 6% da largura do tabuleiro, entre 1.25rem e 2.5rem. */
  font-size: clamp(1.25rem, 6cqi, 2.5rem);
  color: inherit;
  background: none;
  cursor: pointer;
  border-radius: clamp(6px, 1.5cqi, 10px);
  border: 2px solid #ccc;
  /* Evita o atraso de duplo toque e o destaque azul ao tocar no celular. */
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
}

.carta:focus-visible {
  outline: 3px solid hsla(160, 100%, 37%, 1);
  outline-offset: 2px;
}
</style>
