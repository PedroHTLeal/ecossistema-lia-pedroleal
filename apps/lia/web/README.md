# LIA (site)

Next.js 16 com Supabase (G3, G11). Só o Pedro entra: com e-mail e senha (o usuário é criado no Supabase, em Authentication → Users) ou, quando `LIA_GOOGLE_ATIVO=1`, pela conta Google (G14).

- `/entrar`: login da LIA.
- `/`: Início, onde se escolhe Cursos ou HQs (G12).
- `/cursos`: Painel; `/cursos/lista`, `/cursos/[id]` e `/cursos/foco`.
- `/hqs` e `/hqs/[id]`: estante de HQs e preços (G15). A tabela é criada por `supabase/migrations/0002_hqs.sql`.

## Rodar no computador

1. Copie `.env.example` para `.env` e preencha:
   - `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Supabase → Project Settings → API Keys.
   - `SUPABASE_SERVICE_ROLE_KEY`: a chave de serviço. Ela fica só no servidor e no script.
   - `LIA_EMAIL_DONO`: o e-mail do dono, o único que pode entrar.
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
