# Changelog

O formato segue o [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/). As versões são separadas por app.

## HQs

### [hqs-v0.5.1] - 2026-12-30

- Saem as abas repetidas; "Toda a estante" vai para o menu lateral.
- Voltar de um livro mantém filtros, ordem e posição.
- Capa de Guardiões da Galáxia preenchendo o retângulo.
- Lojas sem leitura de preço aparecem como "só busca".

### [hqs-v0.5.0] - 2026-12-30

- Sai o painel: as HQs abrem em toda a estante. Menu com Estante, Wishlist e Sugestões.
- Dez sugestões sempre na tela, com "Não tenho interesse" e reposição na hora.
- Preço da Estante Virtual já com frete.
- Capa e preço de Guardiões da Galáxia; botões alinhados.
- Atualização automática às 16:30 e à meia-noite.

### [hqs-v0.4.0] - 2026-12-30

#### Adicionado
- Painel das HQs, cartão da coleção no menu e animações (G25).
- Botões "Já comprei", "Quero" e "Já li", vídeo sobre o livro e frete da Estante Virtual para trabalho e casa (G26).

#### Removido
- Preços e frete da Martins Fontes nas telas.

### [hqs-v0.3.0] - 2026-12-30

#### Adicionado
- Menu lateral, filtros e inclusão de HQ pela própria LIA (G21, G22).
- Estante Virtual, Amazon, Mercado Livre e Shopee em cada HQ, com preços do Mercado Livre (G23).

#### Alterado
- A Martins Fontes virou só referência.

#### Removido
- Quadro "Tudo num pedido só".

### [hqs-v0.2.0] - 2026-12-30

#### Adicionado
- Prateleiras por categoria, selo "Já tenho", sinopses, sugestões e explicação de como incluir uma HQ (G19).
- Frete na Martins Fontes para o trabalho e para casa, por HQ e num pedido único (G20).

#### Alterado
- HQs em azul claro e Cursos em verde.

### [hqs-v0.1.0] - 2026-12-30

#### Adicionado
- Estante em `/hqs` com as abas "Quero comprar" e "Já tenho", a começar pela lista de desejos (G15).
- Página de cada HQ com os preços comparados, o mais em conta em destaque, a editora e imagens do livro.

## LIA (site)

### [lia-v0.3.0] - 2026-12-30

#### Alterado
- Novo endereço: ecossistema-lia.vercel.app (G24).

### [lia-v0.2.0] - 2026-12-30

#### Alterado
- Início redesenhado (G18): logo no centro e cartões com capas em leque e animação.

#### Corrigido
- O fundo acinzentado atrás da logo, que vinha do próprio arquivo da imagem.

#### Removido
- O rosto da LIA no canto inferior direito.

### [lia-v0.1.0] - 2026-12-30

Entrada comum da LIA, com Cursos e HQs em espaços separados (G12, G13).

#### Adicionado
- Início da LIA, sem login (G17), onde se escolhe entre Cursos e HQs.
- Animação da LIA ficando feliz ao abrir o Início (G16).
- Espaço próprio das HQs em `/hqs` (G13); a estante está em `hqs-v0.1.0`.

#### Alterado
- O código saiu de `apps/cursos/web` e foi para `apps/lia/web`. As páginas de Cursos agora ficam em `/cursos` (Painel), `/cursos/lista`, `/cursos/[id]` e `/cursos/foco`.

## Cursos

### [cursos-v1.2.0] - 2026-12-30

- Prévia dos certificados na galeria, abrindo no clique.
- Currículo em duas colunas.
- Lupa no centro, com os temas sem se embolar.
- Dez sugestões de cursos, repostas às 16:30 e à meia-noite.

### [cursos-v1.1.0] - 2026-12-30

#### Adicionado
- Telas Certificados (com atalho para o LinkedIn) e Currículo, e as animações da LIA (G25). Sem os arquivos dos certificados e sem atualização automática do currículo pela própria LIA.

### [cursos-v1.0.0] - 2026-12-30

Primeira versão do app real (C43), que sai do protótipo e passa a ter banco de dados.

#### Adicionado
- App em Next.js com dados no Supabase (G3, G11). Hoje o código fica em `apps/lia/web`, nas rotas `/cursos` (G12).
- Telas Painel, Cursos (abas Na sua lista e Concluídos, com filtro por tema), detalhe do curso e Foco da LIA (C17, C40, C42).
- Sugestões gratuitas e com certificado, com Aprovar e Agora não (C20, C41).
- Os dados do protótipo vieram para o banco: cursos, sugestões, módulos, certificados e dias de estudo.
- Script `scripts/registrar.mjs`, que as leituras das 16:30 e das 00:00 usam para gravar progresso, dia de estudo, certificado e a própria leitura (C34, C35).
- Manifesto para instalar o app no computador e no celular.

