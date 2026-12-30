import { lupa } from '@/lib/lia';

// G16: ao abrir o Início, a LIA fica feliz por uns 2 segundos e some, mostrando a escolha.
// Só CSS; com "reduzir movimento" ligado, não aparece.
export function BoasVindas() {
  return (
    <div className="boas-vindas" aria-hidden="true">
      <div className="bv-lia">
        {[1, 2, 3].map((n) => (
          <img key={n} src={lupa(n)} alt="" className={`bv-${n}`} />
        ))}
      </div>
      <span className="redondo">Oi! Que bom te ver.</span>
    </div>
  );
}
