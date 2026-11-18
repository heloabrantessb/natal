import { ref } from 'vue'
import type { Carta } from '@/types/carta'
import { criarBaralho } from '@/data/cartas'

/** Tempo (ms) que um par errado fica visível antes de ser desvirado. */
export const TEMPO_DESVIRAR_MS = 800

/** Regras do jogo da memória: virar cartas, comparar pares e desvirar erros. */
export function useJogoMemoria() {
  const cartas = ref<Carta[]>(criarBaralho())
  const cartasSelecionadas = ref<Carta[]>([])

  function virarCarta(carta: Carta) {
    if (carta.virada || cartasSelecionadas.value.length >= 2) {
      return
    }

    carta.virada = true
    cartasSelecionadas.value.push(carta)

    if (cartasSelecionadas.value.length < 2) {
      return
    }

    const [carta1, carta2] = cartasSelecionadas.value
    if (!carta1 || !carta2) {
      return
    }

    if (carta1.valor === carta2.valor) {
      carta1.combinada = true
      carta2.combinada = true
      cartasSelecionadas.value = []
    } else {
      setTimeout(() => {
        carta1.virada = false
        carta2.virada = false
        cartasSelecionadas.value = []
      }, TEMPO_DESVIRAR_MS)
    }
  }

  return { cartas, virarCarta }
}
