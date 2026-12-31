import { carregarHqs } from '@/lib/hqs';
import { Abas } from '../abas';
import { Estante } from '../estante';

export const dynamic = 'force-dynamic';

export default async function Pagina() {
  const hqs = (await carregarHqs()).filter((h) => h.situacao === 'tenho');
  return (
    <>
      <header className="hq-faixa">
        <h1>Estante</h1>
        <p>O que você já tem.</p>
      </header>
      <Abas atual="/hqs/tenho" />
      <Estante hqs={hqs} />
    </>
  );
}
