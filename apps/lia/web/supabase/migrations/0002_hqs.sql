-- HQs (G15). Os dados (lista de desejos e preços) ficam só no banco, fora do repositório.
create table lia_hqs (
  id text primary key,
  titulo text not null,
  autores text,
  editora text,
  editora_site text,
  isbn text,
  situacao text not null default 'quero' check (situacao in ('quero', 'tenho')),
  loja_marcada text,
  preco_estante numeric(10,2),
  preco_livraria numeric(10,2),
  livraria_disponivel boolean not null default false,
  link_livraria text,
  capa text,
  imagens text[] not null default '{}',
  ordem int not null default 0,
  precos_em date
);
alter table lia_hqs enable row level security;
create policy "dono usa hqs" on lia_hqs for all using (lia_eh_dono()) with check (lia_eh_dono());
revoke all on lia_hqs from anon;
grant select, insert, update, delete on lia_hqs to authenticated;
grant all on lia_hqs to service_role;
