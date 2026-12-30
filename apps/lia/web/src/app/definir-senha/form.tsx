'use client';

import { useActionState } from 'react';
import { salvarSenha, type EstadoSenha } from './acoes';

export function FormNovaSenha() {
  const [estado, enviar, enviando] = useActionState<EstadoSenha, FormData>(salvarSenha, {});
  return (
    <form action={enviar} className="entrada-form">
      <label htmlFor="senha" className="entrada-rotulo">Nova senha</label>
      <input id="senha" name="senha" type="password" autoComplete="new-password" minLength={8} required className="entrada-campo" />
      <label htmlFor="repetida" className="entrada-rotulo">Repita a senha</label>
      <input id="repetida" name="repetida" type="password" autoComplete="new-password" minLength={8} required className="entrada-campo" />
      {estado.erro ? <p role="alert" className="entrada-alerta">{estado.erro}</p> : null}
      <button type="submit" className="botao-google" disabled={enviando}>{enviando ? 'Salvando…' : 'Salvar e entrar'}</button>
    </form>
  );
}
