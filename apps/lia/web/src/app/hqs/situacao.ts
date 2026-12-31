'use server';

import { revalidatePath } from 'next/cache';
import { banco } from '@/lib/acesso';

// G26: só estas mudanças de situação são aceitas.
const MUDANCAS: Record<string, [de: string, para: string]> = {
  comprei: ['quero', 'tenho'],
  desfazerCompra: ['tenho', 'quero'],
  queroSugestao: ['sugestao', 'quero'],
  liSugestao: ['sugestao', 'lida'],
  desfazerLeitura: ['lida', 'sugestao'],
};

export async function mudar(dados: FormData) {
  const id = String(dados.get('id') ?? '');
  const mudanca = MUDANCAS[String(dados.get('acao') ?? '')];
  if (!mudanca || !/^[a-z0-9-]{1,40}$/.test(id)) throw new Error('Pedido inválido');
  const [de, para] = mudanca;
  const { error } = await banco().from('lia_hqs').update({ situacao: para }).eq('id', id).eq('situacao', de);
  if (error) throw new Error(error.message);
  revalidatePath('/', 'layout');
}
