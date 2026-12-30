'use server';

import { cookies, headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { supabaseAdmin, supabaseServidor } from '@/lib/supabase/server';

export type EstadoEntrada = { erro?: string };

// G14: entrada por e-mail e senha. Só o e-mail de LIA_EMAIL_DONO entra; ele vira dono no primeiro acesso.
// O usuário é criado pelo Pedro no Supabase (Authentication → Users); a senha nunca passa pelo repositório.
export async function entrarComSenha(_antes: EstadoEntrada, dados: FormData): Promise<EstadoEntrada> {
  const email = String(dados.get('email') ?? '').trim().toLowerCase();
  const senha = String(dados.get('senha') ?? '');
  if (!email || !senha) return { erro: 'Preencha o e-mail e a senha.' };
  const dono = (process.env.LIA_EMAIL_DONO ?? '').trim().toLowerCase();
  const sb = await supabaseServidor();
  const { data, error } = await sb.auth.signInWithPassword({ email, password: senha });
  if (error || !data.user) return { erro: 'E-mail ou senha incorretos.' };
  if (!dono || (data.user.email ?? '').toLowerCase() !== dono) {
    await sb.auth.signOut();
    return { erro: 'Esta conta não tem acesso à LIA.' };
  }
  const { error: falhaDono } = await supabaseAdmin().from('lia_donos').upsert({ user_id: data.user.id }, { onConflict: 'user_id', ignoreDuplicates: true });
  if (falhaDono) return { erro: 'Não foi possível abrir a LIA. Tente de novo.' };
  redirect('/');
}

export type EstadoPrimeiro = { enviado?: boolean; erro?: string };

// G14: primeiro acesso ou senha esquecida. Manda um link só para o e-mail do dono (e cria o usuário
// se ainda não existir); a senha é escolhida por ele em /definir-senha.
export async function pedirPrimeiroAcesso(_antes: EstadoPrimeiro, dados: FormData): Promise<EstadoPrimeiro> {
  const email = String(dados.get('email') ?? '').trim().toLowerCase();
  if (!email) return { erro: 'Preencha o e-mail.' };
  const pausa = new Promise((r) => setTimeout(r, 1500));
  const dono = (process.env.LIA_EMAIL_DONO ?? '').trim().toLowerCase();
  if (!dono || email !== dono) {
    await pausa;
    return { enviado: true };
  }
  const h = await headers();
  const origem = `${h.get('x-forwarded-proto') ?? 'https'}://${h.get('host')}`;
  (await cookies()).set('lia_definir_senha', '1', { httpOnly: true, sameSite: 'lax', secure: origem.startsWith('https'), maxAge: 3600, path: '/' });
  const sb = await supabaseServidor();
  const { error } = await sb.auth.signInWithOtp({ email, options: { emailRedirectTo: `${origem}/auth/callback` } });
  await pausa;
  if (error) return { erro: 'Não consegui enviar o link agora. Tente de novo em alguns minutos.' };
  return { enviado: true };
}
