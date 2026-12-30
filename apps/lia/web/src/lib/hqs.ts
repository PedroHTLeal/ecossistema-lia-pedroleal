import { banco } from '@/lib/acesso';

export type Hq = {
  id: string;
  titulo: string;
  autores: string | null;
  editora: string | null;
  editora_site: string | null;
  isbn: string | null;
  situacao: 'quero' | 'tenho';
  loja_marcada: string | null;
  preco_estante: number | null;
  preco_livraria: number | null;
  livraria_disponivel: boolean;
  link_livraria: string | null;
  capa: string | null;
  imagens: string[];
  precos_em: string | null;
};

export const LOJAS = {
  estante: { nome: 'Estante Virtual', site: 'estantevirtual.com.br' },
  livraria: { nome: 'Martins Fontes', site: 'martinsfontespaulista.com.br' },
} as const;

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
