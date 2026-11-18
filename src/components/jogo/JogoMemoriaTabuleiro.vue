<script setup lang="ts">
import { useJogoMemoria } from '@/composables/useJogoMemoria'
import CartaMemoria from './CartaMemoria.vue'

const { cartas, virarCarta } = useJogoMemoria()
</script>

<template>
  <div class="tabuleiro">
    <CartaMemoria
      v-for="carta in cartas"
      :key="carta.id"
      :carta="carta"
      @virar="virarCarta(carta)"
    />
  </div>
</template>

<style scoped>
.tabuleiro {
  display: grid;
  grid-template-columns: repeat(4, 8rem);
  gap: 1rem;
}
</style>
