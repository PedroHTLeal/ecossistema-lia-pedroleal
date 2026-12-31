-- Configuração particular da LIA (G22). Os valores são gravados direto no banco, nunca aqui.
create table lia_config (chave text primary key, valor text not null);
alter table lia_config enable row level security;
revoke all on lia_config from anon, authenticated;

-- G23: preço visto no Mercado Livre.
alter table lia_hqs add column preco_ml numeric, add column link_ml text, add column titulo_ml text, add column ml_em date;
