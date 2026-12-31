import { carregarHqs } from '@/lib/hqs';
import { Estante } from '../estante';

export const dynamic = 'force-dynamic';

export default async function Pagina() {
  const hqs = (await carregarHqs()).filter((h) => h.situacao === 'quero');
  return (
    <>
      <header className="hq-faixa">
        <h1>Quero comprar</h1>
        <p>O preço mostrado é o mais em conta que achei.</p>
      </header>
      <Estante hqs={hqs} />
    </>
  );
}
