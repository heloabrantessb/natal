<script setup lang="ts">
import type { LinhaArvore } from '@/types/arvore'

defineProps<{
  linhas: LinhaArvore[]
}>()
</script>

<template>
  <pre class="arvore" role="img" aria-label="Árvore de Natal em ASCII com enfeites coloridos"><span
      v-for="(linha, indiceLinha) in linhas"
      :key="indiceLinha"
      class="arvore__linha"
    ><span
        v-for="(pedaco, indicePedaco) in linha"
        :key="indicePedaco"
        :class="[`arvore__${pedaco.tipo}`, pedaco.cor && `arvore__enfeite--${pedaco.cor}`]"
      >{{ pedaco.texto }}</span></span></pre>
</template>

<style scoped>
/*
 * Estilo terminal sóbrio: fonte monoespaçada, galhos verde pinho e enfeites
 * numa paleta curta que acendem e apagam devagar. Cada linha é centralizada,
 * então uma linha com 2i+1 caracteres fica alinhada sem espaços à esquerda.
 */
.arvore {
  margin: 0;
  font-family: var(--fonte-texto);
  font-weight: 500;
  font-size: clamp(0.85rem, 2.8vw, 1.25rem);
  line-height: 1.22;
  text-align: center;
  color: var(--cor-pinho);
  user-select: none;
}

.arvore__linha {
  display: block;
}

.arvore__galho {
  color: var(--cor-pinho);
}

.arvore__estrela {
  color: var(--cor-ambar);
}

.arvore__tronco {
  color: var(--cor-madeira);
}

/* Enfeite sem cor: apagado. Ao ganhar ou perder cor, faz fade suave. */
.arvore__enfeite {
  color: var(--cor-texto);
  opacity: 0.25;
  transition:
    color 0.9s ease,
    opacity 0.9s ease;
}

.arvore__enfeite--ambar,
.arvore__enfeite--marfim,
.arvore__enfeite--vinho {
  opacity: 1;
}

.arvore__enfeite--ambar {
  color: var(--cor-ambar);
}

.arvore__enfeite--marfim {
  color: var(--cor-texto);
}

.arvore__enfeite--vinho {
  color: var(--cor-vinho);
}

@media (prefers-reduced-motion: reduce) {
  .arvore__enfeite {
    transition: none;
  }
}
</style>
