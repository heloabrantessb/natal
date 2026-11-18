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
  width: 100px;
  height: 100px;
  display: flex;
  align-items: center;
  justify-content: center;
  font: inherit;
  font-size: 2rem;
  color: inherit;
  background: none;
  cursor: pointer;
  border-radius: 8px;
  border: 2px solid #ccc;
}
</style>
