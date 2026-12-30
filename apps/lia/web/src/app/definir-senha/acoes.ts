'use server';

import { redirect } from 'next/navigation';
import { exigirDono } from '@/lib/acesso';

export type EstadoSenha = { erro?: string };

export async function salvarSenha(_antes: EstadoSenha, dados: FormData): Promise<EstadoSenha> {
  const { sb } = await exigirDono();
  const senha = String(dados.get('senha') ?? '');
  if (senha.length < 8) return { erro: 'Use pelo menos 8 caracteres.' };
  if (senha !== String(dados.get('repetida') ?? '')) return { erro: 'As duas senhas não são iguais.' };
  const { error } = await sb.auth.updateUser({ password: senha });
  if (error) return { erro: 'Não consegui salvar a senha. Escolha outra ou peça um novo link.' };
  redirect('/');
}
