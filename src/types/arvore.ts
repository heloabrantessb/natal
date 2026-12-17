/** O que cada pedaço da árvore ASCII representa; define a cor e o brilho no componente. */
export type TipoPedacoArvore = 'estrela' | 'galho' | 'enfeite' | 'tronco'

/** Cores que um enfeite pode ter. Cada uma vira uma classe CSS em ArvoreAscii.vue. */
export type CorEnfeite = 'ambar' | 'marfim' | 'vinho'

/** Um trecho de texto da árvore, por exemplo um "^" de galho ou um "@" de enfeite. */
export interface PedacoArvore {
  tipo: TipoPedacoArvore
  /** Caracteres exibidos, ex.: "^^^", "o", "★", "|||". */
  texto: string
  /** Só para enfeites. Sem cor, o enfeite fica apagado; com cor, acende (com fade). */
  cor?: CorEnfeite
}

/**
 * Uma linha da árvore, da esquerda para a direita.
 * Não precisa de espaços no começo: o componente centraliza cada linha.
 */
export type LinhaArvore = PedacoArvore[]
