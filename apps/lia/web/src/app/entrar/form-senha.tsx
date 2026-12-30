'use client';

import { useActionState } from 'react';
import { entrarComSenha, type EstadoEntrada } from './acoes';

export function FormSenha() {
  const [estado, enviar, enviando] = useActionState<EstadoEntrada, FormData>(entrarComSenha, {});
  return (
    <form action={enviar} className="entrada-form">
      <label htmlFor="email" className="entrada-rotulo">E-mail</label>
      <input id="email" name="email" type="email" autoComplete="username" placeholder="nome@exemplo.com" required className="entrada-campo" />
      <label htmlFor="senha" className="entrada-rotulo" style={{ marginTop: 6 }}>Senha</label>
      <input id="senha" name="senha" type="password" autoComplete="current-password" required className="entrada-campo" />
      {estado.erro ? <p role="alert" className="entrada-alerta">{estado.erro}</p> : null}
      <button type="submit" className="botao-google" disabled={enviando} style={{ marginTop: 8 }}>
        {enviando ? 'Entrando…' : 'Entrar'}
      </button>
    </form>
  );
}
