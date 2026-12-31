import Link from 'next/link';
import { carregar } from '@/lib/dados';
import { ESTAGIOS, dataBR, lupa } from '@/lib/lia';
import { CartaoFoco, Menu } from '@/components/menu';

export const dynamic = 'force-dynamic';

export default async function LayoutApp({ children }: LayoutProps<'/cursos'>) {
  const d = await carregar();
  const { seguidos, ti } = d.foco;
  const rotuloDias = seguidos === 1 ? '1 dia seguido' : seguidos + ' dias seguidos';
  return (
    <div className="casca">
      <aside className="lateral">
        <Link href="/" className="voltar-lia">← Início da LIA</Link>
        <div className="marca">
          <img src="/lia-logo.png" alt="LIA" width={96} style={{ height: 'auto' }} />
          <span className="barra" />
          <span className="app">CURSOS</span>
        </div>
        <CartaoFoco rotulo={`Foco da LIA: ${ESTAGIOS[ti][1]}, ${rotuloDias}. Abrir a sequência`}>
          <span className="icone">
            <img src={lupa(ti)} alt="" width={52} height={52} className="respira" />
            <span className="dias">{seguidos}</span>
          </span>
          <span style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.12em', color: '#9CC9FF' }}>FOCO DA LIA</span>
            <span className="redondo" style={{ fontSize: 19, fontWeight: 600 }}>{ESTAGIOS[ti][1]}</span>
            <span style={{ fontSize: 12, color: '#C9DDF5' }}>{seguidos ? rotuloDias : 'Estude hoje para acordá-la'}</span>
          </span>
        </CartaoFoco>
        <Menu
          itens={[
            { href: '/cursos', rotulo: 'Painel', cor: '#00A884' },
            { href: '/cursos/lista', rotulo: 'Cursos', cor: '#00A884', contagem: String(d.abertos.length) },
            { href: '/cursos/certificados', rotulo: 'Certificados', cor: '#00A884', contagem: String(d.certificados.length) },
            { href: '/cursos/curriculo', rotulo: 'Currículo', cor: '#00A884' },
          ]}
        />
        <div className="nota-lateral">
          O progresso é lido nas plataformas pelo Claude{d.ultimaLeitura ? ` (última leitura em ${dataBR(d.ultimaLeitura)})` : ''}. Nada aqui é marcado à mão.
        </div>
      </aside>
      <main className="conteudo">{children}</main>
    </div>
  );
}
