import { carregarHqs } from '@/lib/hqs';
import { Estante } from '../estante';

export const dynamic = 'force-dynamic';

export default async function Pagina() {
  const hqs = (await carregarHqs()).filter((h) => h.situacao === 'sugestao' || h.situacao === 'lida');
  return (
    <>
      <header className="hq-faixa">
        <h1>Sugestões para você</h1>
        <p>Marque se já leu ou se quer; o que você quiser vai para a sua lista.</p>
      </header>
      <Estante hqs={hqs} />
    </>
  );
}
