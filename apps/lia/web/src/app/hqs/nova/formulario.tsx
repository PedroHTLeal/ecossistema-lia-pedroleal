'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { CATEGORIAS, reais } from '@/lib/hqs-comum';
import { adicionar, buscar, type Busca } from './acoes';

function Enviar({ children, espera }: { children: string; espera: string }) {
  const { pending } = useFormStatus();
  return <button type="submit" className="botao primario" disabled={pending}>{pending ? espera : children}</button>;
}

export function Formulario() {
  const [estado, procurar] = useActionState(buscar, { achados: [], aviso: '' } as Busca);
  return (
    <>
      <form action={procurar} className="hq-filtros">
        <label>
          Título ou ISBN (o número abaixo do código de barras)
          <input type="search" name="termo" required minLength={3} placeholder="Ex.: Persépolis ou 9788535911626" />
        </label>
        <Enviar espera="Procurando…">Procurar</Enviar>
      </form>
      <p className="suave" aria-live="polite">{estado.aviso}</p>
      <ul className="hq-achados">
        {estado.achados.map((a) => (
          <li key={a.id} className="painel-branco">
            {a.capa ? <img src={a.capa} alt="" /> : <span />}
            <div>
              <strong>{a.titulo}</strong>
              <span className="info">{[a.autores, a.editora].filter(Boolean).join(' · ')}</span>
              <span className="info">{a.preco != null ? `Referência na Martins Fontes: ${reais(a.preco)}` : 'Indisponível na Martins Fontes'}</span>
              <form action={adicionar}>
                <input type="hidden" name="id" value={a.id} />
                <label>
                  Categoria
                  <select name="categoria" defaultValue="Outras">
                    {CATEGORIAS.map((c) => <option key={c}>{c}</option>)}
                  </select>
                </label>
                <label>
                  Situação
                  <select name="situacao" defaultValue="quero">
                    <option value="quero">Quero comprar</option>
                    <option value="tenho">Já tenho</option>
                  </select>
                </label>
                <Enviar espera="Incluindo…">Incluir na estante</Enviar>
              </form>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
