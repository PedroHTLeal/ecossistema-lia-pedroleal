import 'server-only';
import { cache } from 'react';
import { supabaseAdmin } from '@/lib/supabase/server';

// G17: a LIA não tem login. O banco é lido pelo servidor com a chave de serviço, que nunca vai ao
// navegador; o acesso direto ao banco com a chave pública continua fechado (RLS).
export const banco = cache(() => supabaseAdmin());
