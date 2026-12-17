<script setup lang="ts">
import { RouterView } from 'vue-router'
import BarraNavegacao from '@/components/layout/BarraNavegacao.vue'
</script>

<template>
  <BarraNavegacao />
  <div class="conteudo">
    <RouterView />
  </div>
</template>

<style scoped>
/* Área abaixo da navbar: centraliza a página e ocupa o resto da altura. */
.conteudo {
  flex: 1;
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: var(--espaco-pagina);
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
