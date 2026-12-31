import Link from 'next/link';
import { notFound } from 'next/navigation';
import { carregarHqs, data, DESTINOS, icone, lojas, ofertas, reais } from '@/lib/hqs';
import { remover } from '../nova/acoes';

export const dynamic = 'force-dynamic';

export default async function Hq({ params }: PageProps<'/hqs/[id]'>) {
  const { id } = await params;
  const h = (await carregarHqs()).find((x) => x.id === id);
  if (!h) notFound();
  const lista = lojas(h);
  const comPreco = ofertas(h).length;

  return (
    <>
      <Link href={h.situacao === 'tenho' ? '/hqs/tenho' : h.situacao === 'sugestao' ? '/hqs/sugestoes' : '/hqs'} className="botao secundario">← Estante</Link>
      <section className={h.capa ? 'painel-branco hq-detalhe' : 'painel-branco'}>
        {h.capa ? <img className="hq-capa-grande" src={h.capa} alt={`Capa de ${h.titulo}`} /> : null}
        <div>
          <h1>{h.titulo}</h1>
          {h.autores ? <p className="suave">{h.autores}</p> : null}
          {h.editora ? (
            <p className="hq-editora grande">
              {h.editora_site ? <img src={icone(h.editora_site)} alt="" width={32} height={32} /> : null}
              {h.editora}
            </p>
          ) : null}
          <p className="info">
            {h.situacao === 'tenho' ? 'Já está na sua estante.' : h.situacao === 'sugestao' ? 'Sugestão do Claude.' : 'Na sua lista de desejos.'}
            {h.categoria ? ` Categoria: ${h.categoria}.` : ''}
            {h.isbn ? ` ISBN ${h.isbn}.` : ''}
          </p>
          {h.sinopse ? (
            <>
              <h2>Sinopse</h2>
              <p>{h.sinopse}</p>
            </>
          ) : null}

          <h2>Onde comprar</h2>
          <ul className="hq-ofertas">
            {lista.map((o, i) => (
              <li key={o.loja.nome} className={i === 0 && comPreco ? 'melhor' : undefined}>
                <img src={icone(o.loja.site)} alt="" width={28} height={28} />
                <span>
                  <a href={o.link} target="_blank" rel="noopener noreferrer">{o.loja.nome}</a>
                  {i === 0 && comPreco > 1 ? <small>Mais em conta</small> : null}
                  {o.loja.site === 'mercadolivre.com.br' && h.titulo_ml ? <small>Anúncio: {h.titulo_ml}</small> : null}
                  {o.preco != null && o.loja.site === 'mercadolivre.com.br' && h.ml_em ? <small>Visto em {data(h.ml_em)}</small> : null}
                  {o.preco != null && o.loja.site === 'estantevirtual.com.br' && h.precos_em ? <small>Visto em {data(h.precos_em)}</small> : null}
                </span>
                {o.preco != null ? <b>{reais(o.preco)}</b> : <small>Ver preço</small>}
              </li>
            ))}
          </ul>
          <p className="info">
            Preços sem frete. Podem mudar, e o anúncio pode ser de livro usado ou de outra edição:
            confira antes de comprar. Onde não há preço, o link abre a busca na loja.
          </p>

          {h.situacao !== 'tenho' && (h.frete_trabalho != null || h.frete_casa != null) && h.preco_livraria != null && h.link_livraria ? (
            <details>
              <summary>Referência com frete: Martins Fontes</summary>
              <ul className="hq-ofertas">
                {DESTINOS.filter((d) => h[d.frete] != null).map((d) => (
                  <li key={d.nome}>
                    <span>
                      {d.nome}
                      <small>
                        {reais(Number(h.preco_livraria))} + {reais(Number(h[d.frete]))} de frete · até {h[d.prazo]} dias úteis
                      </small>
                    </span>
                    <b>{reais(Number(h.preco_livraria) + Number(h[d.frete]))}</b>
                  </li>
                ))}
              </ul>
              <p className="info">
                Simulado em {h.frete_em ? data(h.frete_em) : 'data não registrada'}. <a href={h.link_livraria} target="_blank" rel="noopener noreferrer">Abrir na loja</a>.
              </p>
            </details>
          ) : null}
        </div>
      </section>
      {h.id.startsWith('mf-') ? (
        <details className="painel-branco">
          <summary>Remover da estante</summary>
          <form action={remover}>
            <p className="suave">A HQ sai da estante. Dá para incluir de novo depois.</p>
            <input type="hidden" name="id" value={h.id} />
            <button type="submit" className="botao secundario">Remover {h.titulo}</button>
          </form>
        </details>
      ) : null}
      {h.imagens.length ? (
        <section className="painel-branco">
          <h2>Por dentro</h2>
          <p className="info">Páginas do miolo publicadas pela livraria.</p>
          <div className="hq-paginas">
            {h.imagens.map((src, i) => (
              <a key={src} href={src} target="_blank" rel="noopener noreferrer">
                <img src={src} alt={`Página ${i + 1} de ${h.titulo}`} loading="lazy" />
              </a>
            ))}
          </div>
        </section>
      ) : (
        <p className="suave">Ainda não achei páginas do miolo desta HQ.</p>
      )}
    </>
  );
}
