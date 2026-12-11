<script setup lang="ts">
import NeveCaindo from '@/components/NeveCaindo.vue'
import RodapeCreditos from '@/components/RodapeCreditos.vue'
</script>

<template>
  <NeveCaindo />
  <div class="pagina">
    <RouterView />
    <RodapeCreditos />
  </div>
</template>

<style scoped>
.pagina {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  max-width: 1120px;
  margin: 0 auto;
  padding: 0 16px;
}

.pagina > :deep(main) {
  flex: 1;
  width: 100%;
}
</style>
