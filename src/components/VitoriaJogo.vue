<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { VENCEU } from '@/data/ascii'

defineProps<{ jogadas: number; tempo: string }>()
defineEmits<{ jogarDeNovo: [] }>()

// Leva o foco para o botão principal assim que a janela abre
const botao = ref<HTMLButtonElement>()
onMounted(() => botao.value?.focus())
</script>

<template>
  <div class="fundo">
    <div class="janela vidro" role="dialog" aria-modal="true" aria-labelledby="venceu">
      <h2 id="venceu">
        <span class="sr-only">Venceu!</span>
        <pre aria-hidden="true" class="aceso">{{ VENCEU }}</pre>
      </h2>
      <p>Você encontrou os 6 pares em {{ jogadas }} jogadas e {{ tempo }}.</p>
      <div class="acoes">
        <button ref="botao" type="button" class="btn btn-principal" @click="$emit('jogarDeNovo')">
          Jogar de novo
        </button>
        <RouterLink to="/" class="btn btn-secundario">Voltar ao início</RouterLink>
      </div>
    </div>
  </div>
</template>

<style scoped>
.fundo {
  position: fixed;
  inset: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(15, 15, 35, 0.78);
}

.janela {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  width: 100%;
  max-width: 640px;
  padding: 40px 28px;
  text-align: center;
  /* fundo quase opaco para o texto não brigar com as cartas atrás */
  background: rgba(26, 26, 51, 0.96);
}

h2 {
  max-width: 100%;
  margin: 0;
  overflow: hidden;
  color: var(--ouro);
  font-weight: 400;
}

h2 pre {
  font-size: 10px;
  line-height: 1.12;
}

p {
  margin: 0;
  font-size: 17px;
  line-height: 1.6;
}

.acoes {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
}

@media (max-width: 760px) {
  h2 pre {
    font-size: 7px;
  }
}
</style>
