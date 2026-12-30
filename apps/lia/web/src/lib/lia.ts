// Constantes visuais e regras da LIA, as mesmas do protótipo aprovado (v0.6.7).

export type TemaId = 'gestao' | 'ia' | 'lider' | 'tec' | 'eventos';

export const TEMAS: { id: TemaId; nome: string; cor: string; tinta: string; fundo: string }[] = [
  { id: 'gestao', nome: 'Gestão e Agilidade', cor: '#00A884', tinta: '#006B54', fundo: '#DDF7EF' },
  { id: 'ia', nome: 'Inteligência Artificial', cor: '#7C4DFF', tinta: '#5B2FD6', fundo: '#EEE8FF' },
  { id: 'lider', nome: 'Liderança e Pessoas', cor: '#FF7A1A', tinta: '#A84700', fundo: '#FFEBDC' },
  { id: 'tec', nome: 'Tecnologia e Inovação', cor: '#00B8D9', tinta: '#00707F', fundo: '#DDF7FC' },
  { id: 'eventos', nome: 'Eventos e Imersões', cor: '#FF4F8B', tinta: '#B8124E', fundo: '#FFE3EE' },
];

export const tema = (id: string) => TEMAS.find((t) => t.id === id) ?? TEMAS[0];

// C41: cada instituição tem selo, nome da plataforma e regra de certificado.
const PLAT: Record<string, { selo: string; plataforma: string; modalidade: string; certificado: string }> = {
  'Orango | Senac': { selo: 'SENAC', plataforma: 'Orango', modalidade: 'Online, autoinstrucional', certificado: 'Sim, certificado Senac (gratuito)' },
  'Escola Virtual de Governo (Enap)': { selo: 'EV.G', plataforma: 'EV.G', modalidade: 'Online, inscrição a qualquer momento', certificado: 'Sim, certificado EV.G (gratuito)' },
  'Fundação Bradesco': { selo: 'BRADESCO', plataforma: 'Escola Virtual da Fundação Bradesco', modalidade: 'Online, no seu ritmo', certificado: 'Sim, certificado da Fundação Bradesco para quem é aprovado (gratuito)' },
  Sebrae: { selo: 'SEBRAE', plataforma: 'plataforma do Sebrae', modalidade: 'Online', certificado: 'Sim, certificado digital do Sebrae (gratuito)' },
};

export const plataforma = (inst: string) =>
  PLAT[inst] ?? { selo: inst.toUpperCase().slice(0, 10), plataforma: 'plataforma do curso', modalidade: 'Online', certificado: 'Gratuito, com certificado' };

// C41: quando a instituição não publica capa, a LIA desenha uma capa neutra com o nome dela.
const CORES_CAPA: Record<string, string> = { 'Fundação Bradesco': '#3B2A7A', Sebrae: '#0B4FA8' };
export const capaNeutra = (inst: string) =>
  'data:image/svg+xml,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 225"><rect width="400" height="225" fill="${CORES_CAPA[inst] ?? '#071A3D'}"/><circle cx="330" cy="60" r="90" fill="#FFFFFF" opacity=".08"/><circle cx="60" cy="200" r="70" fill="#FFFFFF" opacity=".06"/><text x="28" y="120" font-family="Arial, sans-serif" font-size="30" font-weight="700" fill="#FFFFFF">${inst.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</text><text x="28" y="150" font-family="Arial, sans-serif" font-size="15" fill="#FFFFFF" opacity=".8">Curso gratuito com certificado</text></svg>`,
  );

// Foco da LIA (C40): cinco estágios pelos dias seguidos de estudo.
export const ESTAGIOS: [number, string, string][] = [
  [0, 'Dormindo', 'Nenhum dia seguido'],
  [1, 'Desperta', '1 a 2 dias seguidos'],
  [3, 'Focada', '3 a 6 dias seguidos'],
  [7, 'Faísca', '7 a 13 dias seguidos'],
  [14, 'Em chamas', '14 dias ou mais'],
];

export const estagioDe = (dias: number) => {
  let i = 0;
  ESTAGIOS.forEach(([min], j) => {
    if (dias >= min) i = j;
  });
  return i;
};

export function lupa(ti: number) {
  const lente = ['#24304A', '#CFE6FF', '#4DB2FF', '#FFD166', '#FF9A3D'][ti];
  const aro = ti === 0 ? '#7A86A0' : '#FFFFFF';
  const rosto = ti === 0 ? '#7A86A0' : ti >= 3 ? '#5A2A00' : '#0B2A5B';
  const olhos =
    ti === 0
      ? `<path d="M29 41h9M46 41h9" stroke="${rosto}" stroke-width="3.4" stroke-linecap="round"/><text x="66" y="22" font-family="Arial" font-weight="700" font-size="13" fill="#7A86A0">z</text><text x="75" y="13" font-family="Arial" font-weight="700" font-size="9" fill="#7A86A0">z</text>`
      : `<path d="M29 43q4.5-7 9 0M46 43q4.5-7 9 0" fill="none" stroke="${rosto}" stroke-width="3.4" stroke-linecap="round"/>` +
        (ti >= 2 ? `<path d="M35 52q7 6 14 0" fill="none" stroke="${rosto}" stroke-width="3" stroke-linecap="round"/>` : '');
  const halo = ti >= 2 ? `<circle cx="42" cy="42" r="37" fill="${lente}" opacity="${[0, 0, 0.18, 0.26, 0.34][ti]}"/>` : '';
  const brilho =
    ti === 3
      ? '<path d="M84 16l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#FFD166"/>'
      : ti === 4
        ? '<path d="M86 4c6 8 10 13 10 19a10 10 0 0 1-20 0c0-4 3-7 5-10 1 4 3 5 5 5-2-5-2-9 0-14z" fill="#FF7A1A"/><path d="M86 15c3 4 5 6 5 9a5 5 0 0 1-10 0c0-2 2-5 5-9z" fill="#FFD166"/>'
        : '';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${halo}<line x1="62" y1="62" x2="86" y2="86" stroke="${aro}" stroke-width="11" stroke-linecap="round"/><circle cx="42" cy="42" r="25" fill="${lente}" stroke="${aro}" stroke-width="8"/>${olhos}${brilho}</svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

const MESES = ['jan.', 'fev.', 'mar.', 'abr.', 'mai.', 'jun.', 'jul.', 'ago.', 'set.', 'out.', 'nov.', 'dez.'];
export const mesAno = (iso: string) => {
  const [y, m] = iso.split('-').map(Number);
  return `${MESES[m - 1]} ${y}`;
};

export const dataBR = (iso: string) => new Date(iso).toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' });
