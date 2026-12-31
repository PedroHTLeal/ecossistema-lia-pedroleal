'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

type Item = { href: string; rotulo: string; cor: string; contagem?: string };

// Destaca a seção aberta. O card do Foco é o único acesso à tela do Foco (C40).
export function Menu({ itens }: { itens: Item[] }) {
  const atual = usePathname();
  // Painel só na raiz de /cursos; "Cursos" também fica aceso no detalhe de um curso.
  const ativo = (href: string) => {
    if (href === '/cursos') return atual === '/cursos';
    if (href === '/cursos/lista') return atual.startsWith('/cursos/') && !['foco', 'certificados', 'curriculo'].some((r) => atual.startsWith(`/cursos/${r}`));
    return atual.startsWith(href);
  };
  return (
    <nav className="menu" aria-label="Seções">
      {itens.map((i) => (
        <Link key={i.href} href={i.href} aria-current={ativo(i.href) ? 'page' : undefined}>
          <span className="ponto" style={{ background: i.cor }} />
          {i.rotulo}
          {i.contagem ? <span className="contagem">{i.contagem}</span> : null}
        </Link>
      ))}
    </nav>
  );
}

export function CartaoFoco({ children, rotulo }: { children: React.ReactNode; rotulo: string }) {
  const atual = usePathname();
  return (
    <Link href="/cursos/foco" className="cartao-foco" aria-current={atual.startsWith('/cursos/foco') ? 'page' : undefined} aria-label={rotulo}>
      {children}
    </Link>
  );
}
