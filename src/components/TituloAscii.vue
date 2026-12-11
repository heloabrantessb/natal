<script setup lang="ts">
import { FELIZ, FELIZ_NATAL, NATAL } from '@/data/ascii'

defineProps<{ aceso?: boolean }>()
</script>

<template>
  <h1 class="titulo">
    <span class="sr-only">Feliz Natal</span>
    <pre aria-hidden="true" class="largo" :class="{ aceso }">{{ FELIZ_NATAL }}</pre>
    <pre aria-hidden="true" class="estreito" :class="{ aceso }">{{ `${FELIZ}\n\n${NATAL}` }}</pre>
  </h1>
</template>

<style scoped>
.titulo {
  margin: 0;
  color: #fff;
  font-weight: 400;
}

pre {
  line-height: 1.12;
}

.largo {
  font-size: 13px;
}

.estreito {
  display: none;
  font-size: 10px;
}

@media (max-width: 760px) {
  .largo {
    display: none;
  }

  .estreito {
    display: block;
  }
}
</style>
