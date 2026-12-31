// Painel escuro com órbitas em volta da lupa (C10). Os nomes têm lugar fixo para não se embolarem.
export function Orbitas({ itens }: { itens: { nome: string; cor: string }[] }) {
  return (
    <span className="orbitas" aria-hidden="true">
      <span className="anel" /><span className="anel" /><span className="anel" />
      <span className="ponto-orbita" />
      {itens.slice(0, 5).map((o, i) => (
        <span key={o.nome} className={`satelite s${i + 1}`}><i style={{ background: o.cor }} />{o.nome}</span>
      ))}
    </span>
  );
}
