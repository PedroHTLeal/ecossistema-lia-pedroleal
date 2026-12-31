'use client';

import { useRouter } from 'next/navigation';

export const MARCA = 'lia-veio-da-lista';

// Volta para a tela de antes, no mesmo ponto. Quem abriu o livro direto vai para a lista.
export function Voltar({ lista }: { lista: string }) {
  const router = useRouter();
  return (
    <button type="button" className="botao secundario" onClick={() => (sessionStorage.getItem(MARCA) ? router.back() : router.push(lista))}>
      ← Voltar
    </button>
  );
}
