import { BotaoGoogle } from './botao-google';

export default async function Entrar({ searchParams }: PageProps<'/entrar'>) {
  const { erro } = await searchParams;
  return (
    <main style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
      <section className="painel-branco" style={{ maxWidth: 420, width: '100%', display: 'flex', flexDirection: 'column', gap: 18, padding: 36 }}>
        <div className="marca" style={{ padding: 0 }}>
          <img src="/lia-logo.png" alt="LIA" width={96} style={{ height: 'auto' }} />
          <span className="barra" />
          <span className="app">CURSOS</span>
        </div>
        <h1 style={{ fontSize: 28 }}>Entrar na LIA</h1>
        <p className="suave">Entre com a sua conta Google para ver seus cursos, o progresso e o Foco da LIA.</p>
        {erro ? (
          <p role="alert" style={{ color: '#B8124E', fontWeight: 600 }}>
            Esta conta não tem acesso à LIA. Entre com a conta Google do dono do app.
          </p>
        ) : null}
        <BotaoGoogle />
      </section>
    </main>
  );
}
