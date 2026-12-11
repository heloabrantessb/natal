<script setup lang="ts">
import PiscaPisca from '@/components/PiscaPisca.vue'
import JogoMemoriaTabuleiro from '@/components/JogoMemoriaTabuleiro.vue'
</script>

<template>
  <PiscaPisca />
  <main class="pagina-jogo">
    <JogoMemoriaTabuleiro />
  </main>
</template>

<style scoped>
.pagina-jogo {
  max-width: 860px;
  margin: 0 auto;
  padding-top: 36px;
}
</style>
