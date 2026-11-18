import type { Carta } from '@/types/carta'

export const VALORES_CARTAS = ['A', 'B', 'C', 'D', 'E', 'F'] as const

/** Cria um baralho novo com um par de cartas para cada valor, todas viradas para baixo. */
export function criarBaralho(): Carta[] {
  return VALORES_CARTAS.flatMap((valor, indice) => [
    { id: indice * 2 + 1, valor, virada: false, combinada: false },
    { id: indice * 2 + 2, valor, virada: false, combinada: false },
  ])
}
