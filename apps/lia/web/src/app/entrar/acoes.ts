'use server';

import { headers } from 'next/headers';
import { supabaseServidor } from '@/lib/supabase/server';

export type EstadoLink = { enviado: boolean; erro?: string };

// G14: entrada por link no e-mail. Só manda o link para o e-mail do dono (LIA_EMAIL_DONO);
// para qualquer outro, responde igual e não envia nada, para não revelar quem é o dono.
const esperar = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function pedirLink(_antes: EstadoLink, dados: FormData): Promise<EstadoLink> {
  // Tempo de resposta parecido para qualquer e-mail, para não revelar o do dono.
  const pausa = esperar(1200);
  const email = String(dados.get('email') ?? '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { enviado: false, erro: 'Digite um e-mail válido.' };
  const dono = (process.env.LIA_EMAIL_DONO ?? '').trim().toLowerCase();
  if (!dono || email !== dono) {
    await pausa;
    return { enviado: true };
  }
  const h = await headers();
  const origem = `${h.get('x-forwarded-proto') ?? 'https'}://${h.get('host')}`;
  const sb = await supabaseServidor();
  const { error } = await sb.auth.signInWithOtp({ email, options: { emailRedirectTo: `${origem}/auth/callback` } });
  await pausa;
  if (error) return { enviado: false, erro: 'Não consegui enviar o link agora. Tente de novo em alguns minutos.' };
  return { enviado: true };
}
