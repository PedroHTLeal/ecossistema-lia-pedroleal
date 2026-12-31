import Link from 'next/link';
import { carregar } from '@/lib/dados';
import { TEMAS } from '@/lib/lia';
import { CartaoCertificado } from '@/components/cartoes';

// Formulário "licenças e certificados" do LinkedIn já preenchido (C32).
const linkedin = (titulo: string, instituicao: string, iso: string) => {
  const [ano, mes] = iso.split('-').map(Number);
  const q = new URLSearchParams({ startTask: 'CERTIFICATION_NAME', name: titulo, organizationName: instituicao, issueYear: String(ano), issueMonth: String(mes) });
  return `https://www.linkedin.com/profile/add?${q}`;
};

export default async function Certificados({ searchParams }: PageProps<'/cursos/certificados'>) {
  const pedido = (await searchParams).tema;
  const sel = TEMAS.find((t) => t.id === pedido)?.id ?? 'todos';
  const d = await carregar();
  const lista = d.certificados.filter((k) => sel === 'todos' || k.tema === sel);
  const horas = d.certificados.reduce((s, k) => s + (Number(k.horas) || 0), 0);
  return (
    <>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <span className="rotulo">SUA COLEÇÃO</span>
        <h1>Certificados</h1>
        <p className="suave">{d.certificados.length} certificados, {horas} h com carga horária registrada.</p>
      </div>
      <div className="pilulas">
        {[{ id: 'todos', nome: 'Todos' }, ...TEMAS].map((t) => (
          <Link key={t.id} href={t.id === 'todos' ? '/cursos/certificados' : `/cursos/certificados?tema=${t.id}`} className="pilula" aria-current={sel === t.id ? 'page' : undefined}>
            {t.nome}
          </Link>
        ))}
      </div>
      {lista.length === 0 ? <p className="suave">Nenhum certificado neste tema ainda.</p> : null}
      <div className="grade">
        {lista.map((k) => (
          <div key={k.id} className="cert">
            <CartaoCertificado k={k} />
            {k.no_linkedin ? (
              <span className="info">✓ Já está no LinkedIn</span>
            ) : (
              <a className="botao secundario" href={linkedin(k.titulo, k.instituicao, k.emitido_em)} target="_blank" rel="noopener noreferrer">Adicionar ao LinkedIn</a>
            )}
          </div>
        ))}
      </div>
    </>
  );
}
