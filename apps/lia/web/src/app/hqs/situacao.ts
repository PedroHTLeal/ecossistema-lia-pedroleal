'use server';

import { revalidatePath } from 'next/cache';
import { banco } from '@/lib/acesso';

// G26: só estas mudanças de situação são aceitas.
const MUDANCAS: Record<string, [de: string, para: string]> = {
  comprei: ['quero', 'tenho'],
  desfazerCompra: ['tenho', 'quero'],
  queroSugestao: ['sugestao', 'quero'],
  liSugestao: ['sugestao', 'lida'],
  voltarSugestao: ['quero', 'sugestao'],
  semInteresse: ['sugestao', 'recusada'],
  desfazerRecusa: ['recusada', 'sugestao'],
  desfazerLeitura: ['lida', 'sugestao'],
};

export async function mudar(dados: FormData) {
  const id = String(dados.get('id') ?? '');
  const mudanca = MUDANCAS[String(dados.get('acao') ?? '')];
  if (!mudanca || !/^[a-z0-9-]{1,40}$/.test(id)) throw new Error('Pedido inválido');
  const [de, para] = mudanca;
  let pedido = banco().from('lia_hqs').update({ situacao: para }).eq('id', id).eq('situacao', de);
  // Só volta a ser sugestão o que nasceu como sugestão (tem o motivo).
  if (para === 'sugestao') pedido = pedido.not('motivo', 'is', null);
  const { error } = await pedido;
  if (error) throw new Error(error.message);
  revalidatePath('/', 'layout');
}
