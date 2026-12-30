import Link from 'next/link';
import { carregar } from '@/lib/dados';
import { TEMAS } from '@/lib/lia';
import { CartaoCertificado, CartaoCurso } from '@/components/cartoes';

export default async function Cursos({ searchParams }: PageProps<'/cursos'>) {
  const sp = await searchParams;
  const temaSel = typeof sp.tema === 'string' && TEMAS.some((t) => t.id === sp.tema) ? sp.tema : 'todos';
  const aba = sp.aba === 'concluidos' ? 'concluidos' : 'lista';
  const d = await carregar();
  const noTema = (id: string) => temaSel === 'todos' || id === temaSel;

  const abertos = d.abertos.filter((c) => noTema(c.tema.id));
  const concluidos = d.concluidos.filter((c) => noTema(c.tema.id));
  const outros = d.outrosCerts.filter((k) => noTema(k.tema));
  const link = (mud: { tema?: string; aba?: string }) => {
    const q = new URLSearchParams();
    const t = mud.tema ?? temaSel, a = mud.aba ?? aba;
    if (t !== 'todos') q.set('tema', t);
    if (a !== 'lista') q.set('aba', a);
    const s = q.toString();
    return '/cursos' + (s ? '?' + s : '');
  };

  const cartoesTema = [{ id: 'todos', nome: 'Todos os temas', cor: '#071A3D', fundo: '#E6ECF5' }, ...TEMAS].map((t) => {
    const dentro = (id: string) => t.id === 'todos' || id === t.id;
    const nLista = d.abertos.filter((c) => dentro(c.tema.id)).length;
    const nFeitos = d.certificados.filter((k) => dentro(k.tema)).length + d.concluidos.filter((c) => dentro(c.tema.id) && !c.temCert).length;
    return { ...t, nLista, nFeitos, on: temaSel === t.id };
  });

  return (
    <>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <span className="rotulo">SEUS CURSOS</span>
        <h1>Escolha um tema</h1>
        <p className="suave">O progresso vem das plataformas dos cursos: o Claude lê as páginas e grava aqui.</p>
      </div>

      <div className="grade-temas">
        {cartoesTema.map((t) => (
          <Link key={t.id} href={link({ tema: t.id })} className="cartao-tema" aria-current={t.on ? 'page' : undefined}
            style={t.on ? { background: t.fundo, borderColor: t.cor } : undefined}>
            <span className="num" style={{ background: t.cor }}>{t.nLista + t.nFeitos}</span>
            <span style={{ fontWeight: 800, fontSize: 14.5, lineHeight: 1.25 }}>{t.nome}</span>
            <span style={{ fontSize: 12 }} className="suave">{t.nLista} na lista · {t.nFeitos} concluídos</span>
          </Link>
        ))}
      </div>

      <div className="pilulas" role="tablist" aria-label="Cursos">
        <Link role="tab" aria-selected={aba === 'lista'} className="pilula" href={link({ aba: 'lista' })}>Na sua lista · {abertos.length}</Link>
        <Link role="tab" aria-selected={aba === 'concluidos'} className="pilula" href={link({ aba: 'concluidos' })}>
          Concluídos · {concluidos.length + outros.length}
        </Link>
      </div>

      {aba === 'lista' ? (
        abertos.length ? (
          <div className="grade">{abertos.map((c) => <CartaoCurso key={c.id} c={c} />)}</div>
        ) : (
          <p className="suave">Nenhum curso na lista neste tema.</p>
        )
      ) : (
        <>
          {concluidos.length ? (
            <section style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <h2>Concluídos na LIA</h2>
              <p className="suave">Tudo continua guardado no curso. Toque para abrir.</p>
              <div className="grade">{concluidos.map((c) => <CartaoCurso key={c.id} c={c} />)}</div>
            </section>
          ) : null}
          {outros.length ? (
            <section style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <h2>Outros certificados</h2>
              <p className="suave">Cursos que você fez antes da LIA ou fora dela.</p>
              <div className="grade" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))' }}>
                {outros.map((k) => <CartaoCertificado key={k.id} k={k} />)}
              </div>
            </section>
          ) : null}
          {!concluidos.length && !outros.length ? <p className="suave">Nada concluído neste tema ainda.</p> : null}
        </>
      )}
    </>
  );
}
