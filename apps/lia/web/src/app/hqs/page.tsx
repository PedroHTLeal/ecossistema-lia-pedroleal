import Link from 'next/link';
import { exigirDono } from '@/lib/acesso';

export const dynamic = 'force-dynamic';

// Espaço das HQs (G12). Separado dos Cursos; o conteúdo entra quando o Pedro definir o que quer organizar.
export default async function Hqs() {
  await exigirDono();
  return (
    <div className="inicio">
      <header className="inicio-topo">
        <div className="marca" style={{ padding: 0 }}>
          <img src="/lia-logo.png" alt="LIA" width={96} style={{ height: 'auto' }} />
          <span className="barra" />
          <span className="app">HQs</span>
        </div>
        <Link href="/" className="botao secundario">← Início da LIA</Link>
      </header>
      <main className="inicio-corpo">
        <section className="painel-branco hq-vazio">
          <span className="espaco-icone espaco-hqs" aria-hidden="true">
            <svg viewBox="0 0 48 48"><path d="M8 9h32v24H22l-9 7v-7H8z" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" /><path d="M16 18h16M16 25h10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg>
          </span>
          <h1>Sua estante de HQs</h1>
          <p className="suave">
            Este espaço é só das HQs e não se mistura com os cursos. O que entra na estante ainda vai ser combinado com você.
          </p>
        </section>
      </main>
    </div>
  );
}
