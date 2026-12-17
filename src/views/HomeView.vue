<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import ArvoreAscii from '@/components/arvore/ArvoreAscii.vue'
import { ALTURA_ARVORE, INTERVALO_PISCAR_MS, gerarArvore, piscarEnfeites } from '@/data/arvore'

const linhas = ref(gerarArvore(ALTURA_ARVORE))

let idPiscar: ReturnType<typeof setInterval> | undefined

onMounted(() => {
  idPiscar = setInterval(() => piscarEnfeites(linhas.value), INTERVALO_PISCAR_MS)
})

onUnmounted(() => {
  clearInterval(idPiscar)
})
</script>

<template>
  <main class="home">
    <ArvoreAscii :linhas="linhas" />
  </main>
</template>

<style scoped>
.home {
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
