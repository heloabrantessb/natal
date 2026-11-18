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
  /*
   * Largura limitada também pela altura disponível, para as 3 linhas caberem
   * com o celular deitado: 3 linhas de cartas quadradas ocupam ~3/4 da largura.
   * A view pode informar --altura-disponivel; sem ela, usa a tela inteira.
   */
  width: min(100%, 560px, var(--altura-disponivel, 100vh - 2 * var(--espaco-pagina)) * 4 / 3);
}
</style>
