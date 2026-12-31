import { carregarHqs } from '@/lib/hqs';
import { Estante } from '../estante';

export const dynamic = 'force-dynamic';

export default async function Pagina() {
  const hqs = (await carregarHqs()).filter((h) => h.situacao === 'sugestao');
  return (
    <>
      <header className="hq-faixa">
        <h1>Sugestões para você</h1>
        <p>Parecidas com o que está na sua lista.</p>
      </header>
      <Estante hqs={hqs} />
    </>
  );
}
