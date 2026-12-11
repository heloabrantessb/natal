<script setup lang="ts">
import { ref } from 'vue'
import PiscaPisca from '@/components/PiscaPisca.vue'
import TituloAscii from '@/components/TituloAscii.vue'
import ArvoreAscii from '@/components/ArvoreAscii.vue'
import ContagemNatal from '@/components/ContagemNatal.vue'

// Ligar e desligar o pisca-pisca, como no FelizNatal antigo
const ligado = ref(true)
</script>

<template>
  <PiscaPisca :ligado="ligado" />
  <main class="inicio">
    <TituloAscii :aceso="ligado" />

    <div class="conteudo">
      <ArvoreAscii :ligado="ligado" />

      <div class="lateral">
        <ContagemNatal />
        <RouterLink to="/jogo" class="btn btn-principal jogar">Jogar o jogo da memória</RouterLink>
        <button type="button" class="btn btn-secundario" @click="ligado = !ligado">
          {{ ligado ? 'Desligar o pisca-pisca' : 'Ligar o pisca-pisca' }}
        </button>
      </div>
    </div>
  </main>
</template>

<style scoped>
.inicio {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 40px;
  padding-top: 40px;
}

.conteudo {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 48px 72px;
  width: 100%;
}

.lateral {
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
  max-width: 440px;
}

.jogar {
  min-height: 56px;
  font-size: 16px;
}
</style>
