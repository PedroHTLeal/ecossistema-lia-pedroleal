import Link from 'next/link';
import { notFound } from 'next/navigation';
import { carregar } from '@/lib/dados';

export default async function Curso({ params }: PageProps<'/cursos/[id]'>) {
  const { id } = await params;
  const d = await carregar();
  const c = [...d.abertos, ...d.concluidos].find((x) => x.id === id);
  if (!c) notFound();
  const voltar = c.pct === 100 ? '/cursos?aba=concluidos' : '/cursos';
  const estudo = c.matriculado ? c.url_estudo || c.url : c.url;
  const botao = !c.matriculado ? 'Ir para a matrícula' : c.pct === 100 ? 'Rever o curso' : c.pct > 0 ? 'Continuar de onde parou' : 'Começar o curso';
  const dica = !c.matriculado ? `Abre a página do curso na ${c.plat.plataforma}. A matrícula é sua.` : `Abre direto as aulas na ${c.plat.plataforma}.`;
  const extra = c.extra as Record<string, string | number>;
  const ficha: [string, string][] = [
    ['INSTITUIÇÃO', c.instituicao],
    ['INSTRUTOR / CONTEUDISTA', c.conteudista || '—'],
    ['CARGA HORÁRIA', `${c.horas} horas`],
    ['MÓDULOS', c.modulos.length ? `${c.modulos.length} módulos` : 'Aparecem depois da matrícula'],
    ['MODALIDADE', c.plat.modalidade],
    ['CERTIFICADO', c.plat.certificado],
  ];
  if (extra.pub) ficha.push(['PARA QUEM É', String(extra.pub)]);
  if (extra.rating) ficha.push(['AVALIAÇÃO DOS ALUNOS', `${extra.rating} de 5 · ${extra.votes} avaliações`], ['LANÇAMENTO', String(extra.launch)]);
  else if (extra.cat) ficha.push(['CATEGORIA NA PLATAFORMA', String(extra.cat)]);
  const fonte = c.matriculado
    ? `Lido na ${c.plat.plataforma}: ${c.feitos} de ${c.modulos.length} módulos concluídos${c.nota_plataforma ? ` (${c.nota_plataforma})` : ''}.`
    : `Você ainda não está matriculado. Depois da matrícula, o Claude passa a ler o progresso na ${c.plat.plataforma}.`;

  return (
    <>
      <Link href={voltar} style={{ color: '#0070D1', fontWeight: 700, fontSize: 14, textDecoration: 'none' }}>← Voltar para cursos</Link>
      <div style={{ borderRadius: 24, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <div aria-hidden="true" style={{ height: 260, background: c.tema.cor, position: 'relative', overflow: 'hidden' }}>
          <img src={c.capa} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
          <span className="selo" style={{ top: 'auto', bottom: 22, right: 24 }}>{c.plat.selo}</span>
        </div>
        <section style={{ padding: 32, background: c.tema.fundo, display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ flex: '1 1 420px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <span className="etiqueta-tema" style={{ color: c.tema.tinta, background: '#FFFFFF' }}>{c.tema.nome}</span>
            <h1 style={{ fontSize: 32 }}>{c.titulo}</h1>
            {c.descricao ? <p style={{ color: '#3A4150' }}>{c.descricao}</p> : null}
            <span className="status" style={{ fontSize: 14, color: c.tema.tinta }}>{c.status}</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-start' }}>
            <a className="botao escuro" href={estudo} target="_blank" rel="noopener">{botao} ↗</a>
            <span className="info" style={{ maxWidth: 260 }}>{dica}</span>
          </div>
        </section>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'flex-start' }}>
        <section className="painel-branco" style={{ flex: '2 1 420px', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <h2>Módulos</h2>
          <p className="info" style={{ display: 'flex', gap: 8, alignItems: 'baseline' }}>
            <span style={{ width: 8, height: 8, borderRadius: 99, flexShrink: 0, background: c.matriculado ? '#00A884' : '#C2CBD8' }} />
            {fonte}
          </p>
          {c.modulos.length ? (
            c.modulos.map((m) => {
              const atual = c.pct > 0 && !m.concluido && m.posicao === (c.modulos.find((x) => !x.concluido)?.posicao ?? -1);
              return (
              <div key={m.posicao} className={'modulo' + (m.concluido ? ' feito' : '')}>
                <span className="marca-mod" style={{ background: m.concluido ? '#00A884' : '#FFFFFF', color: m.concluido ? '#FFFFFF' : '#5A6170', border: m.concluido ? 0 : '1.5px solid #D5DCE7' }}>
                  {m.concluido ? '✓' : m.posicao}
                </span>
                <span style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.1em' }} className="suave">MÓDULO {m.posicao}</span>
                  <span style={{ fontWeight: 600 }}>{m.titulo}</span>
                </span>
                <span style={{ fontSize: 12.5, fontWeight: 700, color: m.concluido ? '#006B54' : atual ? '#0070D1' : '#5A6170' }}>{m.concluido ? '✓ Concluído' : atual ? 'Em andamento' : 'A fazer'}</span>
              </div>
              );
            })
          ) : (
            <p className="suave">Os módulos aparecem depois da matrícula.</p>
          )}
        </section>
        <aside className="painel-branco" style={{ flex: '1 1 280px' }}>
          <dl className="ficha" style={{ margin: 0 }}>
            {ficha.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
          <a className="botao escuro" href={c.url} target="_blank" rel="noopener" style={{ marginTop: 16, width: '100%' }}>Abrir o curso no site ↗</a>
        </aside>
      </div>
    </>
  );
}
