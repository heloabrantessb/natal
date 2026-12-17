<script setup lang="ts">
import type { Carta } from '@/types/carta'
import { NOMES_CARTAS } from '@/data/cartas'
import { ICONES_CARTAS } from '@/components/icones'

defineProps<{
  carta: Carta
}>()

const emit = defineEmits<{
  virar: []
}>()
</script>

<template>
  <button
    type="button"
    class="carta"
    :class="{ 'carta--virada': carta.virada, 'carta--combinada': carta.combinada }"
    :aria-label="carta.virada ? NOMES_CARTAS[carta.valor] : 'Carta virada para baixo'"
    @click="emit('virar')"
  >
    <span class="carta__interior" aria-hidden="true">
      <span class="carta__face carta__verso">n</span>
      <span class="carta__face carta__frente">
        <component :is="ICONES_CARTAS[carta.valor]" class="carta__icone" />
      </span>
    </span>
  </button>
</template>

<style scoped>
.carta {
  --raio: clamp(4px, 1cqi, 6px);
  width: 100%;
  aspect-ratio: 1;
  padding: 0;
  border: 0;
  border-radius: var(--raio);
  background: none;
  font: inherit;
  color: inherit;
  cursor: pointer;
  /* Profundidade do giro 3D. */
  perspective: 700px;
  /* Evita o atraso de duplo toque e o destaque azul ao tocar no celular. */
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
}

.carta__interior {
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  transition: transform 0.6s cubic-bezier(0.3, 0.1, 0.2, 1);
}

.carta--virada .carta__interior {
  transform: rotateY(180deg);
}

.carta__face {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--raio);
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
}

/* Verso: fundo escuro com hachura fina, moldura dupla discreta e monograma. */
.carta__verso {
  background:
    repeating-linear-gradient(45deg, rgba(217, 178, 106, 0.07) 0 1px, transparent 1px 7px),
    var(--cor-fundo-elevado);
  border: 1px solid var(--cor-linha-forte);
  color: var(--cor-ambar);
  font-family: var(--fonte-titulo);
  font-style: italic;
  font-weight: 300;
  /* 4,5% da largura do tabuleiro, entre 0.9rem e 1.4rem. */
  font-size: clamp(0.9rem, 4.5cqi, 1.4rem);
  transition: border-color 0.2s;
}

.carta__verso::before {
  content: '';
  position: absolute;
  inset: 5px;
  border: 1px solid rgba(217, 178, 106, 0.18);
  border-radius: calc(var(--raio) / 2);
}

/* Frente: papel marfim com ícone de traço. Começa girada para aparecer após o giro. */
.carta__frente {
  transform: rotateY(180deg);
  background: var(--cor-papel);
  border: 1px solid var(--cor-papel-borda);
  color: var(--cor-tinta);
  transition:
    color 0.3s,
    box-shadow 0.3s;
}

/* Par encontrado: ícone em âmbar escuro e filete duplo âmbar na borda. */
.carta--combinada .carta__frente {
  color: var(--cor-ambar-escuro);
  box-shadow:
    inset 0 0 0 1px var(--cor-ambar),
    inset 0 0 0 4px var(--cor-papel),
    inset 0 0 0 5px rgba(217, 178, 106, 0.5);
}

.carta--combinada {
  cursor: default;
}

.carta__icone {
  width: 46%;
  height: 46%;
}

@media (hover: hover) {
  .carta:not(.carta--virada):hover .carta__verso {
    border-color: var(--cor-ambar);
  }
}

.carta:focus-visible {
  outline: 1px solid var(--cor-ambar);
  outline-offset: 3px;
}

@media (prefers-reduced-motion: reduce) {
  .carta__interior {
    transition: none;
  }
}
</style>
