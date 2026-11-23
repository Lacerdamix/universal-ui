# Trecho para o CLAUDE.md de cada sistema

Cole o bloco abaixo no `CLAUDE.md` do sistema quando ele passar a usar a biblioteca. Troque `<tema>` pelo tema do produto.

```markdown
## Interface

Este projeto usa a biblioteca universal `@lacerdamix/ui` (repositório em ~/GitHub/universal-ui).

Antes de criar ou mudar qualquer tela, consulte nesta ordem e pare no primeiro que resolver:

1. `node_modules/@lacerdamix/ui/manifest.json`: componentes existentes, com import, props e exemplos.
2. Patterns em ~/GitHub/universal-ui/docs/PATTERNS.md.
3. O registry próprio (~/GitHub/universal-ui/docs/REGISTRY.md), se precisar do código no projeto.
4. Fontes aprovadas em ~/GitHub/universal-ui/GITHUB_SOURCES.md.
5. A skill `componentes-ui` (21st.dev e bibliotecas externas por stack).
6. Só então escreva o que faltar.

- Não recrie aqui um componente que a biblioteca já tem. Se serve a mais de um sistema, ele nasce na biblioteca.
- Tema deste produto: `data-theme="<tema>"` no `<html>`. Não sobrescreva cor de componente com CSS local.
- Regra de negócio, API e permissão ficam neste projeto; a biblioteca só recebe dados e devolve eventos.
```
