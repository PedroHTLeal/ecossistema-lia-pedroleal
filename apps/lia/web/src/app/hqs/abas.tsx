import Link from 'next/link';

const ABAS = [
  ['/hqs', 'Todas'],
  ['/hqs/tenho', 'Estante'],
  ['/hqs/quero', 'Wishlist'],
];

export function Abas({ atual }: { atual: string }) {
  return (
    <nav className="pilulas" aria-label="O que mostrar">
      {ABAS.map(([href, nome]) => (
        <Link key={href} href={href} className="pilula" aria-current={atual === href ? 'page' : undefined}>
          {nome}
        </Link>
      ))}
    </nav>
  );
}
