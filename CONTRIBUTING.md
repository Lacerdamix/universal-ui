# Como criar ou alterar um componente

Leia um componente pronto antes de escrever o seu. Os modelos são `packages/ui/src/button` (cva, variantes, `render`), `input` e `field` (controle de formulário), `dialog` (embrulhar o Base UI) e `data-table`.

## Antes de escrever

1. Procure em `packages/ui/manifest.json`. Se já existe, use ou estenda.
2. Veja se dá para compor a partir de componentes existentes.
3. HTML nativo cobre? (`<details>`, `<input type="date">`, `<progress>`, `<select>`.) Use o nativo e só estilize.
4. Precisa de comportamento acessível complexo (popup, foco preso, navegação por setas)? Use `@base-ui/react`. É a única família de primitivos do projeto: não entra Radix nem React Aria. A documentação da versão instalada está em `packages/ui/node_modules/@base-ui/react/docs/react/components/<nome>.md`. Leia antes de usar; não escreva a API de memória.
5. Só então pesquise fora, pela ordem de `GITHUB_SOURCES.md`.

## Os arquivos

Cada componente é uma pasta `packages/ui/src/<nome>/` (kebab-case) com:

| Arquivo | Conteúdo |
|---|---|
| `<nome>.tsx` | O componente, estilizado com classes Tailwind. Exports nomeados, sem default. |
| `<nome>.stories.tsx` | Histórias: padrão, variantes, estados. Título `Categoria/Nome`. |
| `<nome>.test.tsx` | Testes de comportamento e um de acessibilidade. |
| `meta.json` | Nome, categoria, status, exports, props, dependências, `covers`. |
| `<nome>.css` | **Exceção.** Só para o que o Tailwind não expressa bem (keyframes, cálculos com variáveis do Base UI como o empilhamento do toast). Declare `"css": true` no meta. |

Não edite `src/index.ts`, o campo `exports` do `package.json`, `manifest.json`, `docs/COMPONENTS.md` nem `registry.json`: são gerados por `pnpm gen`.

## Regras do código

- TypeScript strict. Props com JSDoc curto em português dizendo para que servem.
- Imports relativos **sem extensão** (`../utils/cn`). O build acrescenta `.js`.
- `"use client"` na primeira linha se o arquivo usa hooks, eventos ou Base UI.
- Controles de formulário usam `forwardRef` (o pacote aceita React 18 e 19) e espalham `useFieldControl()` para se ligarem ao `Field`. A aparência de campo de texto vem de `inputClasses` e `inputSizes` (em `../input/input`): reaproveite.
- Aceite `className` e junte por último com `cn(...)`, para o app poder sobrescrever (`cn` resolve conflitos do Tailwind).
- Para trocar o elemento (botão que vira link), exponha `render` com `useRender` do Base UI. Não use `asChild`.
- Texto fixo de interface vem de props com padrão em pt-BR, para a aplicação poder traduzir.
- Nenhuma regra de negócio, chamada de API, permissão ou persistência. O componente recebe dados e devolve eventos.
- Dependência nova só com motivo; declare em `meta.json` e no `package.json` do pacote.

## Regras do Tailwind

O pacote é escrito em Tailwind v4. As classes saem do código para dois destinos: apps com Tailwind v4 geram as classes eles mesmos (`theme.css`), e apps sem Tailwind recebem um CSS já compilado (`styles.css`). Por isso:

- **Só classes do tema `uui` para cor, fonte, raio, sombra e densidade.** Cores: `bg-uui-primary`, `text-uui-muted-foreground`, `border-uui-border`, `border-uui-input` (borda de controle), `outline-uui-ring` (foco), `bg-uui-error-subtle`... Fontes: `font-uui`, `font-uui-display` (títulos), `font-uui-heading` (peso de título). Raio: `rounded-uui-sm|md|lg|xl` (ou `rounded-full`). Sombra: `shadow-uui-sm|md|lg`. Densidade: `h-uui-control`, `h-uui-control-sm|lg`, `px-uui-control-x`, `px-uui-cell-x`, `py-uui-cell-y`, `gap-uui-gap`. A lista completa está em `src/styles/theme.css`.
- **Nunca** a paleta padrão do Tailwind (`bg-blue-500`, `text-gray-600`, `border-zinc-200`), nem cor arbitrária (`bg-[#fff]`). Opacidade sobre token pode: `bg-uui-primary/85`.
- **Nunca `dark:`.** Claro e escuro trocam pelos tokens (`data-mode` no `<html>`).
- Espaçamento, tamanho e tipografia usam a escala normal do Tailwind (`gap-2`, `p-4`, `size-4`, `text-sm`), que é a mesma escala de 4px dos tokens.
- Duração, curva e camada pelos tokens: `duration-(--uui-duration-fast)`, `ease-uui`, `z-(--uui-z-modal)`. Animação contínua (`animate-spin`, `animate-pulse`) leva `motion-reduce:animate-none`.
- Não dependa do reset (preflight) do Tailwind: apps sem Tailwind não têm. Declare o que precisa (`m-0`, `border-0`, `bg-transparent`, `p-0` em `<button>`, `font-[inherit]`). O Storybook roda sem reset justamente para isso aparecer.
- Estados: variantes do Tailwind (`hover:`, `focus-visible:`, `disabled:`, `aria-invalid:`, `aria-[current=page]:`) e os data attributes do Base UI (`data-open:`, `data-disabled:`, `data-starting-style:`, `data-ending-style:`, `data-highlighted:`, `data-checked:`). Partes filhas: `group`/`group-data-*` ou `[&_svg]:`.
- Variantes e tamanhos com `cva` (de `class-variance-authority`), como em `button/button.tsx`. Repita a variante como `data-variant`/`data-size` no elemento: é gancho para teste e para o app.
- Todo elemento importante leva `data-slot="<componente>"` ou `data-slot="<componente>-<parte>"`: gancho estável para o app e para compor componentes (`group-data-[slot=...]`), já que não há mais classes próprias.
- Classes longas: quebre em várias strings dentro de `cn(...)`, agrupadas por assunto (layout, cor, estado).
- Foco: `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-uui-ring`. Nunca remova o outline sem substituto.
- Estado não pode depender só de cor: acompanhe com ícone, texto ou forma. Alvo de toque de pelo menos 24px. Mobile primeiro (`max-[480px]:` ou breakpoints `sm:`/`md:`; `@container` quando o componente depende da largura do contêiner).

## Testes

Use `@testing-library/react` e `user-event`, buscando por papel e nome acessível. Teste o que o usuário faz (clicar, digitar, teclado, abrir e fechar), não detalhes de implementação. Todo componente tem um caso com `expectNoA11yViolations` de `src/test/a11y`.

## Status

`planejado` → `em-desenvolvimento` → `experimental` → `estavel` → `depreciado`.

`estavel` é promessa: exige código, história e teste, e o `pnpm gen --check` barra o que não tiver. Na dúvida, publique como `experimental`. `covers` lista só os itens de `catalog-planned.json` que o componente entrega de verdade.

## Antes de entregar

```bash
pnpm gen
```

```bash
pnpm check
```

`pnpm check` roda geração, lint, tipos, testes, build e a instalação num projeto externo. Depois, registre a mudança:

```bash
pnpm changeset
```

Quebra de API (prop removida ou renomeada, comportamento diferente) é `major` e precisa de nota de migração no changeset.
