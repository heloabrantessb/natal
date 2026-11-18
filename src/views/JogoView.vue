<script setup lang="ts">
import JogoMemoriaTabuleiro from '@/components/jogo/JogoMemoriaTabuleiro.vue'
</script>

<template>
  <main class="jogo-view">
    <h1 class="titulo">Jogo da Memória de Natal</h1>
    <JogoMemoriaTabuleiro />
  </main>
</template>

<style scoped>
.jogo-view {
  /* Escala pela menor dimensão da tela, para não ocupar demais no celular deitado. */
  --tamanho-titulo: clamp(1.75rem, min(8vw, 9vh), 3.5rem);
  --espaco-titulo: clamp(0.75rem, 3vh, 1.5rem);
  /* Altura que sobra para o tabuleiro depois do padding da página e do título. */
  --altura-disponivel: calc(
    100vh - 2 * var(--espaco-pagina) - 1.2 * var(--tamanho-titulo) - var(--espaco-titulo)
  );
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--espaco-titulo);
}

@supports (height: 100dvh) {
  .jogo-view {
    --altura-disponivel: calc(
      100dvh - 2 * var(--espaco-pagina) - 1.2 * var(--tamanho-titulo) - var(--espaco-titulo)
    );
  }
}

.titulo {
  font-family: 'Mountains of Christmas', Georgia, serif;
  font-weight: 700;
  font-size: var(--tamanho-titulo);
  line-height: 1.2;
  text-align: center;
  color: var(--color-heading);
  text-shadow:
    0 2px 0 var(--natal-vermelho-escuro),
    0 0 18px rgba(242, 193, 78, 0.45);
}
</style>
