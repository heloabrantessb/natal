<script setup lang="ts">
withDefaults(defineProps<{ ligado?: boolean; quantidade?: number }>(), {
  ligado: true,
  quantidade: 22,
})

// Mesmas cores e ritmos do FelizNatal antigo (azul um pouco mais claro)
const cores = [
  { cor: '#f82410', ritmo: '0.8s' },
  { cor: '#ccd600', ritmo: '1s' },
  { cor: '#5c7cff', ritmo: '1.2s' },
  { cor: '#2e7d54', ritmo: '1.4s' },
  { cor: '#fb85fb', ritmo: '1.6s' },
]
</script>

<template>
  <div class="varal" aria-hidden="true">
    <span
      v-for="i in quantidade"
      :key="i"
      class="lampada"
      :class="{ apagada: !ligado }"
      :style="{ '--cor': cores[(i - 1) % 5]!.cor, '--ritmo': cores[(i - 1) % 5]!.ritmo }"
    />
  </div>
</template>

<style scoped>
/* ocupa a largura toda da janela, mesmo dentro do conteúdo centralizado */
.varal {
  width: 100vw;
  margin-left: calc(50% - 50vw);
  display: flex;
  justify-content: center;
  gap: 44px;
  padding-top: 30px;
  overflow: hidden;
}

.lampada {
  position: relative;
  flex: none;
  width: 20px;
  height: 28px;
  border-radius: 50%;
  background: var(--cor);
  animation: brilha var(--ritmo) ease-in-out infinite alternate;
}

/* soquete */
.lampada::before {
  content: '';
  position: absolute;
  top: -8px;
  left: 5px;
  width: 10px;
  height: 9px;
  border-radius: 2px;
  background: var(--fio);
}

/* fio até a próxima lâmpada */
.lampada::after {
  content: '';
  position: absolute;
  top: -16px;
  left: 10px;
  width: 64px;
  height: 14px;
  border-bottom: 2px solid var(--fio);
  border-radius: 50%;
}

.lampada.apagada {
  animation: none;
  opacity: 0.35;
}

@keyframes brilha {
  from {
    box-shadow: 0 0 4px 1px var(--cor);
  }
  to {
    box-shadow: 0 0 30px 9px var(--cor);
  }
}

@media (max-width: 760px) {
  .varal {
    gap: 34px;
  }
}
</style>
