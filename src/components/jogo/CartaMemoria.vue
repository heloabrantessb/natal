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
      <span class="carta__face carta__verso">✦</span>
      <span class="carta__face carta__frente">
        <component :is="ICONES_CARTAS[carta.valor]" class="carta__icone" />
      </span>
    </span>
  </button>
</template>

<style scoped>
.carta {
  --raio: clamp(6px, 1.5cqi, 10px);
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
  perspective: 600px;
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
  transition: transform 0.5s cubic-bezier(0.4, 0.2, 0.2, 1);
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

/* Verso: listras sutis sobre vermelho, moldura dourada dupla e estrela. */
.carta__verso {
  background:
    repeating-linear-gradient(45deg, rgba(255, 255, 255, 0.07) 0 6px, transparent 6px 12px),
    linear-gradient(145deg, var(--natal-vermelho-claro), var(--natal-vermelho-escuro));
  border: 2px solid var(--natal-dourado);
  box-shadow:
    inset 0 0 0 4px var(--natal-vermelho),
    inset 0 0 0 5px rgba(242, 193, 78, 0.6),
    0 4px 10px rgba(0, 0, 0, 0.35);
  color: var(--natal-dourado-claro);
  /* 6% da largura do tabuleiro, entre 1.25rem e 2.5rem. */
  font-size: clamp(1.25rem, 6cqi, 2.5rem);
  text-shadow: 0 0 8px rgba(242, 193, 78, 0.6);
  transition: filter 0.2s;
}

/* Frente: papel cor de neve com o ícone. Começa girada para aparecer após o giro. */
.carta__frente {
  transform: rotateY(180deg);
  background: radial-gradient(circle at 50% 35%, #fff, var(--natal-neve) 70%);
  border: 2px solid var(--natal-dourado);
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.35);
  transition:
    border-color 0.3s,
    box-shadow 0.3s;
}

/* Par encontrado: moldura verde pinheiro com brilho dourado pulsando uma vez. */
.carta--combinada .carta__frente {
  border-color: var(--natal-verde-claro);
  box-shadow:
    0 0 0 3px var(--natal-dourado),
    0 0 18px rgba(242, 193, 78, 0.7);
  animation: brilho-par 0.8s ease-out;
}

@keyframes brilho-par {
  0% {
    box-shadow:
      0 0 0 3px var(--natal-dourado),
      0 0 0 rgba(242, 193, 78, 0);
  }
  50% {
    box-shadow:
      0 0 0 3px var(--natal-dourado-claro),
      0 0 32px rgba(242, 193, 78, 1);
  }
}

.carta--combinada {
  cursor: default;
}

.carta__icone {
  width: 70%;
  height: 70%;
}

@media (hover: hover) {
  .carta:not(.carta--virada):hover .carta__verso {
    filter: brightness(1.15);
  }
}

.carta:focus-visible {
  outline: 3px solid var(--color-destaque);
  outline-offset: 3px;
}

@media (prefers-reduced-motion: reduce) {
  .carta__interior {
    transition: none;
  }

  .carta--combinada .carta__frente {
    animation: none;
  }
}
</style>
