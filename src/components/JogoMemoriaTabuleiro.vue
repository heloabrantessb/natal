<script setup lang="ts">
import { ref } from 'vue'

interface Carta {
  id: number;
  valor: string;
  virada: boolean;
  combinada: boolean;
}

const cartas = ref<Carta[]>([
  { id: 1, valor: 'A', virada: false, combinada: false },
  { id: 2, valor: 'A', virada: false, combinada: false },
  { id: 3, valor: 'B', virada: false, combinada: false },
  { id: 4, valor: 'B', virada: false, combinada: false },
  { id: 5, valor: 'C', virada: false, combinada: false },
  { id: 6, valor: 'C', virada: false, combinada: false },
  { id: 7, valor: 'D', virada: false, combinada: false },
  { id: 8, valor: 'D', virada: false, combinada: false },
  { id: 9, valor: 'E', virada: false, combinada: false },
  { id: 10, valor: 'E', virada: false, combinada: false },
  { id: 11, valor: 'F', virada: false, combinada: false },
  { id: 12, valor: 'F', virada: false, combinada: false }
])

const cartasSelecionadas = ref<Carta[]>([])

function virarCarta(carta: Carta){
  if (carta.virada || cartasSelecionadas.value.length >= 2) {
    return
  }
  carta.virada = true
  cartasSelecionadas.value.push(carta)

  if(cartasSelecionadas.value.length < 2){
    return
  }

  if(cartasSelecionadas.value.length === 2){
    const carta1 = cartasSelecionadas.value[0]
    const carta2 = cartasSelecionadas.value[1]

    if(!carta1 || !carta2){
      return
    }

    if(carta1.valor === carta2.valor){
      carta1.combinada = true
      carta2.combinada = true
      cartasSelecionadas.value = []
    } else {
      setTimeout(() => {
        carta1.virada = false
        carta2.virada = false
        cartasSelecionadas.value = []
      }, 800)
    }
  }
}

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



