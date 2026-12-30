'use server';

import { revalidatePath } from 'next/cache';
import { banco } from '@/lib/acesso';

// C20: sugestão aprovada entra na lista; dispensada some.
async function mudarSugestao(id: string, situacao: 'lista' | 'dispensada') {
  const sb = banco();
  const { error } = await sb.from('cursos').update({ situacao, atualizado_em: new Date().toISOString() }).eq('id', id).eq('situacao', 'sugestao');
  if (error) throw new Error(error.message);
  revalidatePath('/', 'layout');
}

export async function aprovarSugestao(id: string) {
  await mudarSugestao(id, 'lista');
}

export async function dispensarSugestao(id: string) {
  await mudarSugestao(id, 'dispensada');
}
