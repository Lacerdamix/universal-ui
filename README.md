# Universal UI

Biblioteca universal de componentes React. O comportamento é compartilhado entre todos os sistemas; a aparência vem do tema de cada produto.

- **Pacote:** `@lacerdamix/ui` (React 18 e 19, Vite e Next). Escrito em Tailwind v4; apps sem Tailwind ou com v3 usam o CSS já compilado.
- **Catálogo visual:** Storybook, com troca de tema, modo claro/escuro, densidade e viewport.
- **Catálogo para máquina:** `packages/ui/manifest.json`. É o que o Claude consulta.
- **Lista de componentes e status:** [docs/COMPONENTS.md](docs/COMPONENTS.md).

## Primeira vez

O repositório usa pnpm. Se o comando `pnpm` não existir na máquina, habilite uma vez:

```bash
corepack enable pnpm
```

```bash
pnpm install
```

## Dia a dia

| Comando               | O que faz                                                                         |
| --------------------- | --------------------------------------------------------------------------------- |
| `pnpm storybook`      | Abre o catálogo visual em http://localhost:6006                                   |
| `pnpm demo`           | Abre o app consumidor de exemplo                                                  |
| `pnpm test`           | Testes dos componentes                                                            |
| `pnpm gen`            | Regenera barrel, exports, manifesto, COMPONENTS.md e registry.json                |
| `pnpm check`          | Tudo: geração em dia, lint, tipos, testes, build e instalação num projeto externo |
| `pnpm build`          | Gera `packages/ui/dist`                                                           |
| `pnpm registry:build` | Gera os JSON do registry em `registry/r`                                          |
| `pnpm changeset`      | Registra uma mudança para o próximo número de versão                              |

## Usar num sistema

App com Tailwind v4, no CSS global:

```css
@import "tailwindcss";
@import "@lacerdamix/ui/theme.css";
@import "@lacerdamix/ui/themes/bn.css"; /* o tema do produto, se não for o universal */
```

App sem Tailwind ou com v3, na entrada do app:

```tsx
import "@lacerdamix/ui/styles.css";
import "@lacerdamix/ui/themes/bn.css";
```

```tsx
import { Button, DataTable, Dialog, Field, Input } from "@lacerdamix/ui";
```

```html
<html data-theme="bn" data-mode="light" data-density="default">
```

Como instalar em cada sistema (pacote ou registry) está em [docs/REGISTRY.md](docs/REGISTRY.md). Temas em [docs/THEMES.md](docs/THEMES.md).

## Mapa

| Caminho                             | Conteúdo                                                                              |
| ----------------------------------- | ------------------------------------------------------------------------------------- |
| `packages/ui/src/<componente>/` | Código (Tailwind), histórias, testes e `meta.json` de cada componente |
| `packages/ui/src/styles/tokens.css` | Tokens globais (cor, tipografia, espaço, raio, sombra, movimento, camadas, densidade) |
| `packages/ui/src/styles/theme.css` | Ponte dos tokens para o Tailwind (classes `bg-uui-*`, `h-uui-control`...) |
| `packages/ui/src/themes/`           | Um CSS por identidade                                                                 |
| `apps/demo/`                        | App consumidor que prova importação, tema e build                                     |
| `scripts/`                          | Geração, build do CSS e teste de instalação externa                                   |
| `catalog-planned.json`              | O catálogo completo pedido, base da matriz de status                                  |
| `docs/`                             | Arquitetura, design system, temas, patterns, registry                                 |
| `GITHUB_SOURCES.md`                 | Curadoria das fontes externas, com licença e nota                                     |
| `CLAUDE.md`                         | Regras para o Claude neste repositório e nos sistemas consumidores                    |

Para criar ou alterar componente: [CONTRIBUTING.md](CONTRIBUTING.md).

## Plugin do Claude Code

O plugin `uui` (em `plugins/uui`) ensina o Claude a instalar a biblioteca num sistema e listar as telas candidatas à troca. Use `/uui:usar` ou peça em linguagem natural.

```
/plugin marketplace add ~/GitHub/universal-ui
/plugin install uui@universal-ui
```
