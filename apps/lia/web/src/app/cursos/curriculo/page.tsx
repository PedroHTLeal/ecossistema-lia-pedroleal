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
        <p className="suave">Os certificados da LIA entram na seção CERTIFICADOS do seu currículo, do mais recente ao mais antigo.</p>
      </div>
      <div className="cv-duas">
        <section className="folha" aria-label="Seção Certificados do currículo">
          <h2>CERTIFICADOS</h2>
          <ul>
            {noCurriculo.map((k) => (
              <li key={k.id}><b>{k.titulo}</b> <span>({k.instituicao} - {k.data})</span></li>
            ))}
          </ul>
        </section>
        <section className="cv-lado">
          <span className="chip" style={{ background: '#E6F2FF', color: '#0062B8', alignSelf: 'flex-start' }}>
            {noCurriculo.length} CERTIFICADOS NO CURRÍCULO
          </span>
          <h2>Seu currículo, sempre em dia</h2>
          <p className="suave">
            Cada curso concluído vira uma linha nova aqui. Quem atualiza a página do currículo é o Claude: você só estuda, e a LIA cuida de mostrar o resultado.
          </p>
          {data?.valor ? (
            <a className="botao escuro" href={data.valor} target="_blank" rel="noopener noreferrer" style={{ alignSelf: 'flex-start' }}>Abrir o currículo ↗</a>
          ) : null}
          <p className="info">{d.certificados.length - noCurriculo.length} guardados só na LIA, fora do currículo.</p>
        </section>
      </div>
    </>
  );
}