### [cursos-v0.6.7-prototipo] - 2026-12-30

Aba Concluídos.

#### Adicionado
- A tela Cursos ganhou duas abas: Na sua lista e Concluídos. O curso a 100% vai para Concluídos com resumo, mapas, materiais e certificado (C42).
- Os outros certificados mostram a imagem do próprio certificado como capa (C42).

#### Corrigido
- O Painel dizia "1 curso matriculado" para um curso já concluído, e o mantinha em "Continue de onde parou". Agora aparece "1 concluído na LIA", e os números do Painel e do menu contam só os cursos em aberto (C42).

### [cursos-v0.6.6-prototipo] - 2026-12-30

Sugestões de outras instituições, sempre gratuitas e com certificado.

#### Adicionado
- Quatro sugestões novas: duas da Fundação Bradesco (AI-900: Fundamentos de IA no Azure; Soluções de IA no GitHub) e duas do Sebrae (IA na prática para pequenos negócios; A liderança na gestão de equipes) (C41).
- Capa neutra com o nome da instituição para cursos sem capa oficial (C41).

#### Alterado
- Cada cartão de sugestão diz "gratuito, com certificado". O texto da seção avisa que todas as sugestões seguem essa regra (C41).
- Selo, modalidade, certificado e nome da plataforma agora saem de uma tabela por instituição. Antes, toda instituição que não fosse Orango aparecia como EV.G.

### [cursos-v0.6.5-prototipo] - 2026-12-30

Foco da LIA no lugar da Luz da LIA.

#### Alterado
- A sequência de estudo virou o Foco da LIA. Em vez da bola de luz, aparece a lupa da LIA com rosto, em cinco estágios: Dormindo, Desperta, Focada, Faísca e Em chamas (C40).
- No menu lateral, o card do Foco abre a tela da sequência. O item "Luz da LIA", que repetia o card, saiu do menu (C40).

### [cursos-v0.6.4-prototipo] - 2026-12-30

Certificado novo vai sozinho para o currículo e o LinkedIn.

#### Alterado
- O certificado de curso concluído é baixado sem perguntar (C38) e entra direto no currículo público e no LinkedIn, como certificação e sem post (C39). Os textos da tela Currículo e da parte "No LinkedIn" deixaram de pedir o OK.
- As leituras agendadas fazem esses passos sozinhas (C38, C39).

#### Adicionado
- O certificado "Produtividade no trabalho com eficiência e organização" na galeria, no currículo e no LinkedIn.

### [cursos-v0.6.3-prototipo] - 2026-12-30

Resumos visuais e certificados conferidos com o LinkedIn.

#### Adicionado
- Mapa mental em cada módulo do resumo: o tema fica no centro e os ramos são coloridos; o significado do termo aparece ao passar o mouse (C36).
- Diagramas no resumo: fluxogramas (as 4 fases, os passos do GTD, o quadro Kanban, o ciclo Pomodoro, as perguntas para um pedido novo, a rotina de foco e o custo da interrupção), a Matriz de Eisenhower em quadrantes, o método ABC em níveis e os 7 hábitos em cartões (C36).
- O certificado "Regulação da Preocupação e da Ansiedade" na galeria, marcado como "Fora do currículo" (C37).

#### Alterado
- Na seção LinkedIn, os certificados que já estão no perfil aparecem como adicionados (C37).
- As leituras agendadas também montam o resumo visual das fases novas (C36).

### [cursos-v0.6.2-prototipo] - 2026-12-30

Progresso só automático.

#### Removido
- A escolha "Medir por" (módulos, porcentagem ou horas), o controle de porcentagem, o campo de horas e as caixas de marcar módulo (C35).

#### Alterado
- A lista de módulos só mostra o que o Claude leu na plataforma: concluído, em andamento ou a fazer.
- O aviso da barra lateral diz que nada é marcado à mão.

### [cursos-v0.6.1-prototipo] - 2026-12-30

Resumo pronto, sem anotações.

#### Alterado
- A aba "Anotações e resumo" virou "Resumo": objetivo do curso e, por módulo, objetivo, principais pontos e conceitos com o significado, tudo escrito pelo Claude a partir das aulas e dos PDFs (C33).
- Objetivo do curso e resumo da abertura escritos a partir das aulas.
- Resumos das Fases 1, 2 e 3. Na Fase 3 entram os hacks de neurociência e os 7 hábitos das pessoas altamente eficazes.
- Progresso lido na Orango: 66% do pacote, 9 de 13 atividades. Na LIA, 3 de 5 módulos, com a Fase 3 em andamento.
- O PDF da Fase 2 entrou como arquivo do curso, e os materiais em PDF ganharam o título de verdade.

#### Removido
- Campo de anotação, lista de anotações e campo de resumo (C33).

