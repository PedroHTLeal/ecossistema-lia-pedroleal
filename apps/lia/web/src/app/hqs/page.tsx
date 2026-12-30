import Link from 'next/link';
import { carregarHqs, icone, ofertas, reais } from '@/lib/hqs';

export const dynamic = 'force-dynamic';

const ABAS = [
  ['quero', 'Quero comprar'],
  ['tenho', 'Já tenho'],
] as const;

// Estante de HQs (G15): na aba "Quero comprar", as mais em conta vêm primeiro.
export default async function Hqs({ searchParams }: PageProps<'/hqs'>) {
  const hqs = await carregarHqs();
  const aba = (await searchParams).aba === 'tenho' ? 'tenho' : 'quero';
  const preco = (h: (typeof hqs)[number]) => ofertas(h)[0]?.preco ?? Infinity;
  const lista = hqs.filter((h) => h.situacao === aba);
  if (aba === 'quero') lista.sort((a, b) => preco(a) - preco(b));
  const comPreco = hqs.filter((h) => h.situacao === 'quero' && ofertas(h).length);
  const total = comPreco.reduce((s, h) => s + preco(h), 0);

  return (
    <>
      <h1>Sua estante de HQs</h1>
      <p className="suave">
        {comPreco.length} HQs com preço, somando {reais(total)} na oferta mais barata de cada uma, sem frete. Para
        acrescentar uma HQ, mande a foto no chat com o Claude.
      </p>
      <nav className="hq-abas" aria-label="Situação">
        {ABAS.map(([id, nome]) => (
          <Link key={id} href={id === 'quero' ? '/hqs' : '/hqs?aba=tenho'} className="pilula" aria-current={aba === id ? 'page' : undefined}>
            {nome} ({hqs.filter((h) => h.situacao === id).length})
          </Link>
        ))}
      </nav>
      {lista.length === 0 ? <p className="suave">Nada por aqui ainda.</p> : null}
      <ul className="hq-grade">
        {lista.map((h) => {
          const [melhor] = ofertas(h);
          return (
            <li key={h.id}>
              <Link href={`/hqs/${h.id}`} className="hq-cartao">
                <span className="hq-capa">{h.capa ? <img src={h.capa} alt="" loading="lazy" /> : <span>{h.titulo}</span>}</span>
                <strong>{h.titulo}</strong>
                {h.editora ? (
                  <span className="hq-editora">
                    {h.editora_site ? <img src={icone(h.editora_site)} alt="" width={16} height={16} /> : null}
                    {h.editora}
                  </span>
                ) : null}
                {aba === 'quero' ? (
                  melhor ? (
                    <span className="hq-preco">
                      <b>{reais(melhor.preco)}</b>
                      <img src={icone(melhor.loja.site)} alt="" width={16} height={16} />
                      {melhor.loja.nome}
                    </span>
                  ) : (
                    <span className="info">Sem oferta encontrada</span>
                  )
                ) : null}
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
