# Design system

## Tokens

Todos em `packages/ui/src/styles/tokens.css`, com prefixo `--uui-`.

| Grupo      | Tokens                                                                                                                                                          |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Superfície | `background`, `foreground`, `surface`, `surface-elevated`, `overlay`                                                                                            |
| Marca      | `primary`, `primary-foreground`, `secondary`, `secondary-foreground`, `accent`, `accent-foreground`, `link`                                                     |
| Apoio      | `muted`, `muted-foreground`, `border`, `border-strong`, `focus-ring`                                                                                            |
| Estado     | `success`, `warning`, `error`, `info`, cada um com `-foreground` e `-subtle`                                                                                    |
| Tipografia | `font-sans`, `font-heading`, `font-mono`, `text-xs` a `text-3xl`, `leading`, `leading-tight`, `weight-normal`, `weight-medium`, `weight-bold`, `weight-heading` |
| Espaço     | `space-1` a `space-16` (escala de 4px)                                                                                                                          |
| Forma      | `radius-sm`, `radius-md`, `radius-lg`, `radius-xl`, `radius-full`, `shadow-sm`, `shadow-md`, `shadow-lg`                                                        |
| Movimento  | `duration-fast`, `duration`, `duration-slow`, `ease`                                                                                                            |
| Camadas    | `z-sticky`, `z-overlay`, `z-modal`, `z-popover`, `z-toast`, `z-tooltip`                                                                                         |
| Densidade  | `control-height`, `control-height-sm`, `control-height-lg`, `control-padding`, `cell-padding-y`, `cell-padding-x`, `gap`                                        |

## Como os tokens viram classes

`src/styles/theme.css` expõe os tokens ao Tailwind com prefixo `uui`. Os componentes só usam estas classes para cor, fonte, raio, sombra e densidade; espaçamento, tamanho e tipografia usam a escala normal do Tailwind (mesma escala de 4px).

| Token | Classe |
|---|---|
| `--uui-primary`, `--uui-muted-foreground`... | `bg-uui-primary`, `text-uui-muted-foreground`, `border-uui-border`... |
| `--uui-border-strong` | `border-uui-input` |
| `--uui-focus-ring` | `outline-uui-ring` |
| `--uui-font-sans`, `--uui-font-heading`, `--uui-weight-heading` | `font-uui`, `font-uui-display`, `font-uui-heading` |
| `--uui-radius-*`, `--uui-shadow-*` | `rounded-uui-md`, `shadow-uui-lg`... |
| `--uui-control-height*`, `--uui-control-padding`, `--uui-cell-padding-*`, `--uui-gap` | `h-uui-control`, `px-uui-control-x`, `py-uui-cell-y`, `gap-uui-gap`... |
| `--uui-duration*`, `--uui-ease`, `--uui-z-*` | `duration-(--uui-duration)`, `ease-uui`, `z-(--uui-z-modal)` |

Nunca `dark:` nem a paleta padrão do Tailwind: claro, escuro e identidade trocam pelos tokens.

Pares que precisam de contraste: todo `X-foreground` sobre `X` com pelo menos 4,5:1; `border-strong` sobre o fundo com pelo menos 3:1 (borda de controle).

## Modo e densidade

```html
<html data-theme="bn" data-mode="dark" data-density="compact">
```

Os três atributos ficam no mesmo elemento. `data-mode`: `light` ou `dark`. `data-density`: `comfortable` (landing, portal), `default`, `compact` (ERP, tabelas densas). Densidade muda altura de controle, padding de célula e espaçamento; não muda tamanho de fonte.

## Estados

| Estado          | Como aparece                                                       |
| --------------- | ------------------------------------------------------------------ |
| Hover           | Fundo ou borda um passo mais forte                                 |
| Foco            | Contorno de 2px em `focus-ring`, só em `:focus-visible`            |
| Desabilitado    | Opacidade reduzida e `cursor: not-allowed`; some da ordem de foco  |
| Carregando      | Indicador + `aria-busy`; continua focável                          |
| Inválido        | Borda em `error` + mensagem ligada por `aria-describedby`          |
| Somente leitura | Fundo `muted`, texto selecionável                                  |
| Selecionado     | Fundo `accent` + marca (checkbox, `aria-current`, `aria-selected`) |

Estado nunca depende só de cor: vem com ícone, texto ou forma.

## Acessibilidade

Objetivo: WCAG 2.2 AA.

- Tudo operável por teclado; foco sempre visível.
- Popups prendem e devolvem o foco, fecham com Esc.
- Semântica nativa antes de ARIA.
- `prefers-reduced-motion` zera as durações num ponto só (tokens).
- Alvos de toque de pelo menos 24px.
- Cada componente tem um teste com axe. O axe em jsdom **não** mede contraste: contraste de tema novo se confere no Storybook (addon de acessibilidade).

## Texto de interface

A biblioteca não tem i18n. Os poucos textos fixos (rótulo do X, "Carregando", "Nenhum registro encontrado.") têm padrão em pt-BR e são sobrescritos por prop (`labels`, `closeLabel`).

## Ícones

Não há pacote de ícones. Componentes usam SVG inline mínimo para o que é estrutural (X, setas). A aplicação escolhe a biblioteca de ícones (o padrão dos sistemas é `lucide-react`) e passa os ícones como children.
