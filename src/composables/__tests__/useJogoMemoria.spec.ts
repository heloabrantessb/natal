import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useJogoMemoria } from '../useJogoMemoria'
import { ITENS } from '@/data/cartas'

// Sem embaralhar: as cartas ficam em pares lado a lado (0-1, 2-3, ...)
const semEmbaralhar = <T>(lista: T[]) => lista

describe('useJogoMemoria', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it('monta um par de cartas para cada enfeite', () => {
    const jogo = useJogoMemoria(ITENS)
    expect(jogo.cartas.value).toHaveLength(ITENS.length * 2)
    expect(jogo.totalPares.value).toBe(ITENS.length)
  })

  it('mantém as cartas abertas quando formam um par', () => {
    const jogo = useJogoMemoria(ITENS, { embaralhar: semEmbaralhar })
    const [a, b] = jogo.cartas.value
    jogo.virarCarta(a!)
    jogo.virarCarta(b!)
    expect(a!.combinada && b!.combinada).toBe(true)
    expect(jogo.pares.value).toBe(1)
    expect(jogo.jogadas.value).toBe(1)
  })

  it('desvira as cartas erradas depois do atraso', () => {
    const jogo = useJogoMemoria(ITENS, { embaralhar: semEmbaralhar, atrasoErroMs: 500 })
    const [a, , c] = jogo.cartas.value
    jogo.virarCarta(a!)
    jogo.virarCarta(c!)
    expect(a!.virada).toBe(true)

    // Enquanto as duas estão abertas, uma terceira não vira
    const d = jogo.cartas.value[3]!
    jogo.virarCarta(d)
    expect(d.virada).toBe(false)

    vi.advanceTimersByTime(500)
    expect(a!.virada || c!.virada).toBe(false)
  })

  it('termina o jogo quando todos os pares são encontrados', () => {
    const jogo = useJogoMemoria(ITENS, { embaralhar: semEmbaralhar })
    jogo.cartas.value.forEach((carta) => jogo.virarCarta(carta))
    expect(jogo.venceu.value).toBe(true)
    expect(jogo.jogadas.value).toBe(ITENS.length)
  })

  it('recomeça do zero ao chamar novoJogo', () => {
    const jogo = useJogoMemoria(ITENS, { embaralhar: semEmbaralhar })
    jogo.virarCarta(jogo.cartas.value[0]!)
    jogo.virarCarta(jogo.cartas.value[1]!)
    jogo.novoJogo()
    expect(jogo.pares.value).toBe(0)
    expect(jogo.jogadas.value).toBe(0)
    expect(jogo.cartas.value.every((c) => !c.virada)).toBe(true)
  })
})
