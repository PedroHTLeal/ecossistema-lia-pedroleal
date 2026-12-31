# LIA (site)

Next.js 16 com Supabase (G3, G11). Não há login (G17): quem tiver o endereço abre o site.

- `/`: Início, onde se escolhe Cursos ou HQs (G12).
- `/cursos`: Painel; `/cursos/lista`, `/cursos/[id]` e `/cursos/foco`.
- `/hqs` e `/hqs/[id]`: estante de HQs e preços (G15). A tabela é criada por `supabase/migrations/0002_hqs.sql`.

## Rodar no computador

1. Copie `.env.example` para `.env` e preencha:
   - `NEXT_PUBLIC_SUPABASE_URL`: Supabase → Project Settings → API Keys.
   - `SUPABASE_SERVICE_ROLE_KEY`: a chave de serviço. Ela fica só no servidor e no script.
2. `npm install`
3. `npm run dev` e abra http://localhost:3000

O `.env` nunca vai para o repositório.

## Banco

- `supabase/migrations/0001_inicio.sql` cria as tabelas, o RLS e as permissões.
- `supabase/seed.sql` traz os dados do protótipo.
- Os dois rodam no SQL Editor do Supabase, nessa ordem.

## Leituras agendadas

As leituras das 16:30 e das 00:00 gravam no banco com o script:

```
node --env-file=.env scripts/registrar.mjs progresso <curso> <módulos concluídos> ["nota"] [--dia AAAA-MM-DD]
node --env-file=.env scripts/registrar.mjs estudo [AAAA-MM-DD]
node --env-file=.env scripts/registrar.mjs certificado <curso|-> "<título>" "<instituição>" <AAAA-MM> <tema> [horas] [--linkedin]
node --env-file=.env scripts/registrar.mjs leitura ["resumo"]
```

## Publicação

O app fica na Vercel, ligado ao GitHub, com a pasta raiz `apps/lia/web`. As mesmas variáveis do `.env` são cadastradas no painel da Vercel.

## HQs

Telas: `/hqs`, `/hqs/quero`, `/hqs/tenho`, `/hqs/sugestoes`, `/hqs/nova` (inclusão pelo catálogo) e `/hqs/[id]`. O banco segue as migrations de `supabase/migrations`, em ordem; a tabela `lia_config` guarda os CEPs do frete, gravados direto no banco.
