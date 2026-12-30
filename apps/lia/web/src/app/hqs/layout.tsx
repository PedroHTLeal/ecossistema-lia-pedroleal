import Link from 'next/link';

export default function LayoutHqs({ children }: LayoutProps<'/hqs'>) {
  return (
    <div className="hq-pagina">
      <header className="hq-topo">
        <Link href="/hqs" className="marca" style={{ padding: 0, textDecoration: 'none', color: 'inherit' }}>
          <img src="/lia-logo.png" alt="LIA" width={96} style={{ height: 'auto' }} />
          <span className="barra" />
          <span className="app">HQs</span>
        </Link>
        <Link href="/" className="botao secundario">← Início da LIA</Link>
      </header>
      <main className="hq-corpo">{children}</main>
    </div>
  );
}
