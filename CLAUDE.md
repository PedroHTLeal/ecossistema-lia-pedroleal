# LIA: regras para o Claude

- Escreva tudo em português do Brasil: código de interface, documentação e mensagens de commit.
- `docs/decisoes.md` é a fonte da verdade. Toda decisão nova do Pedro entra lá na mesma entrega.
- Antes de mostrar qualquer entrega ao Pedro, rode o agente `revisor` (`.claude/agents/revisor.md`) com o pedido e a entrega. Corrija os desvios graves e médios antes de apresentar, e conte ao Pedro o que o revisor apontou.
- O repositório é público: nunca versione telefone, e-mail, documentos, chaves ou outros dados pessoais. Segredos ficam em `.env`.
- Cada mudança de versão atualiza o `CHANGELOG.md` e ganha uma tag `<app>-vX.Y.Z`.
- Não adiante funcionalidades de versões futuras sem o Pedro pedir.
