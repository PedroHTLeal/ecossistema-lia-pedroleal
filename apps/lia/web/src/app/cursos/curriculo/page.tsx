import { banco } from '@/lib/acesso';
import { carregar } from '@/lib/dados';

// C30: a seção CERTIFICADOS como fica no currículo, do mais recente ao mais antigo (C7).
export default async function Curriculo() {
  const d = await carregar();
  // O endereço do currículo fica no banco, fora do repositório.
  const { data } = await banco().from('lia_config').select('valor').eq('chave', 'url_curriculo').maybeSingle();
  const noCurriculo = d.certificados.filter((k) => !k.fora_do_curriculo);
  return (
    <>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxWidth: 680 }}>
        <span className="rotulo">SEU CURRÍCULO</span>
        <h1>Currículo</h1>
        <p className="suave">É assim que os certificados da LIA aparecem na seção CERTIFICADOS do seu currículo. Quem atualiza a página é o Claude.</p>
        {data?.valor ? (
          <a className="botao escuro" href={data.valor} target="_blank" rel="noopener noreferrer" style={{ alignSelf: 'flex-start' }}>Abrir o currículo ↗</a>
        ) : null}
      </div>
      <section className="folha" aria-label="Seção Certificados do currículo">
        <h2>CERTIFICADOS</h2>
        <ul>
          {noCurriculo.map((k) => (
            <li key={k.id}><b>{k.titulo}</b> <span>({k.instituicao} - {k.data})</span></li>
          ))}
        </ul>
      </section>
      <p className="info">{noCurriculo.length} no currículo, {d.certificados.length - noCurriculo.length} guardados só na LIA.</p>
    </>
  );
}
