import type { Component } from 'vue'
import type { ValorCarta } from '@/types/carta'
import IconeArvore from './IconeArvore.vue'
import IconeBoneco from './IconeBoneco.vue'
import IconeEstrela from './IconeEstrela.vue'
import IconeGorro from './IconeGorro.vue'
import IconePresente from './IconePresente.vue'
import IconeSino from './IconeSino.vue'

/** Ícone SVG exibido na frente de cada carta. */
export const ICONES_CARTAS: Record<ValorCarta, Component> = {
  gorro: IconeGorro,
  arvore: IconeArvore,
  presente: IconePresente,
  boneco: IconeBoneco,
  sino: IconeSino,
  estrela: IconeEstrela,
}
