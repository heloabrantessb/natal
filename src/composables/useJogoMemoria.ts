import { computed, getCurrentInstance, onUnmounted, ref } from 'vue'
import type { ItemCarta } from '@/data/cartas'

export interface Carta extends ItemCarta {
  id: number
  virada: boolean
  combinada: boolean
}

interface Opcoes {
  /** Tempo que as duas cartas erradas ficam abertas antes de desvirar. */
  atrasoErroMs?: number
  /** Permite trocar o embaralhamento nos testes. */
  embaralhar?: <T>(lista: T[]) => T[]
}

/** Fisher-Yates: embaralha sem viés. */
export function embaralharLista<T>(lista: T[]): T[] {
  const copia = [...lista]
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copia[i], copia[j]] = [copia[j] as T, copia[i] as T]
  }
  return copia
}

export function useJogoMemoria(itens: ItemCarta[], opcoes: Opcoes = {}) {
  const { atrasoErroMs = 900, embaralhar = embaralharLista } = opcoes

  const cartas = ref<Carta[]>([])
  const selecionadas = ref<Carta[]>([])
  const jogadas = ref(0)
  const inicio = ref<number | null>(null)
  const fim = ref<number | null>(null)
  const agora = ref(Date.now())
  let esperaErro: ReturnType<typeof setTimeout> | undefined
  let relogio: ReturnType<typeof setInterval> | undefined

  const pares = computed(() => cartas.value.filter((c) => c.combinada).length / 2)
  const totalPares = computed(() => cartas.value.length / 2)
  const venceu = computed(() => cartas.value.length > 0 && pares.value === totalPares.value)
  const segundos = computed(() => {
    if (!inicio.value) return 0
    return Math.floor(((fim.value ?? agora.value) - inicio.value) / 1000)
  })

  function pararRelogio() {
    clearInterval(relogio)
    relogio = undefined
  }

  function novoJogo() {
    clearTimeout(esperaErro)
    pararRelogio()
    const baralho = itens.flatMap((item, i) => [
      { ...item, id: i * 2, virada: false, combinada: false },
      { ...item, id: i * 2 + 1, virada: false, combinada: false },
    ])
    cartas.value = embaralhar(baralho)
    selecionadas.value = []
    jogadas.value = 0
    inicio.value = null
    fim.value = null
  }

  function virarCarta(carta: Carta) {
    if (carta.virada || carta.combinada || selecionadas.value.length >= 2) return

    // O relógio só começa na primeira carta virada
    if (!inicio.value) {
      inicio.value = Date.now()
      agora.value = inicio.value
      relogio = setInterval(() => (agora.value = Date.now()), 1000)
    }

    carta.virada = true
    selecionadas.value.push(carta)
    if (selecionadas.value.length < 2) return

    jogadas.value++
    const [primeira, segunda] = selecionadas.value as [Carta, Carta]

    if (primeira.tipo === segunda.tipo) {
      primeira.combinada = true
      segunda.combinada = true
      selecionadas.value = []
      if (venceu.value) {
        fim.value = Date.now()
        pararRelogio()
      }
      return
    }

    esperaErro = setTimeout(() => {
      primeira.virada = false
      segunda.virada = false
      selecionadas.value = []
    }, atrasoErroMs)
  }

  if (getCurrentInstance()) {
    onUnmounted(() => {
      clearTimeout(esperaErro)
      pararRelogio()
    })
  }

  novoJogo()

  return { cartas, jogadas, pares, totalPares, segundos, venceu, virarCarta, novoJogo }
}
