export type ValorCarta = 'gorro' | 'arvore' | 'presente' | 'boneco' | 'sino' | 'estrela'

export interface Carta {
  id: number
  valor: ValorCarta
  virada: boolean
  combinada: boolean
}
