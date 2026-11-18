import type { Carta, ValorCarta } from '@/types/carta'

export const VALORES_CARTAS = [
  'gorro',
  'arvore',
  'presente',
  'boneco',
  'sino',
  'estrela',
] as const satisfies readonly ValorCarta[]

/** Nome legível de cada carta, usado na acessibilidade (aria-label). */
export const NOMES_CARTAS: Record<ValorCarta, string> = {
  gorro: 'Gorro do Papai Noel',
  arvore: 'Árvore de Natal',
  presente: 'Presente',
  boneco: 'Boneco de neve',
  sino: 'Sino',
  estrela: 'Estrela',
}

/** Cria um baralho novo com um par de cartas para cada valor, todas viradas para baixo. */
export function criarBaralho(): Carta[] {
  return VALORES_CARTAS.flatMap((valor, indice) => [
    { id: indice * 2 + 1, valor, virada: false, combinada: false },
    { id: indice * 2 + 2, valor, virada: false, combinada: false },
  ])
}