#### Corrigido
- Erro "Cannot access 'rsReady' before initialization", que impedia a página de abrir.

### [cursos-v0.6.0-prototipo] - 2026-12-30

LinkedIn a partir dos certificados.

#### Adicionado
- Parte "No LinkedIn" em cada certificado aberto, com o botão "Adicionar ao perfil" já preenchido com nome, instituição, mês e ano (C8, C32).
- Rascunho de post editável, com "Copiar texto" e "Abrir o post no LinkedIn". O último clique é sempre do Pedro.
- Marcação "Já está no perfil".

#### Alterado
- O texto dos Certificados não diz mais "O LinkedIn chega na v0.6".

### [cursos-v0.5.0-prototipo] - 2026-12-30

Currículo dentro da LIA.

#### Adicionado
- Tela Currículo, com a prévia da seção CERTIFICADOS no formato do currículo, do mais recente ao mais antigo (C7, C30).
- O certificado que ainda não está no currículo aparece como NOVO, já na posição certa. O botão "Pedir ao Claude para atualizar" põe esses certificados na fila (C30).
- Aviso de "tudo em dia" quando todos os certificados já estão no currículo (hoje, os 11).
- Botão "Abrir o currículo". Na cópia do repositório, o endereço fica como URL_DO_CURRICULO.

#### Alterado
- O selo dos certificados novos na galeria agora diz "Novo · fora do currículo" ou "Na fila do currículo".
- O texto dos Certificados não diz mais "O currículo chega na v0.5".

### [cursos-v0.4.2-prototipo] - 2026-12-30

Fase 1 de "Produtividade no trabalho" na LIA e fim das marcações de tempo.

#### Adicionado
- Progresso lido dentro do player da Orango: 33% do pacote, 3 de 13 atividades. Na LIA, os módulos 1 e 2 (abertura e Fase 1) ficaram concluídos (C28).
- A conquista da Fase 1 (o PDF baixado pelo Pedro) entrou como material do curso, com o selo "Conquista da fase baixada" (C28).
- A Luz da LIA acende com o dia de estudo real de 30/12/2026.
- Anotações do módulo 2 (Fase 1) e resumo do curso escritos pelo Claude a partir do conteúdo da fase, com o selo "Escrito pelo Claude" (C29).

#### Removido
- Marcações de tempo nos vídeos e o campo "Trecho do vídeo" nas anotações (C27).
- Botão "Gerar rascunho com IA": o resumo agora é escrito pelo Claude (C29).

### [cursos-v0.4.1-prototipo] - 2026-12-30

Materiais de "Produtividade no trabalho" lidos de dentro do curso.

#### Adicionado
- 13 materiais salvos pelo Claude a partir do player da Orango (C26): os 17 vídeos agrupados pelos temas das 4 fases e os 4 PDFs das fases. Somando o link das aulas, a aba Materiais do curso tem 14 itens. O progresso na Orango continuou 0/3 depois da leitura.

### [cursos-v0.4.0-prototipo] - 2026-12-30

Estudar pela LIA: começar ou voltar ao curso sem procurar por ele.

#### Adicionado
- Botão em cada curso que abre direto as aulas na plataforma: "Começar o curso", "Continuar de onde parou" ou "Rever o curso". Curso sem matrícula abre a página de matrícula (C23, C25).
- Atalho "Voltar aos estudos" (ou "Começar agora") no Painel, para o curso em andamento.
- Materiais salvos pelo Claude ao ler a plataforma, com o selo "Salvo pelo Claude". Por enquanto, só o link das aulas de "Produtividade no trabalho". Listar os vídeos de dentro do pacote depende do Pedro (C25).

#### Alterado
- O plano de versões ganhou a v0.4. O currículo passou para a v0.5 e o LinkedIn para a v0.6.

### [cursos-v0.3.0-prototipo] - 2026-12-30

Certificados: envio com leitura automática, galeria e aba Certificado em cada curso.

#### Adicionado
- "Adicionar certificado": envie o PDF ou a imagem, e o LIA preenche nome, instituição, mês, carga horária e tema para você conferir (C24). Também funciona pela opção "Enviar o PDF do certificado" em Adicionar curso.
- Aba Certificado em cada curso: mostra o certificado do curso ou o que falta para ele sair, com o botão "Já tenho o arquivo: enviar". Ao salvar, o curso vai a 100% (C19).
- Galeria com filtro por tema, do mais recente ao mais antigo. Os novos aparecem como "Novo · currículo na v0.4".
- Certificado da CESAR School ("Sistemas com IA: do protótipo ao agente"): agora os 11 abrem ao clicar.

### [cursos-v0.2.0-prototipo] - 2026-12-30

Materiais, anotações e resumo dentro de cada curso.

