-- LIA · Cursos v1.0: tabelas da base (C43).
-- Só o dono entra (G11): as políticas liberam leitura e escrita apenas para quem está em lia_donos.
-- A linha em lia_donos é criada pelo próprio app no primeiro login, depois de conferir o e-mail com a variável LIA_EMAIL_DONO.

create table if not exists lia_donos (
  user_id uuid primary key references auth.users (id) on delete cascade,
  criado_em timestamptz not null default now()
);

create or replace function lia_eh_dono() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from lia_donos where user_id = auth.uid());
$$;

-- Cursos e sugestões ficam na mesma tabela. situacao: 'lista' (na lista do Pedro), 'sugestao' (aguardando aprovação) ou 'dispensada'.
create table if not exists cursos (
  id text primary key,
  titulo text not null,
  instituicao text not null,
  conteudista text,
  tema text not null check (tema in ('gestao', 'ia', 'lider', 'tec', 'eventos')),
  horas integer not null default 0,
  etiquetas text[] not null default '{}',
  url text not null,
  url_estudo text,
  descricao text,
  capa_url text,
  extra jsonb not null default '{}',
  situacao text not null default 'lista' check (situacao in ('lista', 'sugestao', 'dispensada')),
  por_que text,
  matriculado boolean not null default false,
  nota_plataforma text,
  ordem integer not null default 0,
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now()
);

create table if not exists modulos (
  curso_id text not null references cursos (id) on delete cascade,
  posicao integer not null,
  titulo text not null,
  concluido boolean not null default false,
  concluido_em date,
  primary key (curso_id, posicao)
);

create table if not exists certificados (
  id bigint generated always as identity primary key,
  curso_id text references cursos (id) on delete set null,
  titulo text not null,
  instituicao text not null,
  emitido_em date not null,
  horas integer,
  tema text not null check (tema in ('gestao', 'ia', 'lider', 'tec', 'eventos')),
  no_linkedin boolean not null default false,
  fora_do_curriculo boolean not null default false,
  criado_em timestamptz not null default now()
);

-- Um dia com estudo por linha: alimenta o Foco da LIA (C17, C27, C40).
create table if not exists dias_estudo (
  dia date primary key,
  origem text not null default 'leitura'
);

-- Cada leitura agendada (C34) deixa um registro, para o app mostrar a última leitura.
create table if not exists leituras (
  id bigint generated always as identity primary key,
  feita_em timestamptz not null default now(),
  resumo text
);

alter table lia_donos enable row level security;
alter table cursos enable row level security;
alter table modulos enable row level security;
alter table certificados enable row level security;
alter table dias_estudo enable row level security;
alter table leituras enable row level security;

create policy "dono lê a si mesmo" on lia_donos for select using (user_id = auth.uid());
create policy "dono usa cursos" on cursos for all using (lia_eh_dono()) with check (lia_eh_dono());
create policy "dono usa modulos" on modulos for all using (lia_eh_dono()) with check (lia_eh_dono());
create policy "dono usa certificados" on certificados for all using (lia_eh_dono()) with check (lia_eh_dono());
create policy "dono usa dias" on dias_estudo for all using (lia_eh_dono()) with check (lia_eh_dono());
create policy "dono lê leituras" on leituras for select using (lia_eh_dono());

-- Permissões da API: o navegador só fala com o banco como usuário logado; as políticas acima decidem o resto.
revoke all on lia_donos, cursos, modulos, certificados, dias_estudo, leituras from anon;
grant select on lia_donos to authenticated;
grant select, insert, update, delete on cursos, modulos, certificados, dias_estudo to authenticated;
grant select on leituras to authenticated;
grant all on lia_donos, cursos, modulos, certificados, dias_estudo, leituras to service_role;
grant execute on function lia_eh_dono() to authenticated;
