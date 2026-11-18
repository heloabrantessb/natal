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
  /* Permite que as cartas dimensionem fonte e bordas pela largura do tabuleiro (cqi). */
  container-type: inline-size;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: clamp(0.5rem, 2vw, 1rem);
  width: min(100%, 560px);
}
</style>
