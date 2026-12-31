-- G27: sugestão sem interesse.
alter table lia_hqs drop constraint lia_hqs_situacao_check;
alter table lia_hqs add constraint lia_hqs_situacao_check check (situacao in ('quero', 'tenho', 'sugestao', 'lida', 'recusada'));
