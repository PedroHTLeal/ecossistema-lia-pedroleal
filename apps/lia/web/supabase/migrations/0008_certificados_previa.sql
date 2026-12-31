-- G28: prévia do certificado (JPEG em base64, gravado direto no banco).
alter table certificados add column if not exists previa text;
alter table certificados add column if not exists tem_previa boolean generated always as (previa is not null) stored;
