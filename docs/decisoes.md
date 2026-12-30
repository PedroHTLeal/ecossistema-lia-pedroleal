# Decisões

Esta é a fonte da verdade sobre o que foi combinado. O agente revisor confere cada entrega contra este arquivo.
Quando uma decisão mudar, atualize aqui. Não apague a antiga: marque como ~~substituída~~ e diga por qual.

## Gerais (LIA)

| # | Decisão | Motivo | Data |
|---|---|---|---|
| G1 | O ecossistema se chama **LIA**. | Escolha do Pedro. | 2026-12-30 |
| G2 | Por enquanto, cada app é pensado como uma aplicação só, mas com login e banco prontos para o ecossistema. | Evitar refazer a base quando vierem os próximos apps. | 2026-12-30 |
| G3 | Stack: Next.js + Supabase (dados) + Google Drive (arquivos). | O Pedro já trabalha com Next.js e Supabase, e o PDF do currículo já fica no Drive. | 2026-12-30 |
| G4 | O foco é o computador. O celular é secundário (app web responsivo, instalável). | Uso principal do Pedro. | 2026-12-30 |
| G5 | Repositório público. Não commitar telefone, e-mail, documentos ou outros dados pessoais. | O repositório pode ser visto por qualquer pessoa. | 2026-12-30 |
| G6 | Versões por app, com tags `<app>-vX.Y.Z` e um CHANGELOG. | Organização por versões, pedida pelo Pedro. | 2026-12-30 |
| G5a | Exceções à G5, aprovadas pelo Pedro: o nome dele e a lista real de certificados (que já estão no currículo público) podem ficar no repositório, e os commits continuam assinados com o e-mail dele. | Decisão do Pedro. | 2026-12-30 |
| G8 | O repositório se chama `ecossistema-lia-pedroleal`. | Escolha do Pedro. | 2026-12-30 |
| G9 | A marca da LIA é a lupa com rosto sorridente + a palavra "LIA" em letras grossas e arredondadas, em azul (#1A8CFF) ou preto. Arquivo: `docs/marca/lia-logo.png`. | Logo enviado pelo Pedro. | 2026-12-30 |
| G7 | Toda entrega passa pelo agente revisor antes de ser mostrada ao Pedro. | Pedido do Pedro, para que nada fuja do combinado. | 2026-12-30 |

## App Cursos

| # | Decisão | Motivo | Data |
|---|---|---|---|
| C1 | Cursos organizados por **tema principal + etiquetas**. | É simples e flexível. | 2026-12-30 |
| C2 | Quase tudo é configurável por curso: material, forma de medir o progresso, resumo. | O Pedro respondeu "depende do curso" para esses três pontos. | 2026-12-30 |
| C3 | O progresso pode ser medido por módulos, por porcentagem ou por horas. | Consequência da C2. | 2026-12-30 |
| C4 | O curso entra no app por três caminhos: colar o link, enviar o PDF do certificado ou preencher à mão. O Pedro confere os dados antes de salvar. | Os cursos vêm de várias plataformas (Fundação Bradesco, Orango \| Senac, EV.G e outras). | 2026-12-30 |
| C5 | Vídeos de plataformas entram como link com marcações de tempo. Só os vídeos e arquivos próprios vão para o Drive. | Baixar vídeos protegidos costuma violar os termos de uso das plataformas. | 2026-12-30 |
| C6 | O resumo é opcional, e um botão pode gerar um rascunho com IA a partir das anotações. | C2. | 2026-12-30 |
| C7 | O currículo é a página HTML que o Pedro já tem. Os certificados entram na seção CERTIFICADOS, do mais recente ao mais antigo, no formato **Nome** (Instituição - mês ano). O PDF no Drive também precisa ser atualizado. | É o currículo atual do Pedro. | 2026-12-30 |
| C8 | No LinkedIn, o app gera o link "Adicionar ao perfil" já preenchido e um rascunho de post. O último clique é do Pedro. | O LinkedIn não deixa apps pessoais editarem o perfil. | 2026-12-30 |
| C9 | Visual: estrutura do projeto Oráculo (fontes, containers, organização), cores atuais por enquanto, e a fonte enviada pelo Pedro em alguns lugares. | Pedido do Pedro, para deixar o app mais apresentável. | 2026-12-30 |

## Plano de versões do app Cursos

| Versão | Entra |
|---|---|
| v0.1 | Temas, cursos, módulos, progresso, painel |
| v0.2 | Materiais, anotações, resumo |
| v0.3 | Certificados (upload e leitura do PDF) |
| v0.4 | Currículo gerado a partir dos dados |
| v0.5 | LinkedIn (link pré-preenchido e rascunho de post) |
