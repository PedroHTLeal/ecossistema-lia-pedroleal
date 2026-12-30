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
| G10 | Nas plataformas dos cursos (Orango, EV.G e as que vierem), o Claude age sozinho no Chrome do Pedro: navega, lê o progresso e baixa certificados sem pedir ajuda (a matrícula fica com o Pedro, ver C23). Ele pergunta só quando tiver uma dúvida de verdade. | O Pedro: "você não precisa da minha ajuda, resolva sozinho [...] Quando você tiver realmente alguma dúvida, pergunte a mim." | 2026-12-30 |

## App Cursos

| # | Decisão | Motivo | Data |
|---|---|---|---|
| C1 | Cursos organizados por **tema principal + etiquetas**. | É simples e flexível. | 2026-12-30 |
| C2 | Quase tudo é configurável por curso: material, forma de medir o progresso, resumo. | O Pedro respondeu "depende do curso" para esses três pontos. | 2026-12-30 |
| C3 | O progresso pode ser medido por módulos, por porcentagem ou por horas. | Consequência da C2. | 2026-12-30 |
| C4 | ~~O curso entra no app por três caminhos: colar o link, enviar o PDF do certificado ou preencher à mão. O Pedro confere os dados antes de salvar.~~ **Substituída pela C18.** | Os cursos vêm de várias plataformas (Fundação Bradesco, Orango \| Senac, EV.G e outras). | 2026-12-30 |
| C5 | Vídeos de plataformas entram como link com marcações de tempo. Só os vídeos e arquivos próprios vão para o Drive. | Baixar vídeos protegidos costuma violar os termos de uso das plataformas. | 2026-12-30 |
| C6 | O resumo é opcional, e um botão pode gerar um rascunho com IA a partir das anotações. | C2. | 2026-12-30 |
| C7 | O currículo é a página HTML que o Pedro já tem. Os certificados entram na seção CERTIFICADOS, do mais recente ao mais antigo, no formato **Nome** (Instituição - mês ano). O PDF no Drive também precisa ser atualizado. | É o currículo atual do Pedro. | 2026-12-30 |
| C8 | No LinkedIn, o app gera o link "Adicionar ao perfil" já preenchido e um rascunho de post. O último clique é do Pedro. | O LinkedIn não deixa apps pessoais editarem o perfil. | 2026-12-30 |
| ~~C9~~ | ~~Visual: estrutura do Oráculo, cores atuais por enquanto.~~ Substituída pela C10. | | 2026-12-30 |
| C10 | Visual: estrutura do Oráculo (fonte Plus Jakarta Sans, eyebrows em maiúsculas, cards brancos com borda leve e cantos de 14 a 24 px, painel escuro com órbitas). Agora com mais cores: o azul da LIA (#0192FF), o azul-marinho #071A3D e uma cor viva por tema. A fonte arredondada Fredoka aparece nos números e destaques, perto do estilo do logo. **Provisória:** fica até o Pedro mandar o nome ou o arquivo da fonte dele. Tem animações (barras, cards, órbitas, avisos), e todas respeitam a opção "reduzir movimento" do sistema. | O Pedro pediu algo "bem bonito e bem legal de se mexer". | 2026-12-30 |
| C11 | ~~Gamificação: 50 XP por módulo, +250 XP por curso concluído, 300 XP por certificado. Oito níveis (Curioso → Lenda), sequência de dias estudando, conquistas e avisos de XP. Missões do dia com bônus de verdade: +50 XP por concluir 1 módulo e +100 XP por avançar em 2 cursos.~~ **Substituída pela C17.** | Pedido do Pedro ("eu quero uma gamificação também"). | 2026-12-30 |
| C12 | ~~**Capas provisórias, aguardando o Pedro:** eu tinha proposto usar a imagem oficial de cada curso, mas entreguei capas desenhadas. Cada curso tem uma capa desenhada pela LIA, na cor do tema, com um ícone próprio e a sigla da plataforma. A página do curso mostra as informações essenciais: instituição, conteudista, carga horária, módulos, modalidade, certificado e público-alvo. Nos cursos da EV.G também aparecem a nota dos alunos e a data de lançamento; nos da Orango, a categoria. O público dos cursos da Orango vem do FAQ da plataforma ("não é preciso experiência prévia").~~ **Substituída pela C15.** | O Pedro pediu capa e informações essenciais. Não usamos as imagens oficiais porque o protótipo não carrega imagens de fora e o repositório é público. | 2026-12-30 |
| C13 | ~~Telas minimalistas: um foco por tela e uma ordem clara de leitura. O Painel mostra só nível, cursos para continuar e missões do dia. Sequência e conquistas ficam na tela Conquistas.~~ **Substituída pela C21.** | Pedido do Pedro ("não seja algo poluído"). | 2026-12-30 |
| C14 | Na tela Certificados, cada card mostra o próprio certificado e, ao clicar, ele abre em tela grande. Os arquivos dos certificados ficam fora do repositório público (no app real, no Google Drive do Pedro); o protótipo usa cópias no artifact privado. Certificado sem arquivo aparece como "Arquivo ainda na plataforma". | Pedido do Pedro ("coloque lá certificado. Quando clica, já abre certificado"). | 2026-12-30 |
| C15 | Capas oficiais: cada curso usa a imagem de capa da própria plataforma (og:image da Orango; capa do catálogo da EV.G). A página do curso mostra as informações essenciais: instituição, conteudista, carga horária, módulos, modalidade, certificado e público-alvo; na EV.G também nota e lançamento, na Orango a categoria. No repositório público não entram as imagens: o app guarda só o endereço da capa, e o protótipo usa cópias no artifact privado. | Pedido do Pedro ("use as capas oficiais dos cursos"). Substitui as capas desenhadas da v0.1.1. | 2026-12-30 |
| C16 | ~~Progresso alimentado pelo Claude no Chrome: como a Orango e a EV.G não têm API, o Claude abre a página de cada curso no Chrome do Pedro, com ele logado nas plataformas, lê os módulos concluídos e atualiza o LIA. Ainda não decidido, perguntar ao Pedro: a frequência (sob pedido ou diária) e se anexar o certificado leva o curso a 100%. Regra proposta, a confirmar: o login é sempre do Pedro e o Claude não digita senha.~~ **Substituída pela C19.** | Escolha do Pedro ("Claude lê no Chrome"). | 2026-12-30 |
| C17 | Sem XP, níveis, conquistas e missões. Fica só a **Luz da LIA**: a sequência de dias estudando, como o fogo do Duolingo, mas com a marca da LIA. Cada dia seguido com estudo acende mais a luz, em cinco estágios (Apagada, Faísca, Acesa, Brilhante, Farol); um dia sem estudo apaga a sequência. Os estágios e a regra de apagar foram propostos pelo Claude. | O Pedro: "Por ser só eu mesmo, não tem por que ter", mas acha interessante o fogo do Duolingo, "mais baseado na Lia". | 2026-12-30 |
| C18 | O curso entra no LIA por três caminhos: o Pedro passa o link e o Claude lê a página e faz o cadastro sozinho, sem pedir confirmação; enviar o PDF do certificado; ou preencher à mão. | O Pedro: "eu só aqui passo o link, o cadastro você faz normalmente". | 2026-12-30 |
| C19 | Progresso lido pelo Claude no Chrome do Pedro, nas páginas das plataformas (Orango: "Meus cursos" e a página do curso no Moodle, que mostra "x/y concluídos"; EV.G: Área do Aluno > Meus Cursos). O Claude lê quando o Pedro pede e sempre que for trabalhar no LIA. Quando o certificado sai na plataforma, o Claude baixa o arquivo, o curso vai a 100% e o certificado entra no LIA. O login nas plataformas é do Pedro: o Claude não digita senhas. O Pedro também pode marcar um módulo à mão. | O Pedro escolheu "Claude lê no Chrome" e depois pediu: "desenrole as coisas certinho". A frequência, o certificado levar a 100% e a regra da senha foram decididos pelo Claude com base nessa autonomia; o Pedro pode vetar. | 2026-12-30 |
| C20 | Sugestões de cursos: o Claude sugere cursos com base nos que o Pedro já fez e está fazendo. Sugestão aprovada entra na lista de cursos; recusada some. | Pedido do Pedro ("me traga sugestões. Se eu aprovar, ok"). | 2026-12-30 |
| C21 | Telas minimalistas: um foco por tela e uma ordem clara de leitura. O Painel mostra a Luz da LIA, os cursos para continuar e as sugestões. A sequência completa fica na tela Luz da LIA. | Pedido do Pedro ("não seja algo poluído"), com o Painel atualizado pela C17 e pela C20. | 2026-12-30 |
| C22 | Na v0.2, anotar, marcar um trecho de vídeo ou guardar o progresso conta como dia de estudo para a Luz da LIA. Só guardar um material não conta. As marcações de tempo aceitam 12, 12:30 ou 1:02:30. | Proposto pelo Claude dentro da autonomia que o Pedro deu ("desenrole"). O Pedro pode vetar. | 2026-12-30 |
| C23 | A matrícula nas plataformas é do Pedro. O Claude não se matricula, não passa por carrinho e não aceita termos em nome dele. Quando o curso aparecer nos cursos do Pedro, o Claude passa a ler o progresso. | Perguntado se o Claude devia matricular nos 9 cursos da lista (carrinho de R$ 0 na Orango, inscrição na EV.G), o Pedro respondeu: "Eu me matriculo". | 2026-12-30 |
| C24 | Na v0.3, o certificado entra pelo envio do arquivo (PDF ou imagem), com os dados lidos e conferidos pelo Pedro antes de salvar, ou pela aba Certificado do curso, que já preenche os dados do curso e leva o curso a 100%. Certificado novo aparece como "Novo · currículo na v0.4" até a v0.4 existir. No protótipo, a leitura usa o nome e a data do arquivo; no app real, o texto do certificado. | Plano da v0.3 (upload, leitura automática, galeria) e C19. Detalhes propostos pelo Claude; o Pedro pode vetar. | 2026-12-30 |

## Plano de versões do app Cursos

| Versão | Entra |
|---|---|
| v0.1 | Temas, cursos, módulos, progresso, painel |
| v0.2 | Materiais, anotações, resumo |
| v0.3 | Certificados (upload e leitura do PDF) |
| v0.4 | Currículo gerado a partir dos dados |
| v0.5 | LinkedIn (link pré-preenchido e rascunho de post) |
