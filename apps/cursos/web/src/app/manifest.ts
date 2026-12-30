import type { MetadataRoute } from 'next';

// G4: app web instalável.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'LIA · Cursos',
    short_name: 'LIA Cursos',
    lang: 'pt-BR',
    start_url: '/',
    display: 'standalone',
    background_color: '#F4F7FB',
    theme_color: '#071A3D',
    icons: [{ src: '/lia-logo.png', sizes: 'any', type: 'image/png' }],
  };
}
