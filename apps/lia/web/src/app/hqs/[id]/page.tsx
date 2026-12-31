import { Voltar } from '../voltar';
import { notFound } from 'next/navigation';
import { carregarHqs, data, DESTINOS, icone, lojas, ofertas, reais } from '@/lib/hqs';
import { remover } from '../nova/acoes';
import { Botoes } from '../botoes';

export const dynamic = 'force-dynamic';

export default async function Hq({ params }: PageProps<'/hqs/[id]'>) {
  const { id } = await params;
  const h = (await carregarHqs()).find((x) => x.id === id);
  if (!h) notFound();
  const lista = lojas(h);
  const comPreco = ofertas(h).length;

  return (
    <>
      <Voltar lista={h.situacao === 'tenho' ? '/hqs/tenho' : h.situacao === 'quero' ? '/hqs/quero' : '/hqs/sugestoes'} />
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
            {h.situacao === 'tenho' ? 'Já está na sua estante.' : h.situacao === 'sugestao' ? 'Sugestão do Claude.' : h.situacao === 'lida' ? 'Você já leu.' : h.situacao === 'recusada' ? 'Sem interesse.' : 'Na sua lista de desejos.'}
            {h.categoria ? ` Categoria: ${h.categoria}.` : ''}
            {h.isbn ? ` ISBN ${h.isbn}.` : ''}
          </p>
          <Botoes h={h} />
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
                  {o.preco != null && o.loja.site === 'estantevirtual.com.br' ? <small>{o.comFrete ? 'Com frete' : 'Sem frete'}</small> : null}
                  {o.preco != null && o.loja.site === 'mercadolivre.com.br' && h.ml_em ? <small>Visto em {data(h.ml_em)}</small> : null}
                  {o.preco != null && o.loja.site === 'estantevirtual.com.br' && h.precos_em ? <small>Visto em {data(h.precos_em)}</small> : null}
                </span>
                {o.preco != null ? <b>{reais(o.preco)}</b> : <small>Só busca, sem preço lido ↗</small>}
              </li>
            ))}
          </ul>
          <p className="info">
            O preço da Estante Virtual já soma o frete; nas outras lojas é sem frete. Podem mudar, e o anúncio pode ser de livro usado ou de outra edição:
            confira antes de comprar. Onde diz "só busca", não tenho preço lido dessa loja: não achei anúncio, ou não consigo ler (a Amazon me bloqueia e a Shopee pede verificação anti-robô).
          </p>

          {h.situacao !== 'tenho' && h.preco_estante != null && (h.ev_frete_trabalho != null || h.ev_frete_casa != null) ? (
            <>
              <h2>Com frete, na Estante Virtual</h2>
              <ul className="hq-ofertas">
                {DESTINOS.filter((d) => h[d.frete] != null).map((d) => (
                  <li key={d.nome}>
                    <span>
                      {d.nome}
                      <small>
                        {reais(Number(h.preco_estante))} + {reais(Number(h[d.frete]))} de frete{h[d.chega] ? ` · chega por volta de ${h[d.chega]}` : ''}
                      </small>
                    </span>
                    <b>{reais(Number(h.preco_estante) + Number(h[d.frete]))}</b>
                  </li>
                ))}
              </ul>
              <p className="info">
                Exemplar mais barato{h.ev_vendedor ? `, de ${h.ev_vendedor}` : ''}{h.ev_em ? `, visto em ${data(h.ev_em)}` : ''}. Se ele for vendido, o preço e o frete mudam.
              </p>
            </>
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
      {h.video_id ? (
        <section className="painel-branco">
          <h2>Falando sobre o livro</h2>
          <p className="info">{h.video_titulo}</p>
          <iframe className="hq-video" src={`https://www.youtube-nocookie.com/embed/${h.video_id}`} title={h.video_titulo ?? 'Vídeo sobre a HQ'} loading="lazy" allow="encrypted-media; picture-in-picture" allowFullScreen />
        </section>
      ) : (
        <p>
          <a href={`https://www.youtube.com/results?search_query=${encodeURIComponent(`${h.titulo} HQ resenha`)}`} target="_blank" rel="noopener noreferrer">Procurar vídeos sobre este livro no YouTube</a>
        </p>
      )}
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
