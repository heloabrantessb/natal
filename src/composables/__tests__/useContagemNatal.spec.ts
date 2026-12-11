import { describe, expect, it } from 'vitest'
import { tempoAteNatal } from '../useContagemNatal'

describe('tempoAteNatal', () => {
  it('conta os dias até 25 de dezembro', () => {
    const t = tempoAteNatal(new Date(2026, 11, 10, 0, 0, 0))
    expect(t).toMatchObject({ dias: 15, horas: 0, minutos: 0, segundos: 0, ehNatal: false })
  })

  it('mostra que é Natal durante o dia 25', () => {
    expect(tempoAteNatal(new Date(2026, 11, 25, 15, 0)).ehNatal).toBe(true)
  })

  it('recomeça para o ano seguinte depois do dia 25', () => {
    const t = tempoAteNatal(new Date(2026, 11, 26, 0, 0, 0))
    expect(t.ehNatal).toBe(false)
    expect(t.dias).toBe(364)
  })
})
