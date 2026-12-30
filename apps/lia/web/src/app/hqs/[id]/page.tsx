import Link from 'next/link';
import { notFound } from 'next/navigation';
import { buscaEstante, carregarHqs, icone, ofertas, reais } from '@/lib/hqs';

export const dynamic = 'force-dynamic';

export default async function Hq({ params }: PageProps<'/hqs/[id]'>) {
  const { id } = await params;
  const h = (await carregarHqs()).find((x) => x.id === id);
  if (!h) notFound();
  const lista = ofertas(h);

  return (
    <>
      <Link href={h.situacao === 'tenho' ? '/hqs?aba=tenho' : '/hqs'} className="botao secundario">← Estante</Link>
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
            {h.situacao === 'tenho' ? 'Já está na sua estante.' : 'Na sua lista de desejos.'}
            {h.isbn ? ` ISBN ${h.isbn}.` : ''}
          </p>

          <h2>Onde está mais em conta</h2>
          {lista.length ? (
            <ul className="hq-ofertas">
              {lista.map((o, i) => (
                <li key={o.loja.nome} className={i === 0 ? 'melhor' : undefined}>
                  <img src={icone(o.loja.site)} alt="" width={28} height={28} />
                  <span>
                    <a href={o.link} target="_blank" rel="noopener noreferrer">{o.loja.nome}</a>
                    {i === 0 && lista.length > 1 ? <small>Mais em conta</small> : null}
                  </span>
                  <b>{reais(o.preco)}</b>
                </li>
              ))}
            </ul>
          ) : (
            <p className="suave">
              Não achei oferta. <a href={buscaEstante(h)} target="_blank" rel="noopener noreferrer">Procurar na Estante Virtual</a>.
            </p>
          )}
          <p className="info">
            Preços vistos em {h.precos_em ? new Date(`${h.precos_em}T12:00:00`).toLocaleDateString('pt-BR') : 'data não registrada'}, sem frete.
            Na Estante Virtual o exemplar pode ser usado, e o link abre uma busca: o preço visto pode já ter sido vendido.
          </p>
        </div>
      </section>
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
