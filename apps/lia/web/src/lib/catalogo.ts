import 'server-only';

// Catálogo público de uma livraria, usado só para capa, editora, ISBN e sinopse no cadastro (G26).
const LOJA = 'https://www.martinsfontespaulista.com.br';

export type Produto = {
  productId: string;
  productName: string;
  brand: string;
  linkText: string;
  description?: string;
  Autor?: string[];
  items: { itemId: string; ean: string; images: { imageUrl: string }[] }[];
};

async function pedir<T>(caminho: string): Promise<T> {
  const r = await fetch(LOJA + caminho, {
    headers: { accept: 'application/json' },
    cache: 'no-store',
    signal: AbortSignal.timeout(10000),
  });
  if (!r.ok) throw new Error(`A loja respondeu ${r.status}`);
  return (await r.json()) as T;
}

export function procurar(termo: string) {
  const digitos = termo.replace(/[\s-]/g, '');
  const filtro = /^\d{13}$/.test(digitos) ? `fq=alternateIds_Ean:${digitos}` : `ft=${encodeURIComponent(termo)}`;
  return pedir<Produto[]>(`/api/catalog_system/pub/products/search?${filtro}&_from=0&_to=11`);
}

export async function produto(id: string) {
  return (await pedir<Produto[]>(`/api/catalog_system/pub/products/search?fq=productId:${id}`))[0];
}
