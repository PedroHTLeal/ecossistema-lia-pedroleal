# LIA · Cursos

O primeiro app da LIA serve para acompanhar cursos com certificado, do cadastro até o certificado no currículo e no LinkedIn.

## Versões

| Versão | O que entra | Estado |
|---|---|---|
| v0.1 | Temas, cadastro de cursos, módulos, progresso lido automaticamente (C35) e painel | Protótipo pronto |
| v0.2 | Materiais (arquivos e links), resumo por módulo | Protótipo pronto |
| v0.3 | Certificados: upload do PDF, leitura automática dos dados, galeria | Protótipo pronto |
| v0.4 | Estudar pela LIA: atalho para começar ou continuar o curso, materiais salvos pelo Claude | Protótipo pronto |
| v0.5 | Currículo atualizado a partir dos certificados | Protótipo pronto |
| v0.6 | LinkedIn: link "Adicionar ao perfil" preenchido e rascunho de post | Protótipo pronto |
| v1.0 | App real: base, Painel, Cursos com Concluídos, progresso automático e Foco da LIA (C43) | No ar, sem login (G17) |
| v1.1 | App real: Certificados, Currículo e animações (G25) | No ar |
| v1.1b | App real: materiais e resumos com mapas | A fazer |
| v1.2 | App real: prévia dos certificados, Currículo em duas colunas e sugestões (G28) | No ar |
| v1.2b | App real: certificados no Drive | A fazer |
| v1.3 | App real: currículo e LinkedIn automáticos | A fazer |

As decisões que guiam o app estão em [docs/decisoes.md](../../docs/decisoes.md).

## App real

O código fica no site da LIA, em [`apps/lia/web`](../lia/web/), nas páginas `/cursos` (G12). Veja como rodar em [apps/lia/web/README.md](../lia/web/README.md).

## Protótipo

A pasta [`prototipo/`](prototipo/) guarda o protótipo navegável da v0.6.7, feito como um canvas de design do Claude.
O arquivo `Main.dc.html` só funciona dentro desse editor. Ele fica aqui como registro do que foi aprovado.

O protótipo já tem: o nome e o logo da LIA, o visual (C10), as etiquetas (C1), as capas oficiais e as informações essenciais de cada curso (C15), as telas minimalistas (C21), os certificados que abrem ao clicar (C14), o Foco da LIA no lugar da gamificação (C17, C40), o cadastro pelo link (C18), o progresso lido nas plataformas (C19), as sugestões de cursos de várias instituições, sempre gratuitos e com certificado (C20, C41), a aba Concluídos, que guarda resumo, materiais e certificado de cada curso terminado (C42), os materiais (C27), o resumo de cada módulo, com objetivo, principais pontos e conceitos, escrito pelo Claude à medida que você avança (C33), com mapa mental e diagramas (C36), a leitura das fases e dos PDFs baixados (C28) e o que conta como dia de estudo (C27). Na v0.3 entraram o envio de certificados com leitura automática, a galeria e a aba Certificado (C24). Na v0.4, o atalho para estudar e os materiais salvos pelo Claude (C25). Na v0.5, a tela Currículo, que mostra os certificados como ficam no currículo e coloca os novos no currículo público e no LinkedIn sem post, de forma automática (C39). Na v0.6, a parte "No LinkedIn" de cada certificado, com o link já preenchido e o rascunho do post (C32), e todos os certificados do LinkedIn também na LIA (C37). O envio de arquivos para o Drive é simulado: o arquivo só sobe de verdade no app real.

Pendentes com o Pedro: a fonte dele (a Fredoka é provisória, C10).
