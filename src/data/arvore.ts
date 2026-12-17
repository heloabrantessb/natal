import type { CorEnfeite, LinhaArvore } from '@/types/arvore'

/** Número de linhas de galhos da árvore (sem contar estrela e tronco). */
export const ALTURA_ARVORE = 11

/** Caracteres que podem virar enfeite no lugar de um "^". */
export const SIMBOLOS_ENFEITE = ['o', '*', '+', '•'] as const

/** Todas as cores que um enfeite pode receber. */
export const CORES_ENFEITE = ['ambar', 'marfim', 'vinho'] as const satisfies readonly CorEnfeite[]

/** Intervalo (ms) entre uma troca de cores dos enfeites e a próxima. */
export const INTERVALO_PISCAR_MS = 1200

/**
 * TODO (Heloisa): montar a árvore.
 *
 * Deve devolver as linhas de cima para baixo, por exemplo:
 *   - 1 linha com a estrela:  [{ tipo: 'estrela', texto: '★' }]
 *   - `altura` linhas de galhos; a linha i tem 2i+1 caracteres, e cada um é
 *     um galho ('^') ou, às vezes, um enfeite sorteado de SIMBOLOS_ENFEITE:
 *       [{ tipo: 'galho', texto: '^^' }, { tipo: 'enfeite', texto: 'o', cor: 'ambar' }, ...]
 *   - 2 linhas de tronco:     [{ tipo: 'tronco', texto: '|||' }]
 *
 * Não precisa de espaços para alinhar: o componente centraliza cada linha.
 */
export function gerarArvore(altura: number): LinhaArvore[] {
  void altura
  return []
}

/**
 * TODO (Heloisa): fazer os enfeites piscarem.
 *
 * Deve dar uma cor nova (sorteada de CORES_ENFEITE) a cada pedaço com
 * tipo 'enfeite'. Deixar a cor como undefined apaga o enfeite; sortear
 * alguns apagados a cada rodada dá o efeito de acender e apagar devagar.
 * A HomeView chama esta função a cada INTERVALO_PISCAR_MS.
 * Pode alterar os pedaços direto (pedaco.cor = ...), porque as linhas são reativas.
 */
export function piscarEnfeites(linhas: LinhaArvore[]): void {
  void linhas
}
