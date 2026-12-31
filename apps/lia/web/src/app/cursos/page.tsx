import Link from 'next/link';
import { carregar } from '@/lib/dados';
import { ESTAGIOS, lupa, TEMAS } from '@/lib/lia';
import { Orbitas } from '@/components/orbitas';
import { CartaoCurso, CartaoSugestao } from '@/components/cartoes';

export default async function Painel() {
  const d = await carregar();
  const { seguidos, ti, estudouHoje } = d.foco;
  const proximo = ESTAGIOS.find(([min]) => min > seguidos);
  const emAndamento = d.abertos.filter((c) => c.pct > 0).length;
  const matriculados = d.abertos.filter((c) => c.matriculado).length;
  const retomar = d.abertos.find((c) => c.matriculado && c.pct < 100);
  const lista = d.abertos.slice(0, 3);
  const hoje = new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'America/Sao_Paulo' }).toUpperCase();
  const chips = [
    { t: emAndamento ? `${emAndamento} ${emAndamento === 1 ? 'curso em andamento' : 'cursos em andamento'}` : 'Nenhum curso em andamento', bg: '#E6F2FF', cor: '#0062B8' },
    { t: `${d.abertos.length - matriculados} para se matricular`, bg: '#F0F3F8', cor: '#3A4150' },
    { t: `${d.concluidos.length} ${d.concluidos.length === 1 ? 'concluído' : 'concluídos'} na LIA`, bg: '#DDF7EF', cor: '#006B54' },
    { t: `${d.certificados.length} certificados`, bg: '#FFE3EE', cor: '#B8124E' },
  ];
  return (
    <>
      <section className="heroi">
        <div className="texto">
          <span className="rotulo">{hoje}</span>
          <h1>{estudouHoje ? 'Foco ligado, Pedro!' : 'Bora acordar a LIA hoje, Pedro?'}</h1>
          <p className="suave">
            {estudouHoje
              ? `Você estudou hoje. Volte amanhã para o foco crescer${proximo ? `: com ${proximo[0]} dias seguidos a LIA fica ${proximo[1]}.` : '.'}`
              : 'Avance num curso hoje e a LIA acorda. A cada dia seguido de estudo, o foco dela fica mais forte.'}
          </p>
          <div className="pilulas">
            {chips.map((c) => (
              <span key={c.t} className="chip" style={{ background: c.bg, color: c.cor }}>{c.t}</span>
            ))}
          </div>
          {retomar ? (
            <a className="botao primario" href={retomar.url_estudo || retomar.url} target="_blank" rel="noopener" style={{ alignSelf: 'flex-start' }}>
              {retomar.pct > 0 ? 'Voltar aos estudos' : 'Começar agora'} · {retomar.titulo}
            </a>
          ) : null}
        </div>
        <Link href="/cursos/foco" className="noite" style={{ textDecoration: 'none' }} aria-label="Abrir o Foco da LIA">
          <Orbitas itens={TEMAS} />
          <img src={lupa(ti)} alt="" width={150} height={150} className="respira" />
          <span className="redondo" style={{ fontSize: 22, fontWeight: 700 }}>
            {seguidos} {seguidos === 1 ? 'DIA' : 'DIAS'}
          </span>
        </Link>
      </section>

      <section style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 10, flexWrap: 'wrap' }}>
          <h2>{lista[0]?.pct ? 'Continue de onde parou' : 'Comece por aqui'}</h2>
          <Link href="/cursos/lista" style={{ color: '#0070D1', fontWeight: 700, fontSize: 14, textDecoration: 'none' }}>
            Ver os {d.abertos.length} cursos →
          </Link>
        </div>
        <div className="grade">{lista.map((c) => <CartaoCurso key={c.id} c={c} compacto />)}</div>
      </section>

      {d.sugestoes.length ? (
        <section style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <h2>Sugestões para você</h2>
            <p className="suave" style={{ fontSize: 13.5 }}>
              Escolhidas a partir dos cursos que você já fez e está fazendo, em várias instituições. Todas são gratuitas e dão certificado. Aprove para entrar na sua lista.
            </p>
          </div>
          <div className="grade" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))' }}>
            {d.sugestoes.map((g) => <CartaoSugestao key={g.id} g={g} />)}
          </div>
        </section>
      ) : null}
    </>
  );
}
