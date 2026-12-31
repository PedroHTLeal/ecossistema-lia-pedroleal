import { carregarHqs } from '@/lib/hqs';
import { Abas } from './abas';
import { Estante } from './estante';

export const dynamic = 'force-dynamic';

export default async function Pagina() {
  const hqs = (await carregarHqs()).filter((h) => h.situacao === 'quero' || h.situacao === 'tenho');
  return (
    <>
      <header className="hq-faixa">
        <h1>Toda a estante</h1>
        <p>O que você já tem e o que está na sua wishlist.</p>
      </header>
      <Abas atual="/hqs" />
      <Estante hqs={hqs} />
    </>
  );
}
