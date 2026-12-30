'use client';

import { useActionState } from 'react';
import { pedirLink, type EstadoLink } from './acoes';

export function FormEmail() {
  const [estado, enviar, enviando] = useActionState<EstadoLink, FormData>(pedirLink, { enviado: false });
  if (estado.enviado) {
    return (
      <p role="status" className="entrada-ok">
        Pronto. Se este for o e-mail da LIA, o link para entrar já está na sua caixa de entrada. Abra-o neste mesmo navegador.
      </p>
    );
  }
  return (
    <form action={enviar} className="entrada-form">
      <label htmlFor="email" className="entrada-rotulo">E-mail</label>
      <input id="email" name="email" type="email" autoComplete="email" placeholder="nome@exemplo.com" required className="entrada-campo" />
      {estado.erro ? <p role="alert" className="entrada-alerta">{estado.erro}</p> : null}
      <button type="submit" className="botao-email" disabled={enviando}>
        {enviando ? 'Enviando…' : 'Receber link de entrada'}
      </button>
    </form>
  );
}
