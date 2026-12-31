import { carregarHqs } from '@/lib/hqs';
import { Estante } from '../estante';

export const dynamic = 'force-dynamic';

export default async function Pagina() {
  const hqs = (await carregarHqs()).filter((h) => h.situacao === 'tenho');
  return (
    <>
      <header className="hq-faixa">
        <h1>Já tenho</h1>
        <p>O que já está na sua estante.</p>
      </header>
      <Estante hqs={hqs} />
    </>
  );
}
