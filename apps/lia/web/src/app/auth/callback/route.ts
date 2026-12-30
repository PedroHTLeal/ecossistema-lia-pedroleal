import { NextResponse, type NextRequest } from 'next/server';
import { supabaseAdmin, supabaseServidor } from '@/lib/supabase/server';

// Volta do login (Google ou link no e-mail, G14). Só o e-mail de LIA_EMAIL_DONO entra (G11); ele vira dono no primeiro acesso.
export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl;
  const code = searchParams.get('code');
  const supabase = await supabaseServidor();
  if (code) await supabase.auth.exchangeCodeForSession(code);
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const dono = (process.env.LIA_EMAIL_DONO ?? '').trim().toLowerCase();
  if (!user || !dono || (user.email ?? '').toLowerCase() !== dono) {
    await supabase.auth.signOut();
    return NextResponse.redirect(`${origin}/entrar?erro=acesso`);
  }
  await supabaseAdmin().from('lia_donos').upsert({ user_id: user.id }, { onConflict: 'user_id', ignoreDuplicates: true });
  return NextResponse.redirect(`${origin}/`);
}
