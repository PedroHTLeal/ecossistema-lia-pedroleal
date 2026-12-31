import { carregarHqs, ofertas, reais } from '@/lib/hqs';
import { Estante } from '../estante';

export const dynamic = 'force-dynamic';

export default async function Hqs() {
  const hqs = (await carregarHqs()).filter((h) => h.situacao === 'quero' || h.situacao === 'tenho');
  const quero = hqs.filter((h) => h.situacao === 'quero');
  const comPreco = quero.filter((h) => ofertas(h).length);
  const total = comPreco.reduce((s, h) => s + ofertas(h)[0].preco, 0);
  return (
    <>
      <header className="hq-faixa">
        <h1>Sua estante de HQs</h1>
        <ul>
          <li><b>{hqs.length - quero.length}</b>já tenho</li>
          <li><b>{quero.length}</b>quero comprar</li>
          <li><b>{reais(total)}</b>pelas {comPreco.length} com preço, sem frete</li>
        </ul>
      </header>
      <Estante hqs={hqs} />
    </>
  );
}
