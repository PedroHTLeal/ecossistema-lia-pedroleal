import Link from 'next/link';
import { carregarHqs, carregarPedido, categoria, CATEGORIAS, data, DESTINOS, ofertas, reais, type Hq } from '@/lib/hqs';
import { CartaoHq } from './cartao';

export const dynamic = 'force-dynamic';

const ABAS = [
  ['todas', 'Todas'],
  ['quero', 'Quero comprar'],
  ['tenho', 'Já tenho'],
] as const;

const preco = (h: Hq) => ofertas(h)[0]?.preco ?? Infinity;

// Estante de HQs (G15, G19): prateleiras por categoria; o que já tem vem marcado.
export default async function Hqs({ searchParams }: PageProps<'/hqs'>) {
  const [hqs, pedido] = await Promise.all([carregarHqs(), carregarPedido()]);
  const pedida = (await searchParams).aba;
  const aba = pedida === 'quero' || pedida === 'tenho' ? pedida : 'todas';
  const estante = hqs.filter((h) => h.situacao !== 'sugestao');
  const sugestoes = hqs.filter((h) => h.situacao === 'sugestao');
  const lista = aba === 'todas' ? estante : estante.filter((h) => h.situacao === aba);
  const quero = estante.filter((h) => h.situacao === 'quero');
  const comPreco = quero.filter((h) => ofertas(h).length);
  const total = comPreco.reduce((s, h) => s + preco(h), 0);
  // Pedido único: só entra o que continua na lista de desejos quando o frete foi simulado.
  const noPedido = pedido ? quero.filter((h) => pedido.hqs.includes(h.id)) : [];
  const valorPedido = noPedido.reduce((s, h) => s + Number(h.preco_livraria), 0);
  const separado = noPedido.reduce((s, h) => s + Number(h.frete_trabalho), 0);
  // Na prateleira: primeiro as que já tem, depois as mais em conta.
  const prateleiras = CATEGORIAS.map((nome, i) => ({
    id: `p${i}`,
    nome,
    hqs: lista
      .filter((h) => categoria(h) === nome)
      .sort((a, b) => Number(b.situacao === 'tenho') - Number(a.situacao === 'tenho') || preco(a) - preco(b)),
  })).filter((p) => p.hqs.length);

  return (
    <>
      <h1>Sua estante de HQs</h1>
      <ul className="hq-resumo">
        <li><b>{estante.length - quero.length}</b>já tenho</li>
        <li><b>{quero.length}</b>quero comprar</li>
        <li><b>{reais(total)}</b>pelas {comPreco.length} com preço, sem frete</li>
      </ul>

      {pedido && noPedido.length === pedido.hqs.length ? (
        <section className="painel-branco hq-pedido">
          <h2>Tudo num pedido só, na Martins Fontes</h2>
          <p className="suave">As {noPedido.length} HQs da sua lista que a loja vende: {reais(valorPedido)} em livros.</p>
          <ul className="hq-resumo">
            {DESTINOS.map((d) => (
              <li key={d.nome}>
                {d.nome}
                <b>{reais(valorPedido + Number(pedido[d.frete]))}</b>
                frete {reais(Number(pedido[d.frete]))} · até {pedido[d.prazo]} dias úteis
              </li>
            ))}
          </ul>
          <p className="info">
            Uma a uma, o frete para o trabalho somaria {reais(separado)}. Simulado em {data(pedido.em)}. O prazo do pedido é o do livro que mais demora.
            Os preços da loja podem ser mais altos que os da Estante Virtual, que não entra nesta conta.
          </p>
        </section>
      ) : null}

      <details className="painel-branco hq-como">
        <summary>Como incluir uma HQ</summary>
        <ol>
          <li>Tire uma foto da capa e mande no chat com o Claude, dizendo se você já tem ou quer comprar.</li>
          <li>O Claude identifica a HQ, escreve uma sinopse, escolhe a categoria e procura os preços e páginas do miolo.</li>
          <li>Ela aparece aqui na estante.</li>
        </ol>
      </details>

      <nav className="hq-abas" aria-label="Situação">
        {ABAS.map(([id, nome]) => (
          <Link key={id} href={id === 'todas' ? '/hqs' : `/hqs?aba=${id}`} className="pilula" aria-current={aba === id ? 'page' : undefined}>
            {nome} ({id === 'todas' ? estante.length : estante.filter((h) => h.situacao === id).length})
          </Link>
        ))}
      </nav>
      <nav className="hq-abas" aria-label="Categorias">
        {prateleiras.map((p) => (
          <a key={p.id} href={`#${p.id}`} className="hq-atalho">{p.nome} ({p.hqs.length})</a>
        ))}
      </nav>

      {prateleiras.length === 0 ? <p className="suave">Nada por aqui ainda.</p> : null}
      {prateleiras.map((p) => (
        <section key={p.id} id={p.id} className="hq-prateleira">
          <h2>{p.nome}</h2>
          <ul className="hq-grade">
            {p.hqs.map((h) => (
              <li key={h.id}><CartaoHq h={h} /></li>
            ))}
          </ul>
        </section>
      ))}

      {aba === 'todas' && sugestoes.length ? (
        <section className="hq-prateleira hq-sugestoes">
          <h2>Sugestões para você</h2>
          <p className="suave">Parecidas com o que está na sua lista. Se quiser alguma, é só me dizer no chat.</p>
          <ul className="hq-grade">
            {sugestoes.map((h) => (
              <li key={h.id}>
                <CartaoHq h={h} />
                <p className="info">{h.motivo}</p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </>
  );
}
