<script setup lang="ts">
import { computed } from 'vue'
import { useContagemNatal } from '@/composables/useContagemNatal'

const tempo = useContagemNatal()
const doisDigitos = (n: number) => String(n).padStart(2, '0')

const unidades = computed(() => [
  { valor: String(tempo.value.dias), rotulo: 'Dias' },
  { valor: doisDigitos(tempo.value.horas), rotulo: 'Horas' },
  { valor: doisDigitos(tempo.value.minutos), rotulo: 'Minutos' },
  { valor: doisDigitos(tempo.value.segundos), rotulo: 'Segundos' },
])
</script>

<template>
  <section class="contagem vidro" aria-labelledby="faltam">
    <h2 id="faltam">{{ tempo.ehNatal ? 'É Natal!' : 'Faltam:' }}</h2>
    <div class="unidades" role="timer" aria-live="off">
      <div v-for="u in unidades" :key="u.rotulo" class="unidade">
        <span class="valor">{{ u.valor }}</span>
        <span class="rotulo">{{ u.rotulo }}</span>
      </div>
    </div>
    <p>até a noite de 25 de dezembro</p>
  </section>
</template>

<style scoped>
.contagem {
  padding: 32px 28px;
  text-align: center;
}

h2 {
  margin: 0 0 20px;
  font-size: 20px;
  font-weight: 600;
  color: #fff;
}

.unidades {
  display: flex;
  justify-content: space-around;
}

.unidade {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  min-width: 70px;
}

.valor {
  font-size: 44px;
  font-weight: 800;
  line-height: 1;
  color: #fff;
  font-variant-numeric: tabular-nums;
}

.rotulo,
p {
  font-size: 13px;
  color: var(--apagado);
}

p {
  margin: 22px 0 0;
  font-size: 14px;
}

@media (max-width: 420px) {
  .valor {
    font-size: 34px;
  }

  .unidade {
    min-width: 60px;
  }
}
</style>
