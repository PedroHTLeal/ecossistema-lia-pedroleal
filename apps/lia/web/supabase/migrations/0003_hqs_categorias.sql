-- HQs (G19): categoria, sinopse e sugestões.
alter table lia_hqs add column categoria text, add column sinopse text, add column motivo text;
alter table lia_hqs drop constraint lia_hqs_situacao_check;
alter table lia_hqs add constraint lia_hqs_situacao_check check (situacao in ('quero', 'tenho', 'sugestao'));
