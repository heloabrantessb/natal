<script setup lang="ts">
import { RouterLink } from 'vue-router'

interface LinkNavegacao {
  rota: string
  nome: string
  /** Rótulo menor para telas estreitas. */
  nomeCurto: string
}

const links: LinkNavegacao[] = [
  { rota: '/', nome: 'inicio', nomeCurto: 'inicio' },
  { rota: '/jogo', nome: 'jogo-da-memoria', nomeCurto: 'jogo' },
  { rota: '/filmes', nome: 'calendario-de-filmes', nomeCurto: 'filmes' },
]
</script>

<template>
  <header class="barra">
    <div class="barra__interno">
      <RouterLink to="/" class="marca" aria-label="Feliz Natal, página inicial">
        ~/feliz-<span class="marca__destaque">natal</span>
      </RouterLink>

      <nav aria-label="Navegação principal">
        <ul class="links">
          <li v-for="link in links" :key="link.rota">
            <!-- O RouterLink já marca a página atual com aria-current="page". -->
            <RouterLink :to="link.rota" class="link">
              <span class="link__nome">{{ link.nome }}</span>
              <span class="link__nome-curto">{{ link.nomeCurto }}</span>
            </RouterLink>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>

<style scoped>
/* Estilo terminal sóbrio: fonte monoespaçada, filete âmbar marcando a página atual. */
.barra {
  position: sticky;
  top: 0;
  z-index: 10;
  width: 100%;
  background: rgba(11, 15, 13, 0.82);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--cor-linha);
}

.barra__interno {
  max-width: 1280px;
  min-height: var(--altura-navbar);
  margin: 0 auto;
  padding: 0.5rem var(--espaco-pagina);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem 1rem;
  flex-wrap: wrap;
}

.marca {
  padding: 0.25rem 0;
  font-weight: 500;
  font-size: 0.95rem;
  white-space: nowrap;
  color: var(--cor-texto);
}

.marca__destaque {
  color: var(--cor-ambar);
}

.links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 1.5rem;
  padding: 0;
  list-style: none;
}

.link {
  position: relative;
  display: block;
  padding: 0.4rem 0;
  font-size: 0.85rem;
  color: var(--cor-texto-apagado);
}

/* Filete âmbar sob o link: cresce da esquerda na página atual. */
.link::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 1px;
  background: var(--cor-ambar);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.25s;
}

.link[aria-current='page'] {
  color: var(--cor-texto);
}

.link[aria-current='page']::after {
  transform: scaleX(1);
}

@media (hover: hover) {
  .link:hover {
    color: var(--cor-texto);
  }
}

.marca:focus-visible,
.link:focus-visible {
  outline: 1px solid var(--cor-ambar);
  outline-offset: 4px;
}

.link__nome-curto {
  display: none;
}

@media (max-width: 640px) {
  .links {
    gap: 0.25rem 1rem;
  }

  .link__nome {
    display: none;
  }

  .link__nome-curto {
    display: inline;
  }
}

@media (prefers-reduced-motion: reduce) {
  .link::after {
    transition: none;
  }
}
</style>
