<script setup lang="ts">
import type { Carta } from '@/types/carta'
import { NOMES_CARTAS } from '@/data/cartas'
import { ICONES_CARTAS } from '@/components/icones'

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
    :aria-label="carta.virada ? NOMES_CARTAS[carta.valor] : 'Carta virada para baixo'"
    @click="emit('virar')"
  >
    <component :is="ICONES_CARTAS[carta.valor]" v-if="carta.virada" class="carta__icone" />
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

.carta__icone {
  width: 70%;
  height: 70%;
}

.carta:focus-visible {
  outline: 3px solid var(--color-destaque);
  outline-offset: 2px;
}
</style>
