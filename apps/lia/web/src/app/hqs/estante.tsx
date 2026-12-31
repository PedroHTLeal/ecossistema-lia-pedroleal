'use client';

import { useState } from 'react';
import { categoria, CATEGORIAS, ofertas, type Hq } from '@/lib/hqs-comum';
import { CartaoHq } from './cartao';

const ORDENS = [
  ['categoria', 'Por categoria'],
  ['preco', 'Menor preço'],
  ['titulo', 'Título (A a Z)'],
] as const;

const preco = (h: Hq) => ofertas(h)[0]?.preco ?? Infinity;
const semAcento = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

// Estante com filtros (G21): busca, categoria, editora e ordem.
export function Estante({ hqs }: { hqs: Hq[] }) {
  const [busca, setBusca] = useState('');
  const [cat, setCat] = useState('');
  const [editora, setEditora] = useState('');
  const [ordem, setOrdem] = useState<string>('categoria');

  const editoras = [...new Set(hqs.flatMap((h) => (h.editora ? [h.editora] : [])))].sort();
  const categorias = CATEGORIAS.filter((c) => hqs.some((h) => categoria(h) === c));
  const termo = semAcento(busca.trim());
  const lista = hqs
    .filter((h) => !cat || categoria(h) === cat)
    .filter((h) => !editora || h.editora === editora)
    .filter((h) => !termo || semAcento(`${h.titulo} ${h.autores ?? ''}`).includes(termo))
    .sort((a, b) => (ordem === 'titulo' ? a.titulo.localeCompare(b.titulo, 'pt-BR') : preco(a) - preco(b)));
  const grupos =
    ordem === 'categoria'
      ? categorias.map((c) => ({ nome: c, hqs: lista.filter((h) => categoria(h) === c) })).filter((g) => g.hqs.length)
      : lista.length
        ? [{ nome: '', hqs: lista }]
        : [];
  const filtrando = busca || cat || editora;

  return (
    <>
      <div className="hq-filtros">
        <label>
          Buscar
          <input type="search" value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Título ou autor" />
        </label>
        <label>
          Editora
          <select value={editora} onChange={(e) => setEditora(e.target.value)}>
            <option value="">Todas</option>
            {editoras.map((e) => <option key={e}>{e}</option>)}
          </select>
        </label>
        <label>
          Ordenar
          <select value={ordem} onChange={(e) => setOrdem(e.target.value)}>
            {ORDENS.map(([v, nome]) => <option key={v} value={v}>{nome}</option>)}
          </select>
        </label>
      </div>
      <div className="pilulas" role="group" aria-label="Categoria">
        {['', ...categorias].map((c) => (
          <button key={c} type="button" className="pilula" aria-pressed={cat === c} onClick={() => setCat(c)}>
            {c || 'Todas as categorias'}
          </button>
        ))}
      </div>
      <p className="info" aria-live="polite">
        {lista.length} {lista.length === 1 ? 'HQ' : 'HQs'}
        {filtrando ? (
          <button type="button" className="hq-limpar" onClick={() => { setBusca(''); setCat(''); setEditora(''); }}>
            Limpar filtros
          </button>
        ) : null}
      </p>
      {grupos.length === 0 ? <p className="suave">Nada por aqui com esses filtros.</p> : null}
      {grupos.map((g) => (
        <section key={g.nome} className="hq-prateleira">
          {g.nome ? <h2>{g.nome}</h2> : null}
          <ul className="hq-grade">
            {g.hqs.map((h) => (
              <li key={h.id}>
                <CartaoHq h={h} />
                {h.situacao === 'sugestao' && h.motivo ? <p className="info">{h.motivo}</p> : null}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
