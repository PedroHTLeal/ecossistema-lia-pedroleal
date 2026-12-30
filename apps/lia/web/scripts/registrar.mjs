// Usado pelas leituras agendadas (C34, G11) para gravar no banco o que o Claude leu nas plataformas.
// Roda no computador do Pedro com a chave de serviço do .env:
//   node --env-file=.env scripts/registrar.mjs progresso <curso> <módulos concluídos> ["nota da plataforma"] [--dia AAAA-MM-DD]
//   A leitura das 00:00 passa --dia com o dia que acabou (C34).
//   node --env-file=.env scripts/registrar.mjs estudo [AAAA-MM-DD]
//   node --env-file=.env scripts/registrar.mjs certificado <curso|-> "<título>" "<instituição>" <AAAA-MM> <tema> [horas] [--linkedin]
//   node --env-file=.env scripts/registrar.mjs leitura ["resumo"]
import { createClient } from '@supabase/supabase-js';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL, chave = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !chave) {
  console.error('Faltam NEXT_PUBLIC_SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY no .env.');
  process.exit(1);
}
const sb = createClient(url, chave, { auth: { persistSession: false } });
const hoje = () => new Date().toLocaleDateString('en-CA', { timeZone: 'America/Sao_Paulo' });
const falha = (e) => { if (e) { console.error(e.message); process.exit(1); } };

const brutos = process.argv.slice(2);
const iDia = brutos.indexOf('--dia');
const diaInformado = iDia >= 0 ? brutos[iDia + 1] : null;
if (diaInformado && !/^\d{4}-\d{2}-\d{2}$/.test(diaInformado)) throw new Error('--dia precisa ser AAAA-MM-DD');
const [cmd, ...args] = iDia >= 0 ? brutos.filter((_, i) => i !== iDia && i !== iDia + 1) : brutos;
const diaDoEstudo = () => diaInformado || hoje();

async function estudo(dia = hoje()) {
  falha((await sb.from('dias_estudo').upsert({ dia, origem: 'leitura' }, { onConflict: 'dia', ignoreDuplicates: true })).error);
  console.log('Dia de estudo:', dia);
}

if (cmd === 'progresso') {
  const [curso, n, nota] = args;
  const feitos = Number(n);
  if (!curso || Number.isNaN(feitos)) throw new Error('Uso: progresso <curso> <módulos concluídos> ["nota"]');
  const { data: mods, error } = await sb.from('modulos').select('posicao, concluido').eq('curso_id', curso).order('posicao');
  falha(error);
  if (!mods.length) throw new Error('Curso sem módulos no banco: ' + curso);
  const novos = mods.filter((m) => m.posicao <= feitos && !m.concluido).map((m) => m.posicao);
  if (novos.length) falha((await sb.from('modulos').update({ concluido: true, concluido_em: diaDoEstudo() }).eq('curso_id', curso).in('posicao', novos)).error);
  const muda = { matriculado: true, atualizado_em: new Date().toISOString() };
  if (nota) muda.nota_plataforma = nota;
  falha((await sb.from('cursos').update(muda).eq('id', curso)).error);
  // C27: avançar no curso conta como dia de estudo.
  if (novos.length) await estudo(diaDoEstudo());
  console.log(`${curso}: ${Math.min(feitos, mods.length)} de ${mods.length} módulos; novos hoje: ${novos.join(', ') || 'nenhum'}`);
} else if (cmd === 'estudo') {
  await estudo(args[0]);
} else if (cmd === 'certificado') {
  const [curso, titulo, inst, mes, temaId, horas] = args.filter((a) => a !== '--linkedin');
  if (!titulo || !inst || !/^\d{4}-\d{2}$/.test(mes || '') || !temaId) throw new Error('Uso: certificado <curso|-> "<título>" "<instituição>" <AAAA-MM> <tema> [horas] [--linkedin]');
  const { data: existe } = await sb.from('certificados').select('id').eq('titulo', titulo).maybeSingle();
  if (existe) console.log('Já estava no banco:', titulo);
  else {
    falha((await sb.from('certificados').insert({ curso_id: curso === '-' ? null : curso, titulo, instituicao: inst, emitido_em: mes + '-01', horas: horas ? Number(horas) : null, tema: temaId, no_linkedin: args.includes('--linkedin') })).error);
    console.log('Certificado gravado:', titulo);
  }
  // C19: quando o certificado sai, o curso vai a 100%.
  if (curso !== '-') {
    const { data: abertos } = await sb.from('modulos').select('posicao').eq('curso_id', curso).eq('concluido', false);
    if (abertos?.length) {
      falha((await sb.from('modulos').update({ concluido: true, concluido_em: diaDoEstudo() }).eq('curso_id', curso).eq('concluido', false)).error);
      await estudo(diaDoEstudo());
      console.log(`${curso}: curso marcado como 100%.`);
    }
  }
} else if (cmd === 'leitura') {
  falha((await sb.from('leituras').insert({ resumo: args[0] || null })).error);
  console.log('Leitura registrada.');
} else {
  console.error('Comandos: progresso, estudo, certificado, leitura.');
  process.exit(1);
}
