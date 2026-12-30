import type { NextConfig } from 'next';

// Sem Cache Components: todas as telas leem o banco a cada visita.
const nextConfig: NextConfig = {
  // G17: endereços antigos do login levam ao Início.
  async redirects() {
    return ['/entrar', '/definir-senha', '/auth/callback'].map((source) => ({ source, destination: '/', permanent: false }));
  },
};

export default nextConfig;
