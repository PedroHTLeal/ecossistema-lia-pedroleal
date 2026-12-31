// Painel escuro com órbitas em volta da lupa (C10, como no protótipo aprovado).
const LUGARES = [[50, 0], [97.5, 34.5], [79, 90], [21, 90], [2.5, 34.5], [97.5, 68], [2.5, 68]];

export function Orbitas({ itens }: { itens: { nome: string; cor: string }[] }) {
  return (
    <span className="orbitas" aria-hidden="true">
      <span className="anel" /><span className="anel" /><span className="anel" />
      <span className="gira">
        {itens.slice(0, LUGARES.length).map((o, i) => (
          <span key={o.nome} className="satelite" style={{ left: `${LUGARES[i][0]}%`, top: `${LUGARES[i][1]}%` }}>
            <span><i style={{ background: o.cor }} />{o.nome}</span>
          </span>
        ))}
      </span>
    </span>
  );
}
