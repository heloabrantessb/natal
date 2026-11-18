<script setup lang="ts">
import { useJogoMemoria } from '@/composables/useJogoMemoria'

const { cartas, virarCarta } = useJogoMemoria()
</script>

<template>
  <div class="wrapper">
    <div v-for="carta in cartas" :key="carta.id" class="carta" @click="virarCarta(carta)">
      <span v-if="carta.virada">{{ carta.valor }}</span>
      <span v-else>?</span>
    </div>
  </div>
</template>

<style scoped>
.wrapper {
  display: grid;
  grid-template-columns: repeat(4,8rem);
  gap: 1rem;
}

.carta {
  width: 100px;
  height: 100px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  cursor: pointer;
  border-radius: 8px;
  border: 2px solid #ccc;
}
</style>



