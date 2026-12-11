<script setup lang="ts">
import { computed } from 'vue'
import { ITENS } from '@/data/cartas'
import { useJogoMemoria } from '@/composables/useJogoMemoria'
import CartaMemoria from './CartaMemoria.vue'
import PlacarJogo from './PlacarJogo.vue'
import VitoriaJogo from './VitoriaJogo.vue'

const { cartas, jogadas, pares, totalPares, segundos, venceu, virarCarta, novoJogo } =
  useJogoMemoria(ITENS)

const tempo = computed(() => {
  const dois = (n: number) => String(n).padStart(2, '0')
  return `${dois(Math.floor(segundos.value / 60))}:${dois(segundos.value % 60)}`
})
</script>

<template>
  <section class="jogo" aria-labelledby="titulo-jogo">
    <header class="topo">
      <div>
        <RouterLink to="/" class="voltar">Voltar ao início</RouterLink>
        <h1 id="titulo-jogo">Jogo da memória</h1>
        <p>Encontre os 6 pares de enfeites.</p>
      </div>
      <PlacarJogo :pares="pares" :total="totalPares" :jogadas="jogadas" :tempo="tempo" />
    </header>

    <div class="tabuleiro">
      <CartaMemoria
        v-for="carta in cartas"
        :key="carta.id"
        :carta="carta"
        @virar="virarCarta(carta)"
      />
    </div>

    <div class="rodape-jogo">
      <button type="button" class="btn btn-secundario" @click="novoJogo">
        Embaralhar e recomeçar
      </button>
    </div>

    <VitoriaJogo v-if="venceu" :jogadas="jogadas" :tempo="tempo" @jogar-de-novo="novoJogo" />
  </section>
</template>

<style scoped>
.jogo {
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.topo {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
}

.topo > div {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.voltar {
  font-size: 14px;
  color: var(--apagado);
}

h1 {
  margin: 0;
  font-size: 34px;
  font-weight: 800;
  color: #fff;
}

.topo p {
  margin: 0;
  font-size: 15px;
  color: var(--apagado);
}

.tabuleiro {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

.rodape-jogo {
  display: flex;
  justify-content: center;
}

@media (max-width: 760px) {
  .tabuleiro {
    gap: 8px;
  }
}
</style>
