'use client';

import { useActionState } from 'react';
import { pedirPrimeiroAcesso, type EstadoPrimeiro } from './acoes';

export function PrimeiroAcesso() {
  const [estado, enviar, enviando] = useActionState<EstadoPrimeiro, FormData>(pedirPrimeiroAcesso, {});
  return (
    <details className="entrada-primeiro">
      <summary>Primeiro acesso ou esqueci a senha</summary>
      {estado.enviado ? (
        <p role="status">Se este for o e-mail da LIA, o link já foi enviado. Abra-o neste mesmo navegador.</p>
      ) : (
        <form action={enviar} className="entrada-form">
          <label htmlFor="email-primeiro" className="entrada-rotulo">E-mail</label>
          <input id="email-primeiro" name="email" type="email" autoComplete="username" required className="entrada-campo" />
          {estado.erro ? <p role="alert" className="entrada-alerta">{estado.erro}</p> : null}
          <button type="submit" className="botao secundario" disabled={enviando}>
            {enviando ? 'Enviando…' : 'Receber o link'}
          </button>
        </form>
      )}
    </details>
  );
}
