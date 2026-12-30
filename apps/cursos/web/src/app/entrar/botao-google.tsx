'use client';

import { useState } from 'react';
import { createBrowserClient } from '@supabase/ssr';

export function BotaoGoogle() {
  const [indo, setIndo] = useState(false);
  const entrar = async () => {
    setIndo(true);
    const sb = createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
    const { error } = await sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: `${window.location.origin}/auth/callback` } });
    if (error) setIndo(false);
  };
  return (
    <button type="button" className="botao primario" onClick={entrar} disabled={indo}>
      {indo ? 'Abrindo o Google…' : 'Entrar com Google'}
    </button>
  );
}
