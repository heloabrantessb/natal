# Feliz Natal: jogo da memória

Site de Natal com contagem regressiva, árvore em ASCII, pisca-pisca e um jogo da memória com enfeites desenhados em ASCII.

## Páginas

- **Início** (`/`): título "FELIZ NATAL" em ASCII art, árvore com enfeites piscando, contagem até 25 de dezembro e botão para ligar e desligar o pisca-pisca.
- **Jogo da memória** (`/jogo`): 6 pares de enfeites (árvore, presente, sino, estrela, boneco de neve e bengala doce), com placar de pares, jogadas e tempo.

## Estrutura

```
src/
  components/    peças visuais (PiscaPisca, ArvoreAscii, ContagemNatal, CartaMemoria...)
  composables/   lógica sem visual (useJogoMemoria, useContagemNatal), com testes
  data/          artes ASCII das cartas e dos títulos
  views/         HomeView e JogoView
```

## Rodando

```sh
npm install
npm run dev
```

Outros comandos:

```sh
npm run test:unit   # testes do jogo e da contagem (Vitest)
npm run type-check  # checagem de tipos
npm run lint        # oxlint + eslint
npm run build       # build de produção
```
