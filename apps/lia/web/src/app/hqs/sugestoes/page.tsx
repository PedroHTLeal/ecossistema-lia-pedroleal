import { carregarHqs, SUGESTOES_NA_TELA } from '@/lib/hqs';
import { CartaoHq } from '../cartao';

export const dynamic = 'force-dynamic';

// G27: sempre 10 na tela. As demais ficam de reserva e entram quando uma sai.
export default async function Pagina() {
  const hqs = await carregarHqs();
  const sugestoes = hqs.filter((h) => h.situacao === 'sugestao').slice(0, SUGESTOES_NA_TELA);
  const fora = hqs.filter((h) => h.situacao === 'lida' || h.situacao === 'recusada');
  return (
    <>
      <header className="hq-faixa">
        <h1>Sugestões para você</h1>
        <p>Se você quiser, vai para a wishlist. Se já leu ou não tem interesse, entra outra no lugar.</p>
      </header>
      <ul className="hq-grade">
        {sugestoes.map((h) => (
          <li key={h.id}><CartaoHq h={h} /></li>
        ))}
      </ul>
      {sugestoes.length < SUGESTOES_NA_TELA ? <p className="suave">A reserva acabou. Trago mais na próxima atualização.</p> : null}
      {fora.length ? (
        <details>
          <summary>Já li ou não tenho interesse ({fora.length})</summary>
          <ul className="hq-grade">
            {fora.map((h) => <li key={h.id}><CartaoHq h={h} /></li>)}
          </ul>
        </details>
      ) : null}
    </>
  );
}
