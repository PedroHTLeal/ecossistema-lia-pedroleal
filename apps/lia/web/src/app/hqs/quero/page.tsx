import { carregarHqs } from '@/lib/hqs';
import { Abas } from '../abas';
import { Estante } from '../estante';

export const dynamic = 'force-dynamic';

export default async function Pagina() {
  const hqs = (await carregarHqs()).filter((h) => h.situacao === 'quero');
  return (
    <>
      <header className="hq-faixa">
        <h1>Wishlist</h1>
        <p>O que você quer. O preço mostrado é o mais em conta que achei; o da Estante Virtual já inclui o frete.</p>
      </header>
      <Abas atual="/hqs/quero" />
      <Estante hqs={hqs} />
    </>
  );
}
