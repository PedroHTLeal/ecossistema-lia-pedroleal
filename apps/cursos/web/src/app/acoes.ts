'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { supabaseServidor } from '@/lib/supabase/server';

// C20: sugestão aprovada entra na lista; dispensada some.
async function mudarSugestao(id: string, situacao: 'lista' | 'dispensada') {
  const sb = await supabaseServidor();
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

export async function sair() {
  const sb = await supabaseServidor();
  await sb.auth.signOut();
  redirect('/entrar');
}
