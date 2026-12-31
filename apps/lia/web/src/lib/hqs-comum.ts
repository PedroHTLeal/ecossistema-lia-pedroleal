export type Hq = {
  id: string;
  titulo: string;
  autores: string | null;
  editora: string | null;
  editora_site: string | null;
  isbn: string | null;
  situacao: 'quero' | 'tenho' | 'sugestao' | 'lida' | 'recusada';
  categoria: string | null;
  sinopse: string | null;
  motivo: string | null;
  loja_marcada: string | null;
  preco_estante: number | null;
  preco_livraria: number | null;
  livraria_disponivel: boolean;
  link_livraria: string | null;
  capa: string | null;
  imagens: string[];
  precos_em: string | null;
  frete_trabalho: number | null;
  prazo_trabalho: number | null;
  frete_casa: number | null;
  prazo_casa: number | null;
  frete_em: string | null;
  preco_ml: number | null;
  link_ml: string | null;
  titulo_ml: string | null;
  ml_em: string | null;
  ev_link: string | null;
  ev_vendedor: string | null;
  ev_em: string | null;
  ev_frete_trabalho: number | null;
  ev_chega_trabalho: string | null;
  ev_frete_casa: number | null;
  ev_chega_casa: string | null;
  video_id: string | null;
  video_titulo: string | null;
};

export const DESTINOS = [
  { nome: 'Trabalho', frete: 'ev_frete_trabalho', chega: 'ev_chega_trabalho' },
  { nome: 'Casa', frete: 'ev_frete_casa', chega: 'ev_chega_casa' },
] as const;

export const data = (iso: string) => new Date(`${iso}T12:00:00`).toLocaleDateString('pt-BR');

// G23: as lojas onde o Pedro compra. A Martins Fontes fica só como referência.
export const LOJAS = {
  estante: { nome: 'Estante Virtual', site: 'estantevirtual.com.br' },
  amazon: { nome: 'Amazon', site: 'amazon.com.br' },
  mercadolivre: { nome: 'Mercado Livre', site: 'mercadolivre.com.br' },
  shopee: { nome: 'Shopee', site: 'shopee.com.br' },
} as const;

export const SUGESTOES_NA_TELA = 10;

// Ordem das prateleiras na estante.
export const CATEGORIAS = [
  'Vida e sentimentos',
  'História, reportagem e clássicos',
  'Humor e tirinhas',
  'Aventura e fantasia',
  'Super-heróis',
  'Turma da Mônica (Graphic MSP)',
  'Outras',
];
export const categoria = (h: Hq) => (h.categoria && CATEGORIAS.includes(h.categoria) ? h.categoria : 'Outras');

export const icone = (site: string) => `https://www.google.com/s2/favicons?domain=${site}&sz=64`;
export const reais = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const termo = (h: Hq) => h.isbn || [h.titulo, h.autores].filter(Boolean).join(' ');
export const buscaEstante = (h: Hq) => `https://www.estantevirtual.com.br/busca?q=${encodeURIComponent(h.titulo)}`;

export type Oferta = { loja: (typeof LOJAS)[keyof typeof LOJAS]; preco: number | null; link: string; comFrete?: boolean };

// G27: o preço da Estante Virtual já leva o frete (o menor entre trabalho e casa).
function estante(h: Hq): Oferta {
  const fretes = [h.ev_frete_trabalho, h.ev_frete_casa].filter((f) => f != null).map(Number);
  const comFrete = h.preco_estante != null && fretes.length > 0;
  const preco = h.preco_estante == null ? null : Number(h.preco_estante) + (comFrete ? Math.min(...fretes) : 0);
  return { loja: LOJAS.estante, preco: preco == null ? null : Math.round(preco * 100) / 100, link: h.ev_link ?? buscaEstante(h), comFrete };
}

// Uma linha por loja: primeiro as que têm preço visto (da menor para a maior), depois só o link de busca.
export function lojas(h: Hq): Oferta[] {
  const lista: Oferta[] = [
    estante(h),
    { loja: LOJAS.amazon, preco: null, link: `https://www.amazon.com.br/s?i=stripbooks&k=${encodeURIComponent(termo(h))}` },
    {
      loja: LOJAS.mercadolivre,
      preco: h.preco_ml == null ? null : Number(h.preco_ml),
      link: h.link_ml ?? `https://lista.mercadolivre.com.br/${encodeURIComponent(h.titulo)}`,
    },
    { loja: LOJAS.shopee, preco: null, link: `https://shopee.com.br/search?keyword=${encodeURIComponent(h.titulo)}` },
  ];
  return lista.sort((a, b) => (a.preco ?? Infinity) - (b.preco ?? Infinity));
}

// Só as ofertas com preço. Só a da Estante leva frete.
export const ofertas = (h: Hq) => lojas(h).filter((o): o is Oferta & { preco: number } => o.preco != null);
