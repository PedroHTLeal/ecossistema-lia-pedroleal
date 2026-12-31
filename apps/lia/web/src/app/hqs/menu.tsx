'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function MenuHqs({ itens }: { itens: { href: string; rotulo: string; contagem?: number }[] }) {
  const atual = usePathname();
  return (
    <nav className="menu" aria-label="Seções das HQs">
      {itens.map((i) => (
        <Link key={i.href} href={i.href} aria-current={atual === i.href ? 'page' : undefined}>
          <span className="ponto" style={{ background: '#0b7fc4' }} />
          {i.rotulo}
          {i.contagem != null ? <span className="contagem">{i.contagem}</span> : null}
        </Link>
      ))}
    </nav>
  );
}
