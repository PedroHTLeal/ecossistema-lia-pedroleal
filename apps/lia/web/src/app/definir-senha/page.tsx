import { exigirDono } from '@/lib/acesso';
import { FormNovaSenha } from './form';

export const dynamic = 'force-dynamic';

export default async function DefinirSenha() {
  await exigirDono();
  return (
    <main className="hq-corpo" style={{ maxWidth: 440 }}>
      <img src="/lia-logo.png" alt="LIA" width={120} style={{ height: 'auto' }} />
      <section className="painel-branco">
        <h1>Crie a sua senha</h1>
        <FormNovaSenha />
      </section>
    </main>
  );
}
