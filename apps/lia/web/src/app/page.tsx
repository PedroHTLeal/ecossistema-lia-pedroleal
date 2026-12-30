import Link from 'next/link';
import { carregar } from '@/lib/dados';
import { carregarHqs } from '@/lib/hqs';
import { BoasVindas } from '@/components/boas-vindas';

export const dynamic = 'force-dynamic';

const saudacao = () => {
  const h = Number(new Date().toLocaleString('en-US', { hour: 'numeric', hour12: false, timeZone: 'America/Sao_Paulo' }));
  return h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite';
};

// Início da LIA: escolhe qual espaço abrir. Cursos e HQs não se misturam (G12).
export default async function Inicio() {
  const d = await carregar();
  const hqs = await carregarHqs();
  const resumoHqs = `${hqs.filter((h) => h.situacao === 'quero').length} para comprar · ${hqs.filter((h) => h.situacao === 'tenho').length} na estante`;
  const emAndamento = d.abertos.filter((c) => c.pct > 0).length;
  const resumoCursos = [
    emAndamento ? `${emAndamento} em andamento` : `${d.abertos.length} na lista`,
    `${d.certificados.length} certificados`,
  ].join(' · ');
  // Três capas de cada espaço, para o cartão mostrar o que há dentro.
  const capasCursos = [...d.abertos, ...d.concluidos].slice(0, 3).map((c) => c.capa);
  const capasHqs = hqs.flatMap((h) => (h.capa ? [h.capa] : [])).slice(0, 3);
  const espacos = [
    { href: '/cursos', classe: 'espaco-cursos', nome: 'Cursos', texto: 'Certificados, progresso e o Foco da LIA.', info: resumoCursos, capas: capasCursos },
    { href: '/hqs', classe: 'espaco-hqs', nome: 'HQs', texto: 'Sua estante, com o preço mais em conta.', info: resumoHqs, capas: capasHqs },
  ];
  return (
    <div className="inicio">
      <BoasVindas />
      <header className="inicio-topo">
        <img src="/lia-logo.png" alt="LIA" width={190} height={66} />
      </header>

      <main className="inicio-corpo">
        <div className="inicio-ola">
          <h1>{saudacao()}, Pedro.</h1>
          <p className="suave">O que você quer abrir agora?</p>
        </div>

        <div className="espacos">
          {espacos.map((e) => (
            <Link key={e.href} href={e.href} className={`espaco ${e.classe}`}>
              <span className={`leque ${e.classe === 'espaco-hqs' ? 'leque-hq' : ''}`} aria-hidden="true">
                {e.capas.map((src, i) => (
                  <img key={i} src={src} alt="" />
                ))}
              </span>
              <span className="espaco-nome redondo">{e.nome}</span>
              <span className="espaco-texto">{e.texto}</span>
              <span className="espaco-info">{e.info}</span>
              <span className="espaco-abrir">Abrir <b aria-hidden="true">→</b></span>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
