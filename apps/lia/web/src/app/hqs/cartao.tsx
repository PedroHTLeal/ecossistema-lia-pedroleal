import Link from 'next/link';
import { icone, ofertas, reais, type Hq } from '@/lib/hqs-comum';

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
          <span className="info">Ver preço nas lojas</span>
        )
      ) : null}
    </Link>
  );
}
