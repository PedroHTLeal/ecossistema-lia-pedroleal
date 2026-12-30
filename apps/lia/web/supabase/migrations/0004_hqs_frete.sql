-- HQs (G20): frete para o trabalho e para casa. Os CEPs não são gravados.
alter table lia_hqs
  add column frete_trabalho numeric, add column prazo_trabalho int,
  add column frete_casa numeric, add column prazo_casa int, add column frete_em date;
create table lia_hqs_pedido (
  id int primary key default 1 check (id = 1),
  hqs text[] not null,
  frete_trabalho numeric not null, prazo_trabalho int not null,
  frete_casa numeric not null, prazo_casa int not null,
  em date not null
);
alter table lia_hqs_pedido enable row level security;
revoke all on lia_hqs_pedido from anon;
