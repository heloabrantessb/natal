<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ pares: number; total: number; jogadas: number; tempo: string }>()

const itens = computed(() => [
  { rotulo: 'Pares', valor: `${props.pares}/${props.total}` },
  { rotulo: 'Jogadas', valor: String(props.jogadas) },
  { rotulo: 'Tempo', valor: props.tempo },
])
</script>

<template>
  <dl class="placar vidro">
    <div v-for="item in itens" :key="item.rotulo" class="item">
      <dt>{{ item.rotulo }}</dt>
      <dd>{{ item.valor }}</dd>
    </div>
  </dl>
</template>

<style scoped>
.placar {
  display: flex;
  gap: 8px;
  margin: 0;
  padding: 12px 14px;
  border-radius: 16px;
  box-shadow: none;
}

.item {
  display: flex;
  flex-direction: column-reverse;
  align-items: center;
  min-width: 76px;
}

dt {
  font-size: 13px;
  color: var(--apagado);
}

dd {
  margin: 0;
  font-size: 26px;
  font-weight: 800;
  color: #fff;
  font-variant-numeric: tabular-nums;
}
</style>
