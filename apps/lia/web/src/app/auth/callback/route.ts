import { NextResponse, type NextRequest } from 'next/server';
import { supabaseAdmin, supabaseServidor } from '@/lib/supabase/server';

// Volta do login com Google ou do link de primeiro acesso (G14). Só o e-mail de LIA_EMAIL_DONO entra (G11); ele vira dono no primeiro acesso.
export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl;
  const code = searchParams.get('code');
  const supabase = await supabaseServidor();
  const troca = code ? await supabase.auth.exchangeCodeForSession(code) : null;
  if (!troca || troca.error) return NextResponse.redirect(`${origin}/entrar?erro=link`);
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const dono = (process.env.LIA_EMAIL_DONO ?? '').trim().toLowerCase();
  if (!user || !dono || (user.email ?? '').toLowerCase() !== dono) {
    await supabase.auth.signOut();
    return NextResponse.redirect(`${origin}/entrar?erro=acesso`);
  }
  const { error: falhaDono } = await supabaseAdmin().from('lia_donos').upsert({ user_id: user.id }, { onConflict: 'user_id', ignoreDuplicates: true });
  if (falhaDono) return NextResponse.redirect(`${origin}/entrar?erro=link`);
  const definir = request.cookies.has('lia_definir_senha');
  const resposta = NextResponse.redirect(`${origin}${definir ? '/definir-senha' : '/'}`);
  if (definir) resposta.cookies.delete('lia_definir_senha');
  return resposta;
}
