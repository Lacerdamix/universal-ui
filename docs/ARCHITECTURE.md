# Arquitetura

## Decisões e o motivo de cada uma

| Decisão                                                         | Motivo                                                                                                                                                                                                                                                             |
| --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Tailwind v4 nos componentes, aparência por variáveis `--uui-*`** | Decisão do dono (23/11/2026). Os componentes são escritos com classes Tailwind, no estilo shadcn (`cva`, `cn`). Cor, fonte, raio, sombra e densidade vêm de um tema Tailwind com prefixo `uui` (`bg-uui-primary`, `h-uui-control`) que lê as variáveis `--uui-*`; por isso tema, modo e densidade trocam em tempo de execução, sem rebuild. O prefixo evita colisão com o tema do app (um app shadcn continua com o seu `bg-primary`). |
| **Duas saídas de CSS** | Apps com Tailwind v4 importam `theme.css` e o Tailwind deles gera as classes (o `@source` aponta para o pacote). Apps sem Tailwind ou com v3 importam `styles.css`, já compilado só com as classes usadas, **sem `@layer`** (assim uma classe da biblioteca vence `button { }` do app, como CSS comum) e **sem o reset** do Tailwind (para não mexer no resto do app). |
| **Base UI (`@base-ui/react`) como única família de primitivos** | Headless, sem estilo, compatível com React 17 a 19, mantido ativamente. Um só fornecedor de comportamento acessível evita dois sistemas de foco e de portal na mesma tela.                                                                                         |
| **HTML nativo antes de primitivo**                              | Checkbox, radio, select, input e textarea nativos funcionam com `register` do React Hook Form sem adaptador e já são acessíveis.                                                                                                                                   |
| **Um pacote só (`@lacerdamix/ui`)**                             | Tokens, temas e componentes sempre mudam juntos. Separar em `tokens`, `themes`, `icons`, `motion` criaria pacotes quase vazios e versões para sincronizar. Vira mais de um pacote quando algo precisar de ciclo próprio (ver "Quando dividir").                    |
| **Build com `tsc` + um script** | Saída ESM módulo a módulo: tree shaking natural e `"use client"` preservado para Next. O script monta os CSS e roda a CLI do Tailwind para o `styles.css`. Sem bundler para manter. |
| **Sem Turborepo**                                               | Há um pacote e um app. O cache do Turbo não paga a configuração. Reavaliar quando houver três ou mais pacotes com build.                                                                                                                                           |
| **Metadados por componente (`meta.json`) e tudo o mais gerado** | Barrel, `exports`, manifesto, COMPONENTS.md e registry saem de uma fonte só; não há lista para esquecer de atualizar.                                                                                                                                              |
| **Sem servidor MCP**                                            | O manifesto JSON e a skill `componentes-ui` já deixam o Claude descobrir componentes, props e exemplos lendo arquivos. Um MCP só se justifica se o catálogo passar a viver fora do disco.                                                                          |
| **Biome em vez de ESLint + Prettier**                           | Uma dependência, uma configuração.                                                                                                                                                                                                                                 |

## Camadas

```
styles/tokens.css   variáveis --uui-* (claro, escuro, densidade, movimento)
themes/<id>.css     sobrescreve variáveis; nunca muda comportamento
styles/theme.css    ponte @theme: expõe as variáveis como classes Tailwind com prefixo uui
<componente>.tsx    comportamento, acessibilidade, API e classes Tailwind; sem cor fixa, sem regra de negócio
<componente>.css    exceção, para o que o Tailwind não expressa bem (empilhamento do toast, keyframes)
```

Regras de negócio, chamadas de API, autenticação e permissão ficam no sistema consumidor. O componente recebe dados e devolve eventos.

## Estrutura

```
packages/ui/src/<nome>/   componente (tsx, histórias, teste, meta.json; css só se preciso)
packages/ui/src/styles/   tokens.css, theme.css (ponte Tailwind), storybook.css
packages/ui/src/themes/   bn.css, exemplo.css, _modelo.css
packages/ui/src/utils/    cn, useControlled
apps/demo/                consumidor de exemplo
```

Patterns, blocks e templates entram como pastas de componente com a categoria correspondente no `meta.json` (`patterns`, `landing`, `templates`), compondo os componentes do núcleo sem duplicar implementação.

## O que o build entrega

| Arquivo em `dist/` | Para quem |
|---|---|
| `index.js` + `<nome>/<nome>.js` | Import pelo barrel ou por subcaminho (`@lacerdamix/ui/button`) |
| `theme.css` | Apps com Tailwind v4: tokens + ponte `@theme` + `@source` apontando para o pacote + CSS de exceção dos componentes |
| `styles.css` | Apps sem Tailwind ou com v3: tokens + classes já compiladas, sem `@layer`, sem reset |
| `tokens.css` | Só as variáveis |
| `themes/<id>.css` | Um por identidade |

## Compatibilidade

- React 18 e 19 (`peerDependencies`). Controles usam `forwardRef`.
- SSR: nada toca `window` no import. `scripts/check-external.mjs` renderiza no servidor com React 18 a cada `pnpm check`.
- Next: arquivos interativos começam com `"use client"`. Nenhum import de `next/*`.
- Navegadores: os mesmos do Tailwind v4 (Chrome 111+, Safari 16.4+, Firefox 128+), mais `color-mix()` no tema BN.
- Tailwind: v4 no app para usar `theme.css` ou o registry. Apps com v3 ou sem Tailwind usam `styles.css`.

## Quando dividir em mais pacotes

- **`@lacerdamix/charts`**: quando entrar a biblioteca de gráficos, para quem não usa gráfico não instalar.
- **`@lacerdamix/editor`**: idem para editor de texto rico.
- **Tokens separados**: se um consumidor não React (template Django, e-mail) precisar só das variáveis.

## Pendências conhecidas

- **Sem teste de navegador automatizado.** Os testes rodam em jsdom, que não calcula layout, contraste, foco preso de verdade nem arrasto. Playwright e regressão visual ainda não existem.
- **Conferência visual.** Depois da migração para Tailwind, as 275 histórias foram carregadas no Chromium por uma varredura automática (sem erro de console, nenhuma vazia, nenhuma classe sem regra CSS) e várias foram olhadas à mão nos três temas: botões, tabela, formulário com erro, modal, toast empilhado, app-shell aberto e recolhido, abas verticais, alertas, stepper, checkbox, switch e slider. O caminho sem Tailwind (`styles.css`) foi conferido numa página com CSS hostil de app antigo. Firefox e Safari não foram testados.
- **Diferenças da migração:** spinner e skeleton passaram a usar `animate-spin` e `animate-pulse` do Tailwind (giro de 1 s e pulso de 2 s, antes 0,8 s e 1 s); os pesos médio e negrito ficaram fixos (500 e 600) em vez de seguir `--uui-weight-medium`/`--uui-weight-bold`; alguns textos ganharam a altura de linha da escala do Tailwind.
- **React 18** é coberto por `scripts/check-external.mjs` (instalação e renderização no servidor). A suíte de testes roda em React 19.
- **O pacote não está publicado** em nenhum registro e o repositório não tem remoto. Ver docs/REGISTRY.md.
- **Toast** usa um gerenciador único por página: dois `ToastProvider` mostrariam os mesmos avisos.
- **Field** não expõe o id do label; Slider e Combobox o localizam pelo DOM para montar `aria-labelledby`.
- **Drawer** não troca sozinho de lateral para folha inferior no celular; menu e context-menu não têm submenu.
- **IconButton** sempre leva `data-slot="button"`: o Button não aceita outro slot.
