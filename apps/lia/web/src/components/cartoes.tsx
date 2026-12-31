import Link from 'next/link';
import type { Curso, Dados } from '@/lib/dados';
import { aprovarSugestao, dispensarSugestao } from '@/app/acoes';

export function CartaoCurso({ c, compacto = false }: { c: Curso; compacto?: boolean }) {
  const concluido = c.pct === 100;
  return (
    <Link href={`/cursos/${c.id}`} className="cartao">
      <span className="capa" aria-hidden="true" style={{ background: c.tema.cor }}>
        <img src={c.capa} alt="" />
        {concluido ? <span className="selo esq">CONCLUÍDO</span> : null}
        <span className="selo">{c.plat.selo}</span>
      </span>
      <span className="corpo">
        <span className="etiqueta-tema" style={{ color: c.tema.tinta, background: c.tema.fundo }}>{c.tema.nome}</span>
        <span className="titulo-cartao">{c.titulo}</span>
        <span className="info">
          {c.instituicao} · {c.horas} h{!compacto && c.modulos.length ? ` · ${c.modulos.length} módulos` : ''}
        </span>
        {!compacto && !concluido ? (
          <span className="tags">{c.etiquetas.map((t) => <span key={t}>#{t}</span>)}</span>
        ) : null}
        {concluido ? (
          <>
            <span className="status" style={{ marginTop: 'auto', color: '#006B54' }}>{c.status}</span>
            <span className="info">{c.modulos.length} módulos{c.temCert ? ' · certificado' : ''}</span>
          </>
        ) : (
          <>
            <span className="barra-prog">
              <span className="trilho"><span style={{ width: `${c.pct}%`, background: c.tema.cor }} /></span>
              <b>{c.pct}%</b>
            </span>
            <span className="status" style={{ color: c.pct > 0 || c.matriculado ? '#0070D1' : '#5A6170' }}>{c.status}</span>
          </>
        )}
      </span>
    </Link>
  );
}

export function CartaoSugestao({ g }: { g: Dados['sugestoes'][number] }) {
  return (
    <div className="cartao">
      <span className="capa" aria-hidden="true" style={{ background: g.tema.cor, aspectRatio: 1.6 }}>
        <img src={g.capa} alt="" />
        <span className="selo">{g.plat.selo}</span>
      </span>
      <span className="corpo" style={{ gap: 8 }}>
        <span className="titulo-cartao" style={{ fontSize: 15 }}>{g.titulo}</span>
        <span className="info">{g.instituicao} · {g.horas} h · gratuito, com certificado</span>
        {g.por_que ? (
          <span className="porque" style={{ background: g.tema.fundo }}>
            <b style={{ color: g.tema.tinta }}>Por quê:</b> {g.por_que}
          </span>
        ) : null}
        <span className="linha-acoes">
          <form action={aprovarSugestao.bind(null, g.id)}>
            <button type="submit" className="botao primario">Aprovar</button>
          </form>
          <form action={dispensarSugestao.bind(null, g.id)}>
            <button type="submit" className="botao secundario">Agora não</button>
          </form>
        </span>
      </span>
    </div>
  );
}

export function CartaoCertificado({ k }: { k: Dados['certificados'][number] }) {
  const miolo = (
    <>
      <span className="miniatura" aria-hidden="true" style={{ background: k.cor.fundo, color: k.cor.tinta }}>
        {k.tem_previa ? (
          <img src={`/cursos/certificados/${k.id}/previa`} alt="" loading="lazy" />
        ) : (
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="9" r="6" />
            <path d="M8.5 14 7 22l5-3 5 3-1.5-8" />
          </svg>
        )}
      </span>
      <span style={{ padding: '12px 14px 14px', display: 'flex', flexDirection: 'column', gap: 2 }}>
        <span style={{ fontWeight: 700, fontSize: 14, lineHeight: 1.3 }}>{k.titulo}</span>
        <span className="info">{k.instituicao} · {k.data}</span>
        {k.fora_do_curriculo ? <span className="info">Fora do currículo</span> : null}
      </span>
    </>
  );
  // C14: com prévia, o certificado abre no clique.
  return k.tem_previa ? (
    <a className="cartao cartao-cert" href={`/cursos/certificados/${k.id}/previa`} target="_blank" rel="noopener" aria-label={`Abrir certificado: ${k.titulo}`}>{miolo}</a>
  ) : (
    <div className="cartao cartao-cert">{miolo}</div>
  );
}
