<script setup lang="ts">
interface Trecho {
  texto: string
  enfeite: number // 0 = folha, 1 a 4 = ritmo de piscar do enfeite
}

const props = withDefaults(defineProps<{ ligado?: boolean; altura?: number }>(), {
  ligado: true,
  altura: 11,
})

const ENFEITES = ['o', 'O', '@', '*', '+', 'x']

// Sorteada uma vez: os enfeites mudam de lugar a cada visita, como no feliz-natal
function montarArvore(altura: number): Trecho[][] {
  const linhas: Trecho[][] = [[{ texto: ' '.repeat(altura), enfeite: 0 }, { texto: '*', enfeite: 4 }]]

  for (let i = 0; i < altura; i++) {
    const linha: Trecho[] = [{ texto: ' '.repeat(altura - i), enfeite: 0 }]
    let folhas = ''
    for (let j = 0; j < i * 2 + 1; j++) {
      if (i > 0 && Math.random() < 0.24) {
        if (folhas) linha.push({ texto: folhas, enfeite: 0 })
        folhas = ''
        const simbolo = ENFEITES[Math.floor(Math.random() * ENFEITES.length)]!
        linha.push({ texto: simbolo, enfeite: 1 + Math.floor(Math.random() * 4) })
      } else {
        folhas += '^'
      }
    }
    if (folhas) linha.push({ texto: folhas, enfeite: 0 })
    linhas.push(linha)
  }

  linhas.push([{ texto: ' '.repeat(altura - 1) + '|||', enfeite: 0 }])
  linhas.push([{ texto: ' '.repeat(altura - 8) + '[#]   |||  [%]', enfeite: 0 }])
  return linhas
}

const linhas = montarArvore(props.altura)
</script>

<template>
  <pre class="arvore" aria-hidden="true"><span
    v-for="(linha, i) in linhas"
    :key="i"
    class="linha"
  ><span
    v-for="(trecho, j) in linha"
    :key="j"
    :class="ligado && trecho.enfeite ? `enfeite ritmo-${trecho.enfeite}` : ''"
  >{{ trecho.texto }}</span></span></pre>
</template>

<style scoped>
.arvore {
  font-size: 18px;
  line-height: 1.25;
  color: var(--pinheiro);
}

.linha {
  display: block;
}

.enfeite {
  text-shadow: 0 0 8px currentColor;
  animation: cores 3s steps(1) infinite;
}

.ritmo-2 {
  animation-duration: 2.4s;
  animation-delay: -0.7s;
}

.ritmo-3 {
  animation-duration: 3.6s;
  animation-delay: -1.9s;
}

.ritmo-4 {
  animation-duration: 2s;
  animation-delay: -1.2s;
}

@keyframes cores {
  0% {
    color: #f82410;
  }
  20% {
    color: #ccd600;
  }
  40% {
    color: #5c7cff;
  }
  60% {
    color: #fb85fb;
  }
  80% {
    color: #ff9f1c;
  }
}
</style>
