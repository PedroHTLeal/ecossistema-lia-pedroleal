# LIA

<img src="docs/marca/lia-logo.png" alt="Logo da LIA: uma lupa com um rosto sorridente ao lado da palavra LIA" width="200">

LIA é um ecossistema de aplicações pessoais para organizar a minha vida profissional e de estudos.
Cada app resolve uma coisa só e, aos poucos, eles passam a conversar entre si.

## Apps

| App | O que faz | Estado |
|---|---|---|
| [Cursos](apps/cursos/) | Cursos com certificado: temas, progresso, materiais, resumos, certificados, currículo e LinkedIn | v1.0 no ar, sem login (G17) |
| HQs | Estante pessoal de HQs | Estante v0.4: painel, botões, vídeos e frete da Estante Virtual (G15, G21 a G26) |

Os dois ficam no mesmo site da LIA ([`apps/lia/web`](apps/lia/web/)): [ecossistema-lia.vercel.app](https://ecossistema-lia.vercel.app) abre o Início, onde se escolhe Cursos ou HQs (G12, G17).

## Stack

- **Next.js** para a interface web, feita para o computador e adaptada ao celular
- **Supabase** para os dados (cursos, temas, progresso, anotações)
- **Google Drive** para os arquivos (PDFs, slides, certificados, vídeos próprios)

## Como o repositório é organizado

```
apps/<app>/            código e documentação de cada app
docs/decisoes.md       decisões tomadas e o motivo de cada uma
CHANGELOG.md           o que mudou em cada versão
.claude/agents/        agentes usados no desenvolvimento (ex.: o revisor)
```

## Versões

Cada app tem as próprias versões, marcadas com tags no formato `<app>-vX.Y.Z`
(por exemplo, `cursos-v0.1.0`). Um protótipo ganha o sufixo `-prototipo`.
O [CHANGELOG](CHANGELOG.md) descreve cada uma.
