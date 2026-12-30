import { BotaoGoogle } from './botao-google';
import { FormEmail } from './form-email';
import { lupa } from '@/lib/lia';

const EM_ORBITA = ['Aprender', 'Colecionar', 'Organizar', 'Acompanhar'];

// Login da LIA no formato do Oráculo: conteúdo à esquerda e vitrine com órbita à direita (G12).
export default async function Entrar({ searchParams }: PageProps<'/entrar'>) {
  const { erro } = await searchParams;
  // O botão do Google só aparece depois que o provedor for ligado no Supabase (G14).
  const googleAtivo = process.env.LIA_GOOGLE_ATIVO === '1';
  return (
    <div className="entrada">
      <div className="entrada-painel">
        <img src="/lia-logo.png" alt="LIA" width={120} style={{ height: 'auto' }} />
        <main className="entrada-corpo">
          <div>
            <p className="rotulo">SUA CONTA</p>
            <h1>Entrar</h1>
            <p className="suave entrada-sub">
              Receba um link no seu e-mail para abrir a LIA e escolher entre os seus Cursos e as suas HQs.
            </p>
          </div>
          {erro ? (
            <p role="alert" className="entrada-alerta">
              Esta conta não tem acesso à LIA, ou o link foi aberto em outro navegador. Entre com a conta do dono.
            </p>
          ) : null}
          <div className="entrada-cartao">
            <FormEmail />
            {googleAtivo ? (
              <>
                <div className="entrada-ou"><span>ou</span></div>
                <BotaoGoogle />
              </>
            ) : null}
            <p className="entrada-apoio">Acesso pessoal: só a conta do dono entra.</p>
          </div>
        </main>
      </div>

      <aside className="vitrine" aria-hidden="true">
        <div className="orbita">
          <span className="anel anel-1" />
          <span className="anel anel-2" />
          <span className="anel anel-3" />
          <div className="anel-rotativo">
            {EM_ORBITA.map((t, i) => (
              <span key={t} className={`orbita-rotulo posicao-${i}`}>{t}</span>
            ))}
          </div>
          <span className="orbita-nucleo">
            <img src={lupa(2)} alt="" width={96} height={96} />
          </span>
        </div>
        <div className="vitrine-citacao">
          <p className="citacao">“O que você aprende e o que você coleciona, cada um no seu lugar.”</p>
          <p>Cursos com certificado e a sua estante de HQs, em espaços separados da mesma LIA.</p>
        </div>
      </aside>
    </div>
  );
}