#### Adicionado
- Aba Materiais: guardar links, PDFs, slides e vídeos do curso. PDFs, slides e vídeos próprios também podem ser enviados como arquivo, que vai para o Drive (simulado no protótipo). Nos vídeos, você marca os trechos pelo tempo, com uma descrição (C5).
- Aba Anotações e resumo: anotações por módulo ou sobre o curso todo, com o trecho do vídeo opcional. Ao lado fica um resumo opcional com o botão "Gerar rascunho com IA" (C6). No protótipo, o rascunho só organiza as anotações por módulo.
- Anotar e marcar trechos acendem a Luz da LIA (C22).

### [cursos-v0.1.3-prototipo] - 2026-12-30

Sem gamificação, com a Luz da LIA, o progresso real e sugestões de cursos.

#### Removido
- XP, níveis, conquistas, missões do dia e avisos de XP (C11 substituída pela C17).

#### Adicionado
- Luz da LIA (C17): sequência de dias estudando, no estilo do fogo do Duolingo. A luz acende no dia em que você avança em um módulo e cresce em cinco estágios: Apagada, Faísca, Acesa, Brilhante e Farol. Tem uma tela própria no lugar de Conquistas.
- Progresso real lido pelo Claude na Orango e na EV.G em 30/12/2026 (C19). Cada curso mostra de onde veio o progresso e se você já está matriculado.
- Sugestões de cursos no Painel, com o motivo de cada uma, e os botões "Aprovar" e "Agora não" (C20).
- Certificados da Orango baixados da plataforma: agora 10 dos 11 abrem ao clicar. Só falta o da CESAR School.

#### Alterado
- Adicionar curso: mandar o link para o Claude é o caminho principal, e o cadastro é automático (C18).
- Curso sem módulos conhecidos (sugestão aprovada antes da matrícula) avisa que os módulos aparecem depois da matrícula.

### [cursos-v0.1.2-prototipo] - 2026-12-30

Capas oficiais e certificados de verdade no protótipo.

#### Alterado
- Capas: os cursos usam a capa oficial da Orango e da EV.G no lugar das capas desenhadas (decisão C15).

#### Adicionado
- Certificados: cada card mostra o certificado e abre em tela grande ao clicar (decisão C14). 7 dos 11 já têm o arquivo; os outros 4 aparecem como "Arquivo ainda na plataforma".
- Na tela Cursos, os itens de "Concluídos" também abrem o certificado.

### [cursos-v0.1.1-prototipo] - 2026-12-30

Redesenho do protótipo com a marca da LIA e gamificação.

#### Adicionado
- Logo da LIA na barra lateral e versões do logo em preto e branco (`docs/marca/`).
- Gamificação: XP, oito níveis, sequência de dias, missões do dia, oito conquistas e avisos de XP e de nível.
- Tela de Conquistas.
- Etiquetas nos cursos (decisão C1).
- Animações nas barras, nos cards, nas órbitas e nos avisos, que respeitam a opção "reduzir movimento".

#### Alterado
- Visual com a estrutura do Oráculo: fonte Plus Jakarta Sans, eyebrows, cards e painel escuro com órbitas.
- Cores: azul da LIA, azul-marinho e uma cor viva por tema. A fonte Fredoka entra nos números e destaques.
- Cursos: os temas agora aparecem como cards, no estilo do Oráculo.
- No celular, o menu fica compacto e a página volta ao topo ao trocar de tela.
- Painel minimalista: nível, "Comece por aqui / Continue de onde parou" e missões do dia. A sequência foi para a tela Conquistas.
- Capas desenhadas para cada curso e informações essenciais na página do curso (público-alvo, nota e lançamento na EV.G, categoria na Orango).

#### Corrigido
- As missões agora dão o bônus de XP que mostram.
- "Avance em 2 cursos" só conta cursos com progresso.
- Modalidade e certificado vêm de cada plataforma, em vez de um texto fixo.

### [cursos-v0.1.0-prototipo] - 2026-12-30

Primeira entrega: planejamento e protótipo navegável da v0.1. Ainda não tem código do app.

#### Adicionado
- Plano de versões do app (v0.1 a v0.5) em `apps/cursos/README.md`.
- Registro das decisões em `docs/decisoes.md`.
- Protótipo da v0.1 em `apps/cursos/prototipo/`, com:
  - painel com os números gerais, os cursos em andamento e os últimos certificados;
  - cursos organizados em 5 temas, com filtro;
  - página do curso com as características e o progresso medido por módulos, porcentagem ou horas;
  - lista de certificados;
  - tela "Adicionar curso" com três caminhos: link, PDF do certificado ou preenchimento à mão.
- Dados reais: 10 cursos em andamento (Orango | Senac e Escola Virtual de Governo) e 11 certificados já no currículo.
- Agente revisor em `.claude/agents/revisor.md`.
- Logo da LIA em `docs/marca/lia-logo.png`.
