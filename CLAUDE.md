# Universal UI: instruções para o Claude

Este repositório é a biblioteca universal de componentes React (`@lacerdamix/ui`) de todos os sistemas do dono. O comportamento é compartilhado; a aparência vem do tema de cada produto.

## Ao trabalhar NESTE repositório

- Antes de criar componente, leia [CONTRIBUTING.md](CONTRIBUTING.md) e um componente-modelo (`packages/ui/src/button`, `field`, `dialog`, `data-table`).
- Descubra o que já existe em `packages/ui/manifest.json`. Não reconstrua o que está lá.
- Cada componente é uma pasta (tsx, histórias, teste, meta.json). Não edite arquivos gerados (`src/index.ts`, `exports` do `package.json`, `manifest.json`, `docs/COMPONENTS.md`, `registry.json`): rode `pnpm gen`.
- Estilo em Tailwind v4, só com as classes do tema `uui` para cor, fonte, raio, sombra e densidade (`bg-uui-primary`, `h-uui-control`). Nunca a paleta padrão do Tailwind, cor arbitrária ou `dark:`; nenhuma identidade de produto dentro de componente. Regras completas em "Regras do Tailwind" no CONTRIBUTING.md.
- Único fornecedor de primitivos: `@base-ui/react`. Leia a doc da versão instalada em `packages/ui/node_modules/@base-ui/react/docs/react/components/` antes de usar; não escreva a API de memória. O mesmo vale para `@tanstack/react-table` (v9, API diferente da v8).
- Nenhuma regra de negócio, chamada de API, autenticação ou permissão na biblioteca.
- Não invente identidade visual. Tema novo só com os arquivos oficiais da marca ([docs/THEMES.md](docs/THEMES.md)).
- Só marque `estavel` o que tem código, CSS, história e teste passando.
- Termine com `pnpm check` e diga literalmente o que passou e o que falhou.
- Se o comando `pnpm` não existir: `corepack enable pnpm`.

## Ao construir ou mudar interface em QUALQUER sistema do dono

Consulte nesta ordem e pare no primeiro que resolver:

1. **Componentes estáveis da biblioteca.** Leia `node_modules/@lacerdamix/ui/manifest.json` no projeto (ou `~/GitHub/universal-ui/packages/ui/manifest.json`). Cada entrada traz descrição, linha de import, props e o caminho da história com exemplos.
2. **Patterns e templates internos.** [docs/PATTERNS.md](docs/PATTERNS.md) e as entradas de categoria `patterns` e `templates` do manifesto.
3. **Registry próprio**, quando o projeto precisa do código copiado para customizar ([docs/REGISTRY.md](docs/REGISTRY.md)).
4. **Fontes aprovadas** em [GITHUB_SOURCES.md](GITHUB_SOURCES.md), respeitando a forma de reutilização e a licença anotadas ali.
5. **21st.dev e bibliotecas externas** pela skill `componentes-ui` (catálogo por stack).
6. **Implementação nova**, só do que faltar.

Regras nesse caminho:

- Não reconstrua no sistema um componente que a biblioteca já tem. Se falta uma variação, proponha acrescentar na biblioteca.
- Um componente novo que serviria a mais de um sistema nasce aqui, não no sistema. Um que só serve àquele sistema fica lá.
- Use o tema do produto (`data-theme`); não sobrescreva cor de componente com CSS local. Ajuste pontual de layout vai por `className` (o `cn` da biblioteca resolve o conflito de classes).
- Num sistema com Tailwind v4, importe `@lacerdamix/ui/theme.css` no CSS global; sem Tailwind ou com v3, `@lacerdamix/ui/styles.css`.
- Não faça pesquisa externa completa para pedido simples: use o catálogo. Reavalie fontes só diante de necessidade nova.
- Não altere outros sistemas em massa por causa de uma mudança na biblioteca: cada sistema sobe de versão quando for mexido, lendo o changelog.
- Se o sistema ainda não usa a biblioteca, não migre telas existentes sem o dono pedir: use nas telas novas e avise.

## Estado atual

Veja [docs/COMPONENTS.md](docs/COMPONENTS.md) para o que está implementado e o status de cada item do catálogo completo. O que não está lá como `estavel` ou `experimental` ainda não existe.
