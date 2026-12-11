<script setup lang="ts">
import { computed } from 'vue'
import type { Carta } from '@/composables/useJogoMemoria'

const props = defineProps<{ carta: Carta }>()
defineEmits<{ virar: [] }>()

const aberta = computed(() => props.carta.virada || props.carta.combinada)
const rotulo = computed(() => {
  if (props.carta.combinada) return `${props.carta.nome}, par encontrado`
  return aberta.value ? props.carta.nome : 'Carta virada para baixo'
})

const VERSO = '*  .  *  .\n  .  *  . \n*  .  *  .\n  .  *  . \n*  .  *  .'
</script>

<template>
  <button
    type="button"
    class="carta"
    :class="{ aberta, combinada: carta.combinada }"
    :aria-label="rotulo"
    @click="$emit('virar')"
  >
    <span v-if="aberta" class="frente">
      <pre class="arte" :style="{ color: carta.cor }">{{ carta.arte }}</pre>
      <span class="nome">{{ carta.nome }}</span>
    </span>
    <span v-else class="verso">
      <pre aria-hidden="true">{{ VERSO }}</pre>
      <span class="interrogacao" aria-hidden="true">?</span>
    </span>
  </button>
</template>

<style scoped>
.carta {
  display: flex;
  align-items: center;
  justify-content: center;
  aspect-ratio: 5 / 6;
  padding: 0;
  border: 1px solid var(--vidro-borda);
  border-radius: 16px;
  background: var(--vidro);
  color: #fff;
  font-family: var(--fonte);
  cursor: pointer;
  transition:
    border-color 0.2s,
    background 0.2s;
}

.carta:hover {
  border-color: var(--ouro);
}

.carta.aberta {
  background: rgba(255, 255, 255, 0.14);
}

.carta.combinada {
  border-color: var(--pinheiro);
  background: rgba(74, 222, 128, 0.08);
  cursor: default;
}

.frente {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  animation: aparecer 0.35s ease-out;
}

.arte {
  font-size: 15px;
  font-weight: 600;
  line-height: 1.2;
  text-shadow: 0 0 10px currentColor;
}

.nome {
  font-size: 13px;
  color: var(--texto);
}

.verso {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.verso pre {
  font-size: 14px;
  line-height: 1.3;
  color: rgba(255, 255, 255, 0.18);
}

.interrogacao {
  position: absolute;
  font-size: 48px;
  font-weight: 800;
  color: var(--ouro);
  text-shadow: 0 0 16px rgba(255, 215, 94, 0.6);
}

@keyframes aparecer {
  from {
    transform: scale(0.85) rotateY(70deg);
    opacity: 0;
  }
  to {
    transform: none;
    opacity: 1;
  }
}

@media (max-width: 760px) {
  .arte {
    font-size: 8px;
  }

  .nome {
    font-size: 10px;
  }

  .verso pre {
    font-size: 9px;
  }

  .interrogacao {
    font-size: 30px;
  }
}
</style>
