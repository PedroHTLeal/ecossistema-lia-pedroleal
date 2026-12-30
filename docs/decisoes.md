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
| G9 | A marca da LIA é a lupa com rosto sorridente + a palavra "LIA" em letras grossas e arredondadas, em azul (#0192FF, medido no arquivo do logo) ou preto. Arquivo: `docs/marca/lia-logo.png`. | Logo enviado pelo Pedro. | 2026-12-30 |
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
| ~~C9~~ | ~~Visual: estrutura do Oráculo, cores atuais por enquanto.~~ Substituída pela C10. | | 2026-12-30 |
| C10 | Visual: estrutura do Oráculo (fonte Plus Jakarta Sans, eyebrows em maiúsculas, cards brancos com borda leve e cantos de 14 a 24 px, painel escuro com órbitas). Agora com mais cores: o azul da LIA (#0192FF), o azul-marinho #071A3D e uma cor viva por tema. A fonte arredondada Fredoka aparece nos números e destaques, perto do estilo do logo. **Provisória:** fica até o Pedro mandar o nome ou o arquivo da fonte dele. Tem animações (barras, cards, órbitas, avisos), e todas respeitam a opção "reduzir movimento" do sistema. | O Pedro pediu algo "bem bonito e bem legal de se mexer". | 2026-12-30 |
| C11 | Gamificação: 50 XP por módulo, +250 XP por curso concluído, 300 XP por certificado. Oito níveis (Curioso → Lenda), sequência de dias estudando, conquistas e avisos de XP. Missões do dia com bônus de verdade: +50 XP por concluir 1 módulo e +100 XP por avançar em 2 cursos. **Em revisão com o Pedro (2026-12-30): ele não sabe se faz sentido, já que só ele usa.** | Pedido do Pedro ("eu quero uma gamificação também"). | 2026-12-30 |
| C12 | ~~**Capas provisórias, aguardando o Pedro:** eu tinha proposto usar a imagem oficial de cada curso, mas entreguei capas desenhadas. Cada curso tem uma capa desenhada pela LIA, na cor do tema, com um ícone próprio e a sigla da plataforma. A página do curso mostra as informações essenciais: instituição, conteudista, carga horária, módulos, modalidade, certificado e público-alvo. Nos cursos da EV.G também aparecem a nota dos alunos e a data de lançamento; nos da Orango, a categoria. O público dos cursos da Orango vem do FAQ da plataforma ("não é preciso experiência prévia").~~ **Substituída pela C15.** | O Pedro pediu capa e informações essenciais. Não usamos as imagens oficiais porque o protótipo não carrega imagens de fora e o repositório é público. | 2026-12-30 |
| C13 | Telas minimalistas: um foco por tela e uma ordem clara de leitura. O Painel mostra só nível, cursos para continuar e missões do dia. Sequência e conquistas ficam na tela Conquistas. | Pedido do Pedro ("não seja algo poluído"). | 2026-12-30 |
| C14 | Na tela Certificados, cada card mostra o próprio certificado e, ao clicar, ele abre em tela grande. Os arquivos dos certificados ficam fora do repositório público (no app real, no Google Drive do Pedro); o protótipo usa cópias no artifact privado. Certificado sem arquivo aparece como "Arquivo ainda na plataforma". | Pedido do Pedro ("coloque lá certificado. Quando clica, já abre certificado"). | 2026-12-30 |
| C15 | Capas oficiais: cada curso usa a imagem de capa da própria plataforma (og:image da Orango; capa do catálogo da EV.G). A página do curso mostra as informações essenciais: instituição, conteudista, carga horária, módulos, modalidade, certificado e público-alvo; na EV.G também nota e lançamento, na Orango a categoria. No repositório público não entram as imagens: o app guarda só o endereço da capa, e o protótipo usa cópias no artifact privado. | Pedido do Pedro ("use as capas oficiais dos cursos"). Substitui as capas desenhadas da v0.1.1. | 2026-12-30 |
| C16 | Progresso alimentado pelo Claude no Chrome: como a Orango e a EV.G não têm API, o Claude abre a página de cada curso no Chrome do Pedro, com ele logado nas plataformas, lê os módulos concluídos e atualiza o LIA. Ainda não decidido, perguntar ao Pedro: a frequência (sob pedido ou diária) e se anexar o certificado leva o curso a 100%. Regra proposta, a confirmar: o login é sempre do Pedro e o Claude não digita senha. | Escolha do Pedro ("Claude lê no Chrome"). | 2026-12-30 |

## Plano de versões do app Cursos

| Versão | Entra |
|---|---|
| v0.1 | Temas, cursos, módulos, progresso, painel |
| v0.2 | Materiais, anotações, resumo |
| v0.3 | Certificados (upload e leitura do PDF) |
| v0.4 | Currículo gerado a partir dos dados |
| v0.5 | LinkedIn (link pré-preenchido e rascunho de post) |
