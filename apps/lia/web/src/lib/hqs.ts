import 'server-only';
import { banco } from '@/lib/acesso';
import type { Hq } from '@/lib/hqs-comum';

export * from '@/lib/hqs-comum';

export async function carregarHqs() {
  const { data, error } = await banco().from('lia_hqs').select('*').order('ordem');
  if (error) throw new Error(error.message);
  return (data ?? []) as Hq[];
}
