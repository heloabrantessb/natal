export interface ItemCarta {
  tipo: string
  nome: string
  cor: string
  arte: string
}

// Os 6 enfeites do jogo. Cada um vira um par de cartas.
export const ITENS: ItemCarta[] = [
  {
    tipo: 'arvore',
    nome: 'Árvore',
    cor: '#4ade80',
    arte: "    *\n   /o\\\n  /*.o\\\n /o.*.o\\\n   |_|",
  },
  {
    tipo: 'presente',
    nome: 'Presente',
    cor: '#ff7a6b',
    arte: "  _\\  /_\n |__\\/__|\n |  ||  |\n |__||__|",
  },
  {
    tipo: 'sino',
    nome: 'Sino',
    cor: '#ffd75e',
    arte: "   (_)\n  /   \\\n /     \\\n/_______\\\n    o",
  },
  {
    tipo: 'estrela',
    nome: 'Estrela',
    cor: '#fff6a8',
    arte: "    |\n \\  |  /\n -- * --\n /  |  \\\n    |",
  },
  {
    tipo: 'boneco',
    nome: 'Boneco de neve',
    cor: '#e6f1ff',
    arte: "  _===_\n  (o.o)\n ( >:< )\n(   :   )\n `-----'",
  },
  {
    tipo: 'bengala',
    nome: 'Bengala doce',
    cor: '#fb85fb',
    arte: "  .--.\n //  \\\\\n ||   ''\n ||\n ||",
  },
]
