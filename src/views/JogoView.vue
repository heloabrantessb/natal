<script setup lang="ts">
import JogoMemoriaTabuleiro from '@/components/jogo/JogoMemoriaTabuleiro.vue'

const ano = new Date().getFullYear()
</script>

<template>
  <main class="jogo-view">
    <header class="cabecalho">
      <span class="rotulo">Natal · {{ ano }}</span>
      <h1 class="titulo">Jogo da <em class="titulo__destaque">Memória</em></h1>
    </header>
    <JogoMemoriaTabuleiro />
  </main>
</template>

<style scoped>
.jogo-view {
  /* Escala pela menor dimensão da tela, para não ocupar demais no celular deitado. */
  --tamanho-titulo: clamp(1.9rem, min(8vw, 9vh), 3.6rem);
  --espaco-titulo: clamp(0.75rem, 3vh, 1.75rem);
  /* Rótulo "Natal · ano" acima do título: altura da linha + espaço até o título. */
  --altura-rotulo: 1.6rem;
  /* Altura que sobra para o tabuleiro depois da navbar, do padding, do rótulo e do título. */
  --altura-disponivel: calc(
    100vh - var(--altura-navbar) - 2 * var(--espaco-pagina) - var(--altura-rotulo) - 1.1 *
      var(--tamanho-titulo) - var(--espaco-titulo)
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
      100dvh - var(--altura-navbar) - 2 * var(--espaco-pagina) - var(--altura-rotulo) - 1.1 *
        var(--tamanho-titulo) - var(--espaco-titulo)
    );
  }
}

.cabecalho {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.45rem;
  text-align: center;
}

.rotulo {
  font-size: 0.72rem;
  line-height: 1.6;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--cor-texto-apagado);
}

.titulo {
  font-family: var(--fonte-titulo);
  font-weight: 300;
  font-style: italic;
  font-size: var(--tamanho-titulo);
  line-height: 1.1;
  letter-spacing: -0.01em;
  color: var(--cor-texto);
}

.titulo__destaque {
  color: var(--cor-ambar);
}
</style>
