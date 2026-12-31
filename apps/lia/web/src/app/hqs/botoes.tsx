import { mudar } from './situacao';
import type { Hq } from '@/lib/hqs-comum';

const BOTOES: Record<Hq['situacao'], [acao: string, texto: string, classe: string][]> = {
  quero: [['comprei', 'Já comprei', 'primario']],
  tenho: [['desfazerCompra', 'Não comprei', 'secundario']],
  sugestao: [['queroSugestao', 'Quero', 'primario'], ['liSugestao', 'Já li', 'secundario'], ['semInteresse', 'Não tenho interesse', 'secundario']],
  lida: [['desfazerLeitura', 'Não li', 'secundario']],
  recusada: [['desfazerRecusa', 'Voltar a sugerir', 'secundario']],
};

export function Botoes({ h }: { h: Hq }) {
  return (
    <div className="hq-botoes">
      {[...BOTOES[h.situacao], ...(h.situacao === 'quero' && h.motivo ? [['voltarSugestao', 'Desfazer “Quero”', 'secundario']] : [])].map(([acao, texto, classe]) => (
        <form key={acao} action={mudar}>
          <input type="hidden" name="id" value={h.id} />
          <input type="hidden" name="acao" value={acao} />
          <button type="submit" className={`botao ${classe}`}>{texto}</button>
        </form>
      ))}
    </div>
  );
}
