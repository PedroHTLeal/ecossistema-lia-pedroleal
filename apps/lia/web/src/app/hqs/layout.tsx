import Link from 'next/link';
import { carregarHqs, SUGESTOES_NA_TELA } from '@/lib/hqs';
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
        <Link href="/hqs" className="marca" aria-label="Toda a estante">
          <img src="/lia-logo.png" alt="LIA" width={96} style={{ height: 'auto' }} />
          <span className="barra" />
          <span className="app">HQs</span>
        </Link>
        <Link href="/hqs/nova" className="botao primario">+ Incluir HQ</Link>
        <MenuHqs
          itens={[
            { href: '/hqs', rotulo: 'Toda a estante', contagem: n('quero') + n('tenho') },
            { href: '/hqs/tenho', rotulo: 'Estante', contagem: n('tenho') },
            { href: '/hqs/quero', rotulo: 'Wishlist', contagem: n('quero') },
            { href: '/hqs/sugestoes', rotulo: 'Sugestões', contagem: Math.min(n('sugestao'), SUGESTOES_NA_TELA) },
          ]}
        />
      </aside>
      <main className="conteudo hq-corpo">{children}</main>
    </div>
  );
}
