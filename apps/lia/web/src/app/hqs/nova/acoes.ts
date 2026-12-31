'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { banco } from '@/lib/acesso';
import { procurar, produto } from '@/lib/catalogo';
import { CATEGORIAS } from '@/lib/hqs-comum';

export type Achado = { id: string; titulo: string; autores: string; editora: string; capa: string };
export type Busca = { achados: Achado[]; aviso: string };

// G22: o site não tem login, então só entra o que veio do catálogo da loja, com um teto.
const TETO = 200;

export async function buscar(_: Busca, dados: FormData): Promise<Busca> {
  const termo = String(dados.get('termo') ?? '').trim().slice(0, 100);
  if (termo.length < 3) return { achados: [], aviso: 'Escreva pelo menos 3 letras ou o ISBN.' };
  try {
    const achados = (await procurar(termo)).map((p) => ({
      id: p.productId,
      titulo: p.productName,
      autores: p.Autor?.join(', ') ?? '',
      editora: p.brand,
      capa: p.items[0]?.images[0]?.imageUrl ?? '',
    }));
    return { achados, aviso: achados.length ? '' : 'Não achei essa HQ no catálogo. Mande a foto da capa no chat com o Claude.' };
  } catch {
    return { achados: [], aviso: 'Não consegui consultar o catálogo agora. Tente de novo em instantes.' };
  }
}

export async function adicionar(dados: FormData) {
  const id = String(dados.get('id') ?? '');
  const situacao = dados.get('situacao') === 'tenho' ? 'tenho' : 'quero';
  const cat = String(dados.get('categoria') ?? '');
  if (!/^\d{1,12}$/.test(id)) throw new Error('Produto inválido');
  const p = await produto(id);
  if (!p) throw new Error('Produto não encontrado na loja');

  const sb = banco();
  const isbn = p.items[0].ean || null;
  const { data: todas, error } = await sb.from('lia_hqs').select('id, isbn, ordem, situacao');
  if (error) throw new Error(error.message);
  const igual = todas.find((h) => h.id === `mf-${id}` || (isbn && h.isbn === isbn));
  if (igual) {
    // Uma sugestão escolhida passa para a estante.
    if (igual.situacao === 'sugestao') {
      const { error: falha } = await sb.from('lia_hqs').update({ situacao }).eq('id', igual.id);
      if (falha) throw new Error(falha.message);
    }
    revalidatePath('/', 'layout');
    redirect(`/hqs/${igual.id}`);
  }
  if (todas.filter((h) => h.id.startsWith('mf-')).length >= TETO) throw new Error('Limite de inclusões atingido');

  const hoje = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo' }).format(new Date());
  const texto = (p.description ?? '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

  const { error: erro } = await sb.from('lia_hqs').insert({
    id: `mf-${id}`,
    titulo: p.productName,
    autores: p.Autor?.join(', ') ?? null,
    editora: p.brand,
    isbn,
    situacao,
    categoria: CATEGORIAS.includes(cat) ? cat : 'Outras',
    sinopse: texto ? (texto.length > 320 ? `${texto.slice(0, 320).replace(/\s\S*$/, '')}…` : texto) : null,
    capa: p.items[0].images[0]?.imageUrl ?? null,
    ordem: Math.max(0, ...todas.map((h) => h.ordem ?? 0)) + 1,
    precos_em: hoje,
  });
  if (erro) throw new Error(erro.message);
  revalidatePath('/', 'layout');
  redirect(`/hqs/mf-${id}`);
}

// Só dá para remover o que foi incluído pela própria LIA.
export async function remover(dados: FormData) {
  const id = String(dados.get('id') ?? '');
  if (!/^mf-\d{1,12}$/.test(id)) throw new Error('Essa HQ não pode ser removida por aqui');
  const { error } = await banco().from('lia_hqs').delete().eq('id', id);
  if (error) throw new Error(error.message);
  revalidatePath('/', 'layout');
  redirect('/hqs/estante');
}
