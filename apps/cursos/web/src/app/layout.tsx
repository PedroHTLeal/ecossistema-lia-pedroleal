import type { Metadata, Viewport } from 'next';
import { Fredoka, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

// Fontes do protótipo (C10). A Fredoka é provisória até o Pedro mandar a dele.
const texto = Plus_Jakarta_Sans({ variable: '--fonte-texto', subsets: ['latin'], weight: ['400', '500', '600', '700', '800'] });
const redonda = Fredoka({ variable: '--fonte-redonda', subsets: ['latin'], weight: ['600', '700'] });

export const metadata: Metadata = {
  title: 'LIA · Cursos',
  description: 'Cursos com certificado, do cadastro ao currículo.',
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: '#071A3D' };

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="pt-BR" className={`${texto.variable} ${redonda.variable}`}>
      <body>{children}</body>
    </html>
  );
}
