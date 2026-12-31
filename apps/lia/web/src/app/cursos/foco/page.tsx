import { carregar } from '@/lib/dados';
import { ESTAGIOS, lupa } from '@/lib/lia';

const LETRAS = ['S', 'T', 'Q', 'Q', 'S', 'S', 'D'];

export default async function Foco() {
  const d = await carregar();
  const { seguidos, ti } = d.foco;
  const proximo = ESTAGIOS.find(([min]) => min > seguidos);
  // Semana de segunda a domingo, com os dias que tiveram estudo.
  const hoje = new Date(d.hoje + 'T12:00:00Z');
  const seg = new Date(hoje);
  seg.setUTCDate(hoje.getUTCDate() - ((hoje.getUTCDay() + 6) % 7));
  const semana = LETRAS.map((l, i) => {
    const dia = new Date(seg);
    dia.setUTCDate(seg.getUTCDate() + i);
    const iso = dia.toISOString().slice(0, 10);
    return { l, iso, sim: d.diasComEstudo.has(iso), hoje: iso === d.hoje };
  });
  return (
    <>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxWidth: 720 }}>
        <span className="rotulo">SUA SEQUÊNCIA</span>
        <h1>Foco da LIA</h1>
        <p className="suave">
          A LIA é uma lupa, e a lupa concentra a luz num ponto: o foco. Cada dia em que você avança num curso, ela acorda mais e o foco fica mais forte,
          até virar faísca e chama. Se passar um dia sem estudar, ela volta a dormir e a contagem recomeça.
        </p>
      </div>

      <section style={{ background: '#071A3D', color: '#FFFFFF', borderRadius: 24, padding: 32, display: 'flex', flexWrap: 'wrap', gap: 32, alignItems: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
          <img src={lupa(ti)} alt="" width={160} height={160} className="respira" />
          <span className="redondo" style={{ fontSize: 22, fontWeight: 700 }}>{seguidos} {seguidos === 1 ? 'DIA' : 'DIAS'}</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <span className="redondo" style={{ fontSize: 30, fontWeight: 700 }}>{ESTAGIOS[ti][1]}</span>
          <span style={{ color: '#C9DDF5' }}>
            {proximo ? `Faltam ${proximo[0] - seguidos} ${proximo[0] - seguidos === 1 ? 'dia' : 'dias'} para virar ${proximo[1]}.` : 'Foco máximo. Agora é manter.'}
          </span>
          <div className="semana" aria-label="Dias desta semana com estudo">
            {semana.map((s) => (
              <div key={s.iso}>
                {s.l}
                <span className={(s.sim ? 'sim' : '') + (s.hoje ? ' hoje' : '')} aria-label={s.sim ? 'estudou' : 'sem estudo'} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <h2>Como o foco cresce</h2>
        <div className="grade" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))' }}>
          {ESTAGIOS.map(([, nome, faixa], i) => (
            <div key={nome} className="painel-branco" style={{ padding: 16, borderColor: i === ti ? '#00A884' : undefined, borderWidth: i === ti ? 2 : 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <span style={{ width: 64, height: 64, borderRadius: 12, background: '#071A3D', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <img src={lupa(i)} alt="" width={48} height={48} />
              </span>
              <b>{nome}</b>
              <span className="info">{faixa}</span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
