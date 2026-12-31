import Link from 'next/link';
import { carregarHqs } from '@/lib/hqs';
import { lupa } from '@/lib/lia';
import { MenuHqs } from './menu';

export const dynamic = 'force-dynamic';

// G21: as HQs têm menu lateral, como os Cursos.
export default async function LayoutHqs({ children }: LayoutProps<'/hqs'>) {
  const hqs = await carregarHqs();
  const n = (s: string) => hqs.filter((h) => h.situacao === s).length;
  return (
    <div className="casca hq-pagina">
      <aside className="lateral">
        <Link href="/" className="voltar-lia">← Início da LIA</Link>
        <div className="marca">
          <img src="/lia-logo.png" alt="LIA" width={96} style={{ height: 'auto' }} />
          <span className="barra" />
          <span className="app">HQs</span>
        </div>
        <Link href="/hqs/tenho" className="cartao-foco">
          <span className="icone">
            <img src={lupa(2)} alt="" width={52} height={52} className="respira" />
            <span className="dias">{n('tenho')}</span>
          </span>
          <span style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.12em', color: '#9CC9FF' }}>SUA COLEÇÃO</span>
            <span className="redondo" style={{ fontSize: 19, fontWeight: 600 }}>{n('tenho')} na estante</span>
            <span style={{ fontSize: 12, color: '#C9DDF5' }}>{n('quero')} para comprar</span>
          </span>
        </Link>
        <Link href="/hqs/nova" className="botao primario">+ Incluir HQ</Link>
        <MenuHqs
          itens={[
            { href: '/hqs', rotulo: 'Painel' },
            { href: '/hqs/estante', rotulo: 'Toda a estante', contagem: n('quero') + n('tenho') },
            { href: '/hqs/quero', rotulo: 'Quero comprar', contagem: n('quero') },
            { href: '/hqs/tenho', rotulo: 'Já tenho', contagem: n('tenho') },
            { href: '/hqs/sugestoes', rotulo: 'Sugestões', contagem: n('sugestao') },
          ]}
        />
      </aside>
      <main className="conteudo hq-corpo">{children}</main>
    </div>
  );
}
