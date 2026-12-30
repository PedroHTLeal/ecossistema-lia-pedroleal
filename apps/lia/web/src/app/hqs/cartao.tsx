import Link from 'next/link';
import { icone, ofertas, reais, type Hq } from '@/lib/hqs';

export function CartaoHq({ h }: { h: Hq }) {
  const [melhor] = ofertas(h);
  return (
    <Link href={`/hqs/${h.id}`} className="hq-cartao">
      <span className="hq-capa">
        {h.capa ? <img src={h.capa} alt="" loading="lazy" /> : <span>{h.titulo}</span>}
        {h.situacao === 'tenho' ? <em className="hq-selo">✓ Já tenho</em> : null}
      </span>
      <strong>{h.titulo}</strong>
      {h.editora ? (
        <span className="hq-editora">
          {h.editora_site ? <img src={icone(h.editora_site)} alt="" width={16} height={16} /> : null}
          {h.editora}
        </span>
      ) : null}
      {h.situacao !== 'tenho' ? (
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
      {h.situacao !== 'tenho' && h.frete_trabalho != null && h.preco_livraria != null ? (
        <span className="info">
          Na Martins Fontes, com frete:{' '}
          {Number(h.frete_trabalho) === Number(h.frete_casa)
            ? `${reais(Number(h.preco_livraria) + Number(h.frete_casa))} (trabalho ou casa)`
            : `trabalho ${reais(Number(h.preco_livraria) + Number(h.frete_trabalho))}, casa ${reais(Number(h.preco_livraria) + Number(h.frete_casa))}`}
        </span>
      ) : null}
    </Link>
  );
}
