import 'server-only';
import { cache } from 'react';
import { redirect } from 'next/navigation';
import { supabaseServidor } from '@/lib/supabase/server';
import { capaNeutra, estagioDe, mesAno, plataforma, tema } from '@/lib/lia';

type CursoLinha = {
  id: string; titulo: string; instituicao: string; conteudista: string | null; tema: string; horas: number; etiquetas: string[];
  url: string; url_estudo: string | null; descricao: string | null; capa_url: string | null; extra: Record<string, string | number>;
  situacao: 'lista' | 'sugestao' | 'dispensada'; por_que: string | null; matriculado: boolean; nota_plataforma: string | null; ordem: number;
};
type ModuloLinha = { curso_id: string; posicao: number; titulo: string; concluido: boolean };
type CertLinha = { id: number; curso_id: string | null; titulo: string; instituicao: string; emitido_em: string; horas: number | null; tema: string; no_linkedin: boolean; fora_do_curriculo: boolean };

const hojeSP = () => new Date().toLocaleDateString('en-CA', { timeZone: 'America/Sao_Paulo' });
const diaAnterior = (iso: string) => {
  const d = new Date(iso + 'T12:00:00Z');
  d.setUTCDate(d.getUTCDate() - 1);
  return d.toISOString().slice(0, 10);
};

// Lê tudo uma vez por requisição. Sem sessão de dono, volta para /entrar.
export const carregar = cache(async () => {
  const sb = await supabaseServidor();
  const {
    data: { user },
  } = await sb.auth.getUser();
  if (!user) redirect('/entrar');
  const { data: ehDono } = await sb.rpc('lia_eh_dono');
  if (!ehDono) redirect('/entrar?erro=acesso');
  const [cursos, modulos, certs, dias, leitura] = await Promise.all([
    sb.from('cursos').select('*').neq('situacao', 'dispensada').order('ordem'),
    sb.from('modulos').select('curso_id, posicao, titulo, concluido').order('posicao'),
    sb.from('certificados').select('*').order('emitido_em', { ascending: false }),
    sb.from('dias_estudo').select('dia').order('dia', { ascending: false }).limit(400),
    sb.from('leituras').select('feita_em').order('feita_em', { ascending: false }).limit(1),
  ]);
  const erro = cursos.error || modulos.error || certs.error || dias.error || leitura.error;
  if (erro) throw new Error('Não consegui ler o banco: ' + erro.message);

  const mods = (modulos.data as ModuloLinha[]) ?? [];
  const certificados = ((certs.data as CertLinha[]) ?? []).map((k) => ({ ...k, data: mesAno(k.emitido_em), cor: tema(k.tema) }));

  const decorar = (c: CursoLinha) => {
    const m = mods.filter((x) => x.curso_id === c.id);
    const feitos = m.filter((x) => x.concluido).length;
    const pct = m.length ? Math.round((feitos / m.length) * 100) : 0;
    const t = tema(c.tema);
    const temCert = certificados.some((k) => k.curso_id === c.id);
    const status =
      pct === 100 ? (temCert ? 'Concluído · certificado na LIA' : 'Concluído! O Claude baixa o certificado')
        : pct > 0 ? 'Em andamento'
          : c.matriculado ? 'Matriculado · ainda não começou'
            : 'Ainda sem matrícula';
    return {
      ...c, modulos: m, feitos, pct, tema: t, temCert, status,
      capa: c.capa_url || capaNeutra(c.instituicao),
      plat: plataforma(c.instituicao),
      rank: pct * 10 + (c.matriculado ? 5 : 0),
    };
  };

  const todos = ((cursos.data as CursoLinha[]) ?? []).map(decorar);
  const lista = todos.filter((c) => c.situacao === 'lista').sort((a, b) => b.rank - a.rank || a.ordem - b.ordem);
  const abertos = lista.filter((c) => c.pct < 100);
  const concluidos = lista.filter((c) => c.pct === 100);
  const sugestoes = todos.filter((c) => c.situacao === 'sugestao');
  const outrosCerts = certificados.filter((k) => !concluidos.some((c) => c.id === k.curso_id));

  // Foco da LIA: dias seguidos até hoje (ou até ontem, se hoje ainda não teve estudo).
  const set = new Set(((dias.data as { dia: string }[]) ?? []).map((d) => d.dia));
  const hoje = hojeSP();
  const estudouHoje = set.has(hoje);
  let cursor = estudouHoje ? hoje : diaAnterior(hoje);
  let seguidos = 0;
  while (set.has(cursor)) {
    seguidos++;
    cursor = diaAnterior(cursor);
  }
  const ti = estagioDe(seguidos);

  const ultima = (leitura.data as { feita_em: string }[] | null)?.[0]?.feita_em ?? null;
  return { abertos, concluidos, sugestoes, certificados, outrosCerts, foco: { seguidos, ti, estudouHoje }, diasComEstudo: set, ultimaLeitura: ultima, hoje };
});

export type Dados = Awaited<ReturnType<typeof carregar>>;
export type Curso = Dados['abertos'][number];
