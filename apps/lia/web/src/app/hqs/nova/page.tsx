import { Formulario } from './formulario';

export default function Nova() {
  return (
    <>
      <header className="hq-faixa">
        <h1>Incluir HQ</h1>
        <p>Procure, confira a capa e inclua. Capa, editora e sinopse vêm do catálogo da Martins Fontes.</p>
      </header>
      <Formulario />
      <p className="info">
        Depois de incluir, a HQ já tem os links da Estante Virtual, Amazon, Mercado Livre e Shopee. Para eu buscar os preços e páginas do miolo, ou se não achar aqui, mande a foto da capa no chat.
      </p>
    </>
  );
}
