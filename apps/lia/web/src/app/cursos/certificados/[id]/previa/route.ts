import { banco } from '@/lib/acesso';

// G28: a imagem do certificado fica no banco, fora do repositório.
export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^\d{1,9}$/.test(id)) return new Response(null, { status: 404 });
  const { data } = await banco().from('certificados').select('previa').eq('id', Number(id)).maybeSingle();
  if (!data?.previa) return new Response(null, { status: 404 });
  return new Response(Buffer.from(data.previa, 'base64'), {
    headers: { 'content-type': 'image/jpeg', 'cache-control': 'private, max-age=3600', 'x-robots-tag': 'noindex' },
  });
}
