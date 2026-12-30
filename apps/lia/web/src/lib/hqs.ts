import { banco } from '@/lib/acesso';

export type Hq = {
  id: string;
  titulo: string;
  autores: string | null;
  editora: string | null;
  editora_site: string | null;
  isbn: string | null;
  situacao: 'quero' | 'tenho' | 'sugestao';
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
};

// Frete de um pedido único com várias HQs, na Martins Fontes.
export type Pedido = {
  hqs: string[];
  frete_trabalho: number;
  prazo_trabalho: number;
  frete_casa: number;
  prazo_casa: number;
  em: string;
};

export const DESTINOS = [
  { nome: 'Trabalho', frete: 'frete_trabalho', prazo: 'prazo_trabalho' },
  { nome: 'Casa', frete: 'frete_casa', prazo: 'prazo_casa' },
] as const;

export const data = (iso: string) => new Date(`${iso}T12:00:00`).toLocaleDateString('pt-BR');

export const LOJAS = {
  estante: { nome: 'Estante Virtual', site: 'estantevirtual.com.br' },
  livraria: { nome: 'Martins Fontes', site: 'martinsfontespaulista.com.br' },
} as const;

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
export const buscaEstante = (h: Hq) => `https://www.estantevirtual.com.br/busca?q=${encodeURIComponent(h.titulo)}`;

// Ofertas disponíveis, da mais barata para a mais cara. Frete não entra.
export function ofertas(h: Hq) {
  const lista: { loja: (typeof LOJAS)[keyof typeof LOJAS]; preco: number; link: string }[] = [];
  if (h.preco_estante != null) lista.push({ loja: LOJAS.estante, preco: Number(h.preco_estante), link: buscaEstante(h) });
  if (h.preco_livraria != null && h.livraria_disponivel && h.link_livraria)
    lista.push({ loja: LOJAS.livraria, preco: Number(h.preco_livraria), link: h.link_livraria });
  return lista.sort((a, b) => a.preco - b.preco);
}

export async function carregarHqs() {
  const sb = banco();
  const { data, error } = await sb.from('lia_hqs').select('*').order('ordem');
  if (error) throw new Error(error.message);
  return (data ?? []) as Hq[];
}

export async function carregarPedido() {
  const { data, error } = await banco().from('lia_hqs_pedido').select('*').maybeSingle();
  if (error) throw new Error(error.message);
  return data as Pedido | null;
}
