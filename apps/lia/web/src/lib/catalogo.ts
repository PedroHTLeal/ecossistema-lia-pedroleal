import 'server-only';

// Catálogo público da Martins Fontes: busca, dados do livro e simulação de frete.
const LOJA = 'https://www.martinsfontespaulista.com.br';

export type Produto = {
  productId: string;
  productName: string;
  brand: string;
  linkText: string;
  description?: string;
  Autor?: string[];
  items: { itemId: string; ean: string; images: { imageUrl: string }[]; sellers: { commertialOffer: { Price: number; AvailableQuantity: number } }[] }[];
};

async function pedir<T>(caminho: string, corpo?: unknown): Promise<T> {
  const r = await fetch(LOJA + caminho, {
    method: corpo ? 'POST' : 'GET',
    headers: { accept: 'application/json', 'content-type': 'application/json' },
    body: corpo ? JSON.stringify(corpo) : undefined,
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

export const linkDaLoja = (p: Produto) => `${LOJA}/${p.linkText}/p`;

type Simulacao = { logisticsInfo?: { slas?: { price: number; shippingEstimate: string; deliveryChannel: string }[] }[] };

// Entrega mais barata para um CEP; null quando a loja não entrega.
export async function frete(itemId: string, cep: string) {
  const r = await pedir<Simulacao>('/api/checkout/pub/orderForms/simulation?sc=1', {
    items: [{ id: itemId, quantity: 1, seller: '1' }],
    postalCode: cep,
    country: 'BRA',
  });
  const [melhor] = (r.logisticsInfo?.[0]?.slas ?? []).filter((s) => s.deliveryChannel === 'delivery').sort((a, b) => a.price - b.price);
  return melhor ? { valor: melhor.price / 100, prazo: parseInt(melhor.shippingEstimate, 10) } : null;
}
