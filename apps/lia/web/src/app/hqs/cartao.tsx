'use client';

import Link from 'next/link';
import { Botoes } from './botoes';
import { MARCA } from './voltar';
import { icone, ofertas, reais, type Hq } from '@/lib/hqs-comum';

function Cartao({ h }: { h: Hq }) {
  const [melhor] = ofertas(h);
  return (
    <Link href={`/hqs/${h.id}`} className="hq-cartao" onClick={() => sessionStorage.setItem(MARCA, '1')}>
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
      {h.situacao === 'quero' || h.situacao === 'sugestao' ? (
        melhor ? (
          <span className="hq-preco">
            <b>{reais(melhor.preco)}</b>
            <img src={icone(melhor.loja.site)} alt="" width={16} height={16} />
            {melhor.loja.nome}
            {melhor.loja.site === 'estantevirtual.com.br' ? (melhor.comFrete ? ' com frete' : ' sem frete') : ''}
          </span>
        ) : (
          <span className="info">Ver preço nas lojas</span>
        )
      ) : null}
      {h.situacao === 'sugestao' && h.motivo ? <span className="info">{h.motivo}</span> : null}
    </Link>
  );
}

export function CartaoHq({ h }: { h: Hq }) {
  return (
    <>
      <Cartao h={h} />
      <Botoes h={h} />
    </>
  );
}
