import Link from 'next/link';
import { carregarHqs, categoria, CATEGORIAS, ofertas, reais } from '@/lib/hqs';
import { Orbitas } from '@/components/orbitas';
import { lupa } from '@/lib/lia';
import { CartaoHq } from './cartao';

export const dynamic = 'force-dynamic';

// Painel das HQs, no mesmo desenho do Painel dos Cursos (G25).
export default async function PainelHqs() {
  const hqs = await carregarHqs();
  const tenho = hqs.filter((h) => h.situacao === 'tenho');
  const quero = hqs.filter((h) => h.situacao === 'quero');
  const sugestoes = hqs.filter((h) => h.situacao === 'sugestao');
  const baratas = quero.filter((h) => ofertas(h).length).sort((a, b) => ofertas(a)[0].preco - ofertas(b)[0].preco);
  const primeira = baratas[0];
  const total = baratas.reduce((s, h) => s + ofertas(h)[0].preco, 0);
  const chips = [
    { t: `${tenho.length} na estante`, bg: '#DDF7EF', cor: '#006B54' },
    { t: `${quero.length} para comprar`, bg: '#E0F2FF', cor: '#0A5F94' },
    { t: `${reais(total)} nas ${baratas.length} com preço`, bg: '#F0F3F8', cor: '#3A4150' },
    { t: `${sugestoes.length} sugestões`, bg: '#FFE3EE', cor: '#B8124E' },
  ];
  const fileiras = [
    { titulo: 'Mais em conta para comprar', href: '/hqs/quero', ver: `Ver as ${quero.length} →`, itens: baratas.slice(0, 6) },
    { titulo: 'Na sua estante', href: '/hqs/tenho', ver: 'Ver todas →', itens: tenho.slice(0, 6) },
    { titulo: 'Sugestões para você', href: '/hqs/sugestoes', ver: 'Ver todas →', itens: sugestoes.slice(0, 6) },
  ].filter((f) => f.itens.length);

  return (
    <>
      <section className="heroi">
        <div className="texto">
          <span className="rotulo">SUA COLEÇÃO</span>
          <h1>Qual vai ser a próxima, Pedro?</h1>
          <div className="pilulas">
            {chips.map((c) => <span key={c.t} className="chip" style={{ background: c.bg, color: c.cor }}>{c.t}</span>)}
          </div>
          {primeira ? (
            <Link className="botao primario" href={`/hqs/${primeira.id}`} style={{ alignSelf: 'flex-start' }}>
              A mais em conta: {primeira.titulo} · {reais(ofertas(primeira)[0].preco)}
            </Link>
          ) : null}
        </div>
        <Link href="/hqs/estante" className="noite" style={{ textDecoration: 'none' }} aria-label="Abrir a estante">
          <Orbitas
            itens={CATEGORIAS.filter((c) => hqs.some((h) => categoria(h) === c)).map((c, i) => ({
              nome: c.startsWith('Turma') ? 'Graphic MSP' : c.split(/[ ,]/)[0],
              cor: ['#00A884', '#7C4DFF', '#FF7A1A', '#00B8D9', '#FF4F8B', '#FFD166', '#4DB2FF'][i % 7],
            }))}
          />
          <img src={lupa(2)} alt="" width={150} height={150} className="respira" />
          <span className="redondo" style={{ fontSize: 22, fontWeight: 700 }}>{tenho.length + quero.length} HQS</span>
        </Link>
      </section>
      {fileiras.map((f) => (
        <section key={f.titulo} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 10, flexWrap: 'wrap' }}>
            <h2>{f.titulo}</h2>
            <Link href={f.href} style={{ color: 'var(--azul-texto)', fontWeight: 700, fontSize: 14, textDecoration: 'none' }}>{f.ver}</Link>
          </div>
          <ul className="hq-grade">
            {f.itens.map((h) => <li key={h.id}><CartaoHq h={h} /></li>)}
          </ul>
        </section>
      ))}
    </>
  );
}
