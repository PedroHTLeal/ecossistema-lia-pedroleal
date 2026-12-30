# Changelog

O formato segue o [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/). As versões são separadas por app.

## Cursos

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
