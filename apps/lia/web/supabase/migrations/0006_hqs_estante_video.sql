-- G26: frete da Estante Virtual, vídeo sobre o livro e "já li".
alter table lia_hqs
  add column ev_link text, add column ev_vendedor text, add column ev_em date,
  add column ev_frete_trabalho numeric, add column ev_chega_trabalho text,
  add column ev_frete_casa numeric, add column ev_chega_casa text,
  add column video_id text, add column video_titulo text;
alter table lia_hqs drop constraint lia_hqs_situacao_check;
alter table lia_hqs add constraint lia_hqs_situacao_check check (situacao in ('quero', 'tenho', 'sugestao', 'lida'));
