import Link from 'next/link';
import { exigirDono } from '@/lib/acesso';
import { carregar } from '@/lib/dados';
import { carregarHqs } from '@/lib/hqs';
import { lupa } from '@/lib/lia';
import { sair } from '@/app/acoes';
import { BoasVindas } from '@/components/boas-vindas';

export const dynamic = 'force-dynamic';

const saudacao = () => {
  const h = Number(new Date().toLocaleString('en-US', { hour: 'numeric', hour12: false, timeZone: 'America/Sao_Paulo' }));
  return h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite';
};

// Início da LIA: escolhe qual espaço abrir. Cursos e HQs não se misturam (G12).
export default async function Inicio() {
  const { nome } = await exigirDono();
  const d = await carregar();
  const hqs = await carregarHqs();
  const resumoHqs = `${hqs.filter((h) => h.situacao === 'quero').length} para comprar · ${hqs.filter((h) => h.situacao === 'tenho').length} na estante`;
  const emAndamento = d.abertos.filter((c) => c.pct > 0).length;
  const resumoCursos = [
    emAndamento ? `${emAndamento} em andamento` : `${d.abertos.length} na lista`,
    `${d.certificados.length} certificados`,
  ].join(' · ');
  return (
    <div className="inicio">
      <BoasVindas />
      <header className="inicio-topo">
        <img src="/lia-logo.png" alt="LIA" width={110} style={{ height: 'auto' }} />
        <form action={sair}>
          <button type="submit" className="botao secundario">Sair</button>
        </form>
      </header>

      <main className="inicio-corpo">
        <div className="inicio-ola">
          <span className="rotulo">SUA LIA</span>
          <h1>{saudacao()}{nome ? `, ${nome}` : ''}.</h1>
          <p className="suave">O que você quer abrir agora?</p>
        </div>

        <div className="espacos">
          <Link href="/cursos" className="espaco espaco-cursos">
            <span className="espaco-icone" aria-hidden="true">
              <svg viewBox="0 0 48 48"><path d="M6 17l18-9 18 9-18 9z M13 21v9c0 3 5 6 11 6s11-3 11-6v-9" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" /></svg>
            </span>
            <span className="espaco-nome redondo">Cursos</span>
            <span className="espaco-texto">Cursos com certificado, progresso e o Foco da LIA.</span>
            <span className="espaco-info">{resumoCursos}</span>
            <span className="espaco-abrir">Abrir →</span>
          </Link>

          <Link href="/hqs" className="espaco espaco-hqs">
            <span className="espaco-icone" aria-hidden="true">
              <svg viewBox="0 0 48 48"><path d="M8 9h32v24H22l-9 7v-7H8z" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" /><path d="M16 18h16M16 25h10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg>
            </span>
            <span className="espaco-nome redondo">HQs</span>
            <span className="espaco-texto">Sua estante de quadrinhos, organizada do seu jeito.</span>
            <span className="espaco-info">{resumoHqs}</span>
            <span className="espaco-abrir">Abrir →</span>
          </Link>
        </div>
      </main>

      <img src={lupa(2)} alt="" width={120} height={120} className="inicio-lupa" />
    </div>
  );
}
