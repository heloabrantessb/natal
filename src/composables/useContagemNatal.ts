import { computed, getCurrentInstance, onUnmounted, ref } from 'vue'

const DIA = 86_400_000

export interface TempoRestante {
  dias: number
  horas: number
  minutos: number
  segundos: number
  ehNatal: boolean
}

/** Calcula quanto falta até o próximo 25 de dezembro, à meia-noite. */
export function tempoAteNatal(agora: Date): TempoRestante {
  const ano = agora.getFullYear()
  let natal = new Date(ano, 11, 25).getTime()
  const ehNatal = agora.getTime() >= natal && agora.getTime() < natal + DIA

  // Passou o dia 25: a contagem recomeça para o Natal do ano que vem
  if (agora.getTime() >= natal + DIA) natal = new Date(ano + 1, 11, 25).getTime()

  const falta = ehNatal ? 0 : natal - agora.getTime()
  return {
    dias: Math.floor(falta / DIA),
    horas: Math.floor(falta / 3_600_000) % 24,
    minutos: Math.floor(falta / 60_000) % 60,
    segundos: Math.floor(falta / 1000) % 60,
    ehNatal,
  }
}

/** Contagem regressiva que se atualiza a cada segundo. */
export function useContagemNatal() {
  const agora = ref(new Date())
  const timer = setInterval(() => (agora.value = new Date()), 1000)

  if (getCurrentInstance()) onUnmounted(() => clearInterval(timer))

  return computed(() => tempoAteNatal(agora.value))
}
