import 'server-only';
import { cache } from 'react';
import { redirect } from 'next/navigation';
import { supabaseServidor } from '@/lib/supabase/server';

// Toda área da LIA passa por aqui: sem sessão volta para /entrar; quem não é dono não entra (G11).
export const exigirDono = cache(async () => {
  const sb = await supabaseServidor();
  const {
    data: { user },
  } = await sb.auth.getUser();
  if (!user) redirect('/entrar');
  const { data: ehDono } = await sb.rpc('lia_eh_dono');
  if (!ehDono) redirect('/entrar?erro=acesso');
  const nome = String(user.user_metadata?.full_name || user.user_metadata?.name || '').split(' ')[0];
  return { sb, nome };
});
