# GITHUB_SOURCES

Fontes externas avaliadas para a biblioteca `@lacerdamix/ui`. Consulte este arquivo no passo 5 de `CONTRIBUTING.md`, depois de esgotar o que já existe, o HTML nativo e o Base UI.

**Data da avaliação: 2026-11-23.**

> **Mudança de stack depois desta avaliação (23/11/2026, mesmo dia):** a biblioteca passou de CSS puro para **Tailwind v4** (decisão do dono), mantendo Base UI como primitivo e as variáveis `--uui-*` como tema. O critério "compatibilidade com a stack" abaixo foi pontuado contra CSS puro. Com Tailwind, as fontes do ecossistema shadcn que já têm variante Base UI (`shadcn-ui/ui` em `apps/v4/registry/bases/base`, `cosscom/ui`, `keenthemes/reui`, `tailark/blocks`) ficam **mais diretas de adaptar**: troca-se a paleta delas pelas classes `uui` em vez de reescrever o estilo inteiro. Licenças, manutenção e as demais notas não mudam. Reavaliar a nota de compatibilidade na próxima revisão.

## Como foi feita

- Descoberta: 42 buscas `gh search repos` por especialidade (data grid, date picker, agenda, kanban, editor, upload, gráficos, comando, toast, arrastar, lista virtual, form builder, template admin, blocos de landing, animação, primitivos headless, color picker, telefone e máscara, carrossel, organograma, PDF, mapa, gantt), que devolveram 1143 repositórios distintos, mais os 105 do catálogo `componentes-ui`.
- Triagem: 159 repositórios consultados um a um com `gh api repos/<dono>/<repo>`.
- Inspeção: 52 repositórios (os 40 finalistas e 12 concorrentes diretos) tiveram LICENSE, README, último commit e última release lidos, e o `package.json` do pacote principal quando localizado. Outros 19 tiveram só o início do LICENSE lido, por terem licença que o GitHub não reconheceu.
- Nada foi clonado, instalado ou executado. Todo conteúdo externo foi lido como dado.

### O que é dado verificado

Conferido por chamada à API do GitHub em 2026-11-23:

- Existência, nome atual do repositório, estrelas, licença detectada pelo GitHub, data do último push, se está arquivado e número de issues e PRs abertos.
- Para os 52 inspecionados: o texto do arquivo de licença, o SHA do último commit do branch padrão, a tag e a data da última release, e os campos `version`, `license`, `peerDependencies` e `dependencies` do `package.json` do pacote principal.
- Compatibilidade com React é a faixa declarada em `peerDependencies`. Não foi testada.
- Sete páginas em seis sites foram lidas para licença e preço: ui.aceternity.com (pricing e licence), shadcnblocks.com/license, untitledui.com/license, 21st.dev/terms, primeui.dev/nextchapter e fullcalendar.io/pricing. A página schedule-x.dev/premium devolveu erro 502 e ficou sem conferir.

### O que é juízo

- As notas de qualidade técnica, acessibilidade, documentação e performance. Elas vêm da leitura do README, da lista de dependências, da estrutura do repositório e do conhecimento prévio sobre cada biblioteca. Não houve auditoria linha a linha, medição de bundle, execução de testes nem teste com leitor de tela.
- Em bibliotecas sem interface (validação, estado de formulário, virtualização), a nota de acessibilidade mede o quanto a API ajuda ou atrapalha a construir algo acessível.
- Os motivos da tabela "Demais candidatos" são juízo a partir de metadados e descrição; a licença dessa tabela é o campo do GitHub, salvo quando marcada como "(lido)".
- Onde algo não pôde ser conferido está escrito "não verificado".

### Regra de licença (eliminatória)

Licença ausente, desconhecida, incompatível ou que dependa de autorização não obtida recebe status **rejeitado** para incorporação de código, qualquer que seja a nota. Pode continuar como referência visual. Entram nessa regra:

- **Commons Clause** (MIT + Commons Clause): proíbe redistribuir os próprios componentes, sozinhos, em pacote ou em versão portada. Uma biblioteca de componentes distribuída a vários sistemas é exatamente isso.
- **Licenças duplas** com parte comercial: só a parte aberta pode ser usada, e está indicado qual é.
- **Partes pagas** (Pro, Premium, Enterprise, Plus): nunca copiar, mesmo que o código esteja visível no site.
- **GPL, AGPL e MPL**: não entram como código copiado nem como dependência.
- **Apache-2.0, MIT, ISC e BSD**: aceitas. Ao adaptar código, manter o aviso de copyright e registrar a origem.

### Significado dos status

| Status       | Significado                                                                                                                                                            |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| aprovado     | Licença conferida e compatível, e encaixa na stack. Pode ser usado na forma indicada.                                                                                  |
| referência   | Licença permite consultar, mas não entra código nem dependência: a arquitetura proíbe (Radix, React Aria, CSS-in-JS, Tailwind obrigatório) ou algo já instalado cobre. |
| experimental | Licença ok, risco técnico alto. Só atrás de `peerDependency` opcional e em componente com status `experimental`.                                                       |
| rejeitado    | Licença eliminatória. Não usar código.                                                                                                                                 |

Rubrica (0 a 100): qualidade técnica e arquitetura 25, acessibilidade e usabilidade 20, manutenção 15, compatibilidade com a stack (CSS puro, Base UI, React 18 e 19, Vite e Next) 15, documentação 10, performance e dependências 10, comunidade 5. Estrelas pesam só nos 5 pontos de comunidade.

## Já incorporados na biblioteca

| Pacote                                                       | Versão | Forma       | Licença                                                                                         | O que usamos                                                                                                          |
| ------------------------------------------------------------ | ------ | ----------- | ----------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| [`@base-ui/react`](https://github.com/mui/base-ui)           | 1.9.0  | dependência | MIT, conferida no LICENSE do repositório e no pacote instalado (Copyright 2019 Material-UI SAS) | Primitivos e o hook `useRender`. O CSS do Dialog foi adaptado dos exemplos em CSS Modules da documentação do Base UI. |
| [`@tanstack/react-table`](https://github.com/TanStack/table) | 9.3.1  | dependência | MIT, conferida no LICENSE do repositório e no pacote instalado (Copyright 2016 Tanner Linsley)  | Base da DataTable.                                                                                                    |

Pendência: o MIT pede que o aviso de copyright acompanhe trechos copiados. `packages/ui/src/dialog/dialog.css` não tem comentário de origem e o repositório não tem um arquivo de avisos de terceiros. Vale acrescentar a atribuição ao Base UI.

## Escolha por função

Ordem de consulta para código a adaptar, depois do escolhido de cada função: `shadcn-ui/ui` (pasta `apps/v4/registry/bases/base`), `cosscom/ui`, `keenthemes/reui`, e por fim `kibo`, `tailark` e `magicui`.

| Função                    | Escolhido                                                                               | Por que os outros perderam                                                                                                                                                                                                                                |
| ------------------------- | --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Primitivos                | `@base-ui/react` (instalado)                                                            | Radix: a regra proíbe misturar e a manutenção é mais lenta. React Aria: outra família, API verbosa. Headless UI: conjunto pequeno, sem push desde 2026-04. Ark UI e Ariakit: outras famílias.                                                             |
| Tabela                    | `@tanstack/react-table` 9 (instalado)                                                   | material-react-table e mantine-react-table: amarrados a MUI e Mantine. DataTable do PrimeReact: biblioteca congelada.                                                                                                                                     |
| Data grid                 | TanStack Table + TanStack Virtual, com células editáveis escritas por nós               | Comcast/react-data-grid: só React 19.2 e ainda beta (experimental). AG Grid: Community é MIT, mas pesado e com os recursos-chave em Enterprise pago. Glide: canvas, última release em 2024. Handsontable: licença não comercial. LyteNyte: licença dupla. |
| Formulário                | `Field` e `Form` do Base UI na interface; `react-hook-form` no app para o estado        | TanStack Form: bom, mas não se mistura com RHF e tem menos exemplos. Formik: sem push desde 2025-11. rjsf: gera UI com tema próprio.                                                                                                                      |
| Validação                 | `zod` 4, no app                                                                         | Valibot: menor, menos adoção. Yup: inferência de tipos mais fraca.                                                                                                                                                                                        |
| Datas                     | `<input type="date">` quando bastar; `react-day-picker` 10 para calendário e intervalo  | react-datepicker: CSS acoplado, sem push desde 2026-04. react-calendar e react-date-picker (wojtekmaj): CSS próprio. Mantine dates: exige React 19.2. React Aria: outra família. cally: web component.                                                    |
| Agenda                    | `fullcalendar` 7 (parte MIT)                                                            | react-big-calendar: quatro bibliotecas de data e lodash em `dependencies`, sem push desde 2026-06. schedule-x: Preact por baixo e plugins pagos não verificados. Mantine schedule: o Mantine 9 exige React 19.2.                                          |
| Gráficos                  | `recharts` 3                                                                            | nivo: última release em 2025-05. visx: baixo nível, sem push desde 2026-06. ECharts e Chart.js: canvas, difíceis de vestir com tokens. ApexCharts: licença com teto de receita. Tremor: parado.                                                           |
| Arrastar                  | `@dnd-kit/react`                                                                        | pragmatic-drag-and-drop: leve e estável, mas acessibilidade por nossa conta (segunda opção). hello-pangea/dnd: só listas. react-dnd e SortableJS: parados.                                                                                                |
| Editor                    | `tiptap` 3                                                                              | Lexical: bom, exige mais UI nossa (segunda opção). Plate: Tailwind e shadcn. BlockNote: MPL e GPL. Quill: sem push desde 2025-07.                                                                                                                         |
| Toast                     | Toast do Base UI (instalado), com API e visual no estilo Sonner                         | sonner, react-toastify e react-hot-toast: bons, mas duplicam o que já está instalado.                                                                                                                                                                     |
| Animação                  | CSS com `--uui-duration*`; `motion` só na família landing                               | GSAP: licença própria não verificada. react-bits e animate-ui: Commons Clause. motion-primitives: Tailwind.                                                                                                                                               |
| Ícones                    | `lucide` (SVG embutido nos ícones internos; o app passa os demais por prop)             | Tabler Icons: MIT, segunda opção. Phosphor: sem push desde 2026-01. Radix Icons: conjunto pequeno. Untitled UI Icons: licença proíbe uso em biblioteca.                                                                                                   |
| Upload                    | `<input type="file">` quando bastar; `react-dropzone` 20 para arrastar                  | Uppy: pesado, UI própria. FilePond: UI e CSS próprios.                                                                                                                                                                                                    |
| Virtualização             | `@tanstack/react-virtual`                                                               | virtua: ainda 0.x. react-window: bom, menos flexível. react-virtuoso: repo com pacotes de licença não verificada. react-virtualized: legado.                                                                                                              |
| Comando                   | Autocomplete do Base UI dentro de Dialog                                                | cmdk: depende de Radix e está sem push desde 2025-10. kbar: estilo próprio.                                                                                                                                                                               |
| Carrossel                 | `scroll-snap` em CSS; `embla-carousel` 8.6 quando precisar de loop, autoplay ou arrasto | Swiper: pesado, CSS próprio. react-slick: sem push desde 2025-08. keen-slider: sem push desde 2026-01.                                                                                                                                                    |
| Máscara, telefone e moeda | NumberField do Base UI para número e moeda; `maskito` para máscara e telefone           | react-number-format: sem push desde 2026-03. imaskjs: sem push desde 2024-10. react-phone-number-input: CSS próprio.                                                                                                                                      |
| Diagrama e organograma    | `@xyflow/react`                                                                         | org-chart (bumbeishvili): d3 imperativo. react-orgchart: pouca adoção.                                                                                                                                                                                    |

Sem escolha ainda, por não haver componente planejado em andamento: color picker (candidato `react-colorful`), lightbox (`yet-another-react-lightbox`), recorte de imagem (`react-easy-crop`), PDF (`react-pdf`), painéis redimensionáveis (`react-resizable-panels`), grade de dashboard (`react-grid-layout`) e mapa. Estão em "Demais candidatos" e precisam de ficha antes de entrar.

## Os 40 finalistas

Resultado: 24 aprovados, 13 como referência, 1 experimental e 2 rejeitados.

| Repositório                                                                           | Categoria                         | Licença verificada                  | Último push | Nota | Status       | Forma permitida de reutilização |
| ------------------------------------------------------------------------------------- | --------------------------------- | ----------------------------------- | ----------- | ---- | ------------ | ------------------------------- |
| [mui/base-ui](https://github.com/mui/base-ui)                                         | Primitivos headless               | MIT                                 | 2026-11-21  | 92   | aprovado     | dependência                     |
| [react-hook-form/react-hook-form](https://github.com/react-hook-form/react-hook-form) | Formulário (estado)               | MIT                                 | 2026-11-22  | 89   | aprovado     | dependência                     |
| [TanStack/table](https://github.com/TanStack/table)                                   | Tabela (lógica headless)          | MIT                                 | 2026-11-18  | 88   | aprovado     | dependência                     |
| [storybookjs/storybook](https://github.com/storybookjs/storybook)                     | Ferramenta (documentação e teste) | MIT                                 | 2026-11-22  | 88   | aprovado     | dependência                     |
| [TanStack/virtual](https://github.com/TanStack/virtual)                               | Virtualização                     | MIT                                 | 2026-11-22  | 87   | aprovado     | dependência                     |
| [gpbl/react-day-picker](https://github.com/gpbl/react-day-picker)                     | Datas (calendário)                | MIT                                 | 2026-10-21  | 87   | aprovado     | dependência                     |
| [colinhacks/zod](https://github.com/colinhacks/zod)                                   | Validação (esquema)               | MIT                                 | 2026-11-22  | 86   | aprovado     | dependência                     |
| [motiondivision/motion](https://github.com/motiondivision/motion)                     | Animação                          | MIT                                 | 2026-11-22  | 86   | aprovado     | dependência                     |
| [lucide-icons/lucide](https://github.com/lucide-icons/lucide)                         | Ícones                            | ISC (ícones vindos do Feather: MIT) | 2026-11-22  | 86   | aprovado     | dependência                     |
| [shadcn-ui/ui](https://github.com/shadcn-ui/ui)                                       | Registro copia-e-cola             | MIT                                 | 2026-11-21  | 84   | aprovado     | adaptar código com atribuição   |
| [mantinedev/mantine](https://github.com/mantinedev/mantine)                           | Kit completo estilizado           | MIT                                 | 2026-11-21  | 84   | aprovado     | adaptar código com atribuição   |
| [xyflow/xyflow](https://github.com/xyflow/xyflow)                                     | Diagramas e fluxos                | MIT                                 | 2026-11-19  | 84   | aprovado     | dependência                     |
| [react-dropzone/react-dropzone](https://github.com/react-dropzone/react-dropzone)     | Upload                            | MIT                                 | 2026-11-22  | 84   | aprovado     | dependência                     |
| [adobe/react-spectrum](https://github.com/adobe/react-spectrum)                       | Primitivos headless (React Aria)  | Apache-2.0                          | 2026-11-22  | 83   | referência   | só referência visual            |
| [clauderic/dnd-kit](https://github.com/clauderic/dnd-kit)                             | Arrastar e soltar                 | MIT                                 | 2026-10-31  | 83   | aprovado     | dependência                     |
| [ueberdosis/tiptap](https://github.com/ueberdosis/tiptap)                             | Editor de texto rico              | MIT                                 | 2026-11-22  | 83   | aprovado     | dependência                     |
| [taiga-family/maskito](https://github.com/taiga-family/maskito)                       | Máscara de input                  | Apache-2.0                          | 2026-11-16  | 83   | aprovado     | dependência                     |
| [fullcalendar/fullcalendar](https://github.com/fullcalendar/fullcalendar)             | Agenda                            | MIT (padrão; Premium é pago)        | 2026-11-12  | 81   | aprovado     | dependência                     |
| [cosscom/ui](https://github.com/cosscom/ui)                                           | Registro copia-e-cola (Base UI)   | MIT                                 | 2026-11-19  | 80   | aprovado     | adaptar código com atribuição   |
| [emilkowalski/sonner](https://github.com/emilkowalski/sonner)                         | Toast                             | MIT                                 | 2026-08-10  | 80   | referência   | só referência visual            |
| [davidjerleke/embla-carousel](https://github.com/davidjerleke/embla-carousel)         | Carrossel                         | MIT                                 | 2026-11-01  | 80   | aprovado     | dependência                     |
| [recharts/recharts](https://github.com/recharts/recharts)                             | Gráficos                          | MIT                                 | 2026-11-22  | 79   | aprovado     | dependência                     |
| [radix-ui/primitives](https://github.com/radix-ui/primitives)                         | Primitivos headless               | MIT                                 | 2026-10-14  | 76   | referência   | só referência visual            |
| [heroui-inc/heroui](https://github.com/heroui-inc/heroui)                             | Kit completo estilizado           | Apache-2.0                          | 2026-11-22  | 75   | referência   | só referência visual            |
| [chakra-ui/chakra-ui](https://github.com/chakra-ui/chakra-ui)                         | Kit completo estilizado           | MIT                                 | 2026-11-23  | 74   | referência   | só referência visual            |
| [Comcast/react-data-grid](https://github.com/Comcast/react-data-grid)                 | Data grid                         | MIT                                 | 2026-11-23  | 74   | experimental | dependência                     |
| [mui/material-ui](https://github.com/mui/material-ui)                                 | Kit completo estilizado           | MIT                                 | 2026-11-23  | 72   | referência   | só referência visual            |
| [keenthemes/reui](https://github.com/keenthemes/reui)                                 | Registro copia-e-cola             | MIT                                 | 2026-10-16  | 69   | aprovado     | adaptar código com atribuição   |
| [tailwindlabs/headlessui](https://github.com/tailwindlabs/headlessui)                 | Primitivos headless               | MIT                                 | 2026-04-13  | 68   | referência   | só referência visual            |
| [untitleduico/react](https://github.com/untitleduico/react)                           | Kit copia-e-cola (React Aria)     | MIT (só o repo aberto)              | 2026-11-18  | 68   | referência   | só referência visual            |
| [plouc/nivo](https://github.com/plouc/nivo)                                           | Gráficos                          | MIT                                 | 2026-07-21  | 67   | referência   | só referência visual            |
| [tailark/blocks](https://github.com/tailark/blocks)                                   | Blocos de marketing               | MIT                                 | 2026-07-29  | 60   | aprovado     | adaptar código com atribuição   |
| [magicuidesign/magicui](https://github.com/magicuidesign/magicui)                     | Landing e efeitos                 | MIT                                 | 2026-11-17  | 59   | aprovado     | adaptar código com atribuição   |
| [DavidHDev/react-bits](https://github.com/DavidHDev/react-bits)                       | Landing e efeitos                 | MIT + Commons Clause                | 2026-11-19  | 59   | rejeitado    | só referência visual            |
| [shadcnblocks/kibo](https://github.com/shadcnblocks/kibo)                             | Registro copia-e-cola             | MIT                                 | 2026-05-04  | 59   | aprovado     | adaptar código com atribuição   |
| [primefaces/primereact](https://github.com/primefaces/primereact)                     | Kit completo estilizado           | MIT (só versões já publicadas)      | 2026-11-02  | 59   | referência   | só referência visual            |
| [bigcalendar/react-big-calendar](https://github.com/bigcalendar/react-big-calendar)   | Agenda                            | MIT                                 | 2026-06-01  | 57   | referência   | só referência visual            |
| [shadcnstudio/shadcn-studio](https://github.com/shadcnstudio/shadcn-studio)           | Registro copia-e-cola             | MIT + Commons Clause                | 2026-08-20  | 55   | rejeitado    | só referência visual            |
| [vercel/ai-elements](https://github.com/vercel/ai-elements)                           | Chat e IA                         | Apache-2.0                          | 2026-10-14  | 53   | referência   | só referência visual            |
| [21st-dev/magic-mcp](https://github.com/21st-dev/magic-mcp)                           | Ferramenta (MCP de busca)         | ISC                                 | 2026-09-09  | 46   | referência   | só referência visual            |

"Dependência" quer dizer `peerDependency` opcional sempre que a biblioteca é pesada ou serve a poucos componentes, como manda o `CONTRIBUTING.md`. Em "só referência visual" não se copia código.

### Fichas

#### mui/base-ui

**92/100 · aprovado · dependência** · Primitivos headless · MIT

- Funcionalidades: 37 componentes sem estilo na versão instalada: Dialog, AlertDialog, Drawer, Popover, PreviewCard, Tooltip, Menu, ContextMenu, Menubar, NavigationMenu, Select, Combobox, Autocomplete, Tabs, Accordion, Collapsible, Toast, Slider, Switch, Checkbox, RadioGroup, NumberField, OTPField, Field, Fieldset, Form, ScrollArea, Toolbar, Meter, Progress. Hook `useRender` e estados por `data-*`.
- Notas: qualidade 23/25, acessibilidade 19/20, manutenção 14/15, stack 15/15, docs 8/10, performance 9/10, comunidade 4/5.
- Compatibilidade: peerDependencies: React 17, 18 e 19. Sem CSS próprio. Funciona em Vite e Next (componentes cliente).
- Dependências principais: @floating-ui/react-dom, @floating-ui/utils, @base-ui/utils, use-sync-external-store, @babel/runtime. Peers opcionais: date-fns ^4 e @date-fns/tz.
- Recomendado para nós: Tudo que precisa de popup, foco preso ou setas: Drawer/Sheet, Toast, Combobox, Multi Select, Autocomplete (base da Command Palette), NumberField (Number e Currency Input), OTPField, NavigationMenu, ContextMenu, Slider, ScrollArea, PreviewCard (Hover Card), Toolbar.
- Riscos: Ritmo alto de releases: ler o changelog a cada minor. 489 issues e PRs abertos. Os peers opcionais de date-fns sugerem componentes de data a caminho (não verificado).
- Avaliado em: commit `52fac37` (2026-11-20), release `v1.9.0` de 2026-10-09, pacote `@base-ui/react` 1.9.0. Último push 2026-11-21; 11472 estrelas; 489 issues e PRs abertos.

#### react-hook-form/react-hook-form

**89/100 · aprovado · dependência** · Formulário (estado) · MIT

- Funcionalidades: Estado de formulário não controlado, validação, `useFieldArray`, resolvers para esquemas.
- Notas: qualidade 22/25, acessibilidade 15/20, manutenção 14/15, stack 14/15, docs 9/10, performance 10/10, comunidade 5/5.
- Compatibilidade: peerDependencies: React 16.8 a 19. Sem dependências.
- Dependências principais: nenhuma.
- Recomendado para nós: Multi-Step Form, Form Wizard, Dynamic Field Array; exemplo de ligação `Field` + `Controller`. O pacote não deve depender dele: fica no app (hoje é devDependency para testes).
- Riscos: v8 em beta (tag v8.0.0-beta.5): a API pode mudar na próxima major.
- Avaliado em: commit `074d174` (2026-11-22), release `v7.92.0` de 2026-11-11, pacote `react-hook-form` 7.92.0. Último push 2026-11-22; 44926 estrelas; 6 issues e PRs abertos.

#### TanStack/table

**88/100 · aprovado · dependência** · Tabela (lógica headless) · MIT

- Funcionalidades: Modelo de linhas e colunas sem HTML: ordenar, filtrar, paginar, selecionar, agrupar, expandir, fixar, reordenar e redimensionar colunas; modos `manual*` para servidor.
- Notas: qualidade 23/25, acessibilidade 14/20, manutenção 14/15, stack 15/15, docs 8/10, performance 9/10, comunidade 5/5.
- Compatibilidade: peerDependencies: React >=18. Não gera HTML nem CSS.
- Dependências principais: @tanstack/table-core, @tanstack/react-store.
- Recomendado para nós: Data Table (feito), Selectable Rows, Column Visibility/Resizing/Pinning/Ordering, Row Expansion, Grouped Rows, Server-Side Pagination.
- Riscos: A API da v9 difere da v8: exemplos antigos (shadcn, tablecn) podem estar na v8 (não verificado). Releases são por pacote. Acessibilidade da tabela é responsabilidade nossa.
- Avaliado em: commit `1cfb2e5` (2026-11-18), release `@tanstack/vue-table-devtools@9.3.2` de 2026-11-14, pacote `@tanstack/react-table` 9.3.1. Último push 2026-11-18; 28603 estrelas; 87 issues e PRs abertos.

#### storybookjs/storybook

**88/100 · aprovado · dependência** · Ferramenta (documentação e teste) · MIT

- Funcionalidades: Ambiente de histórias, documentação e teste de componentes, com addon de acessibilidade.
- Notas: qualidade 22/25, acessibilidade 17/20, manutenção 15/15, stack 14/15, docs 9/10, performance 6/10, comunidade 5/5.
- Compatibilidade: Já em uso no pacote (`storybook` ^10.6.8 com `@storybook/react-vite`). Só em desenvolvimento.
- Dependências principais: esbuild, oxc-parser, oxc-resolver, @storybook/icons.
- Recomendado para nós: Não é componente. Manter como devDependency.
- Riscos: Superfície grande de supply chain, limitada a desenvolvimento. Major 11 em beta (tag v11.0.0-beta.3).
- Avaliado em: commit `20075e6` (2026-11-20), release `v10.6.8` de 2026-11-20, release v10.6.8. Último push 2026-11-22; 91686 estrelas; 1904 issues e PRs abertos.

#### TanStack/virtual

**87/100 · aprovado · dependência** · Virtualização · MIT

- Funcionalidades: Virtualização headless de listas, grades e tabelas, com medição dinâmica.
- Notas: qualidade 22/25, acessibilidade 14/20, manutenção 14/15, stack 15/15, docs 8/10, performance 10/10, comunidade 4/5.
- Compatibilidade: peerDependencies: React 16.8 a 19. Sem CSS.
- Dependências principais: @tanstack/virtual-core.
- Recomendado para nós: Virtualized Table; listas longas em Select, Combobox e Command Palette. Só acima de cerca de 1000 linhas.
- Riscos: Leitor de tela precisa de `aria-rowcount`/`aria-rowindex` escritos por nós. Entrar como peerDependency opcional.
- Avaliado em: commit `ec46ffc` (2026-11-22), release `@tanstack/svelte-virtual@3.13.54` de 2026-11-22, pacote `@tanstack/react-virtual` 3.14.28. Último push 2026-11-22; 7203 estrelas; 88 issues e PRs abertos.

#### gpbl/react-day-picker

**87/100 · aprovado · dependência** · Datas (calendário) · MIT

- Funcionalidades: Calendário de dia único, múltiplo e intervalo; localização; calendários persa, hebraico, hijri, budista e etíope em pacotes separados.
- Notas: qualidade 21/25, acessibilidade 18/20, manutenção 13/15, stack 14/15, docs 9/10, performance 8/10, comunidade 4/5.
- Compatibilidade: peerDependencies: React >=16.8. Estilo por classes e variáveis CSS próprias, substituível.
- Dependências principais: date-fns, @date-fns/tz. Também publicado como `@daypicker/react` (invólucro do mesmo pacote).
- Recomendado para nós: Calendar, Date Picker, Date Range Picker, Date Range Filter. Antes disso, `<input type="date">` nativo quando bastar.
- Riscos: A v10 é recente (a release avaliada, v10.0.2, é de 2026-09-30): exemplos de v8 e v9 não servem. date-fns entra como dependência transitiva.
- Avaliado em: commit `a3a3cd2` (2026-10-21), release `v10.0.2` de 2026-09-30, pacote `react-day-picker` 10.0.2. Último push 2026-10-21; 6865 estrelas; 25 issues e PRs abertos.

#### colinhacks/zod

**86/100 · aprovado · dependência** · Validação (esquema) · MIT

- Funcionalidades: Esquemas tipados com inferência de tipo e mensagens de erro configuráveis.
- Notas: qualidade 23/25, acessibilidade 12/20, manutenção 14/15, stack 14/15, docs 9/10, performance 9/10, comunidade 5/5.
- Compatibilidade: Sem peerDependencies; não depende de React.
- Dependências principais: nenhuma.
- Recomendado para nós: Só em exemplos e testes (Validation Message). Fica no app; o pacote não deve importar zod.
- Riscos: Baixo. As mensagens de erro padrão são em inglês: configurar a tradução no app.
- Avaliado em: commit `d40c329` (2026-11-22), release `v4.6.7` de 2026-10-12, pacote `zod` 4.6.7. Último push 2026-11-22; 44389 estrelas; 125 issues e PRs abertos.

#### motiondivision/motion

**86/100 · aprovado · dependência** · Animação · MIT

- Funcionalidades: Animação declarativa (antigo Framer Motion): layout, gestos, scroll, presença.
- Notas: qualidade 23/25, acessibilidade 14/20, manutenção 15/15, stack 13/15, docs 9/10, performance 7/10, comunidade 5/5.
- Compatibilidade: peerDependencies opcionais: React 18 e 19.
- Dependências principais: framer-motion, motion-dom, motion-utils, tslib.
- Recomendado para nós: Só na família landing e em efeitos que CSS não resolve, como peerDependency opcional. O padrão continua sendo transição CSS com `--uui-duration*`.
- Riscos: Motion+ (APIs premium como Cursor e Ticker) é pago: não usar. Pesa no bundle. Sem release no GitHub, só tag.
- Avaliado em: commit `1b37480` (2026-11-21), sem release no GitHub, tag v14.14.0. Último push 2026-11-22; 35464 estrelas; 9 issues e PRs abertos.

#### lucide-icons/lucide

**86/100 · aprovado · dependência** · Ícones · ISC (ícones vindos do Feather: MIT)

- Funcionalidades: Ícones SVG em traço, um componente por ícone, com tree-shaking.
- Notas: qualidade 20/25, acessibilidade 14/20, manutenção 15/15, stack 15/15, docs 8/10, performance 9/10, comunidade 5/5.
- Compatibilidade: `lucide-react`: React 16.5 a 19. Sem dependências.
- Dependências principais: nenhuma.
- Recomendado para nós: Ícones internos (fechar, chevron, check, busca, olho) como SVG embutido com atribuição; para o resto, o app passa o ícone por prop.
- Riscos: Nomes de ícones mudam entre versões. O GitHub não reconhece a licença porque o arquivo junta ISC e MIT; ambos permissivos.
- Avaliado em: commit `e00b2b2` (2026-11-22), release `1.77.0` de 2026-11-20, release 1.77.0. Último push 2026-11-22; 25946 estrelas; 313 issues e PRs abertos.

#### shadcn-ui/ui

**84/100 · aprovado · adaptar código com atribuição** · Registro copia-e-cola · MIT

- Funcionalidades: Registro de componentes e blocos. O registro v4 tem três bases: `apps/v4/registry/bases/base` (Base UI), `bases/radix` e `bases/aria`.
- Notas: qualidade 22/25, acessibilidade 17/20, manutenção 14/15, stack 10/15, docs 9/10, performance 7/10, comunidade 5/5.
- Compatibilidade: Original exige Tailwind v4 e `components.json`. Para nós: copiar da base `base`, reescrever as classes em CSS com `--uui-*`.
- Dependências principais: Do site: @base-ui/react, radix-ui, react-aria-components, class-variance-authority, cmdk, vaul, sonner, recharts, react-day-picker, embla-carousel-react, input-otp, @tanstack/react-table, tailwind.
- Recomendado para nós: Sidebar, Sheet, Command, Calendar, Chart Container, Carousel, Stepper, Navigation Menu, Breadcrumbs, blocos de dashboard e de autenticação.
- Riscos: Tailwind obrigatório no original. 1754 issues e PRs abertos; o código muda muito: registrar o SHA de onde cada trecho foi adaptado.
- Avaliado em: commit `bfa64ff` (2026-11-21), release `shadcn@4.23.0` de 2026-10-27, CLI `shadcn` 4.23.0. Último push 2026-11-21; 128781 estrelas; 1754 issues e PRs abertos.

#### mantinedev/mantine

**84/100 · aprovado · adaptar código com atribuição** · Kit completo estilizado · MIT

- Funcionalidades: Mais de 100 componentes e hooks em CSS Modules com variáveis CSS; pacotes core, hooks, dates, charts, dropzone, carousel, notifications, spotlight, tiptap, schedule e form.
- Notas: qualidade 23/25, acessibilidade 16/20, manutenção 15/15, stack 8/15, docs 10/10, performance 7/10, comunidade 5/5.
- Compatibilidade: `@mantine/core` 9.8.2 exige React ^19.2.0 (a 8.3.0 aceitava ^18 || ^19, conferido). Não pode ser dependência: metade dos sistemas está em React 18.
- Dependências principais: @floating-ui/react, clsx, react-number-format, react-remove-scroll, type-fest.
- Recomendado para nós: É o kit cujo CSS mais se parece com o nosso (variáveis, sem Tailwind): adaptar CSS de AppShell, Stepper, Timeline, RangeSlider, ColorPicker, Rating e hooks utilitários.
- Riscos: Usa primitivos próprios, não Base UI: adaptar só estilo e ideias, não o comportamento.
- Avaliado em: commit `06e6031` (2026-11-21), release `9.8.2` de 2026-11-20, pacote `@mantine/core` 9.8.2. Último push 2026-11-21; 31973 estrelas; 53 issues e PRs abertos.

#### xyflow/xyflow

**84/100 · aprovado · dependência** · Diagramas e fluxos · MIT

- Funcionalidades: React Flow: nós e arestas com zoom, pan, minimapa e controles.
- Notas: qualidade 22/25, acessibilidade 14/20, manutenção 14/15, stack 13/15, docs 9/10, performance 7/10, comunidade 5/5.
- Compatibilidade: peerDependencies: React >=18. CSS próprio com variáveis, mapeável para tokens.
- Dependências principais: @xyflow/system (d3-drag, d3-zoom, d3-selection), zustand, classcat, react-compiler-runtime.
- Recomendado para nós: Organization Chart, Hierarchy Tree, Relationship View, Approval Flow, Workflow Steps. peerDependency opcional.
- Riscos: O README pede assinatura a quem remover o selo de atribuição e diz que isso é expectativa, não exigência legal. React Flow Pro (exemplos avançados) é pago.
- Avaliado em: commit `29ab9e0` (2026-11-17), release `@xyflow/svelte@2.0.2` de 2026-11-17, pacote `@xyflow/react` 13.0.2. Último push 2026-11-19; 39116 estrelas; 141 issues e PRs abertos.

#### react-dropzone/react-dropzone

**84/100 · aprovado · dependência** · Upload · MIT

- Funcionalidades: Hook `useDropzone`: arrastar arquivos, validar tipo e tamanho, abrir seletor.
- Notas: qualidade 19/25, acessibilidade 15/20, manutenção 14/15, stack 14/15, docs 8/10, performance 9/10, comunidade 5/5.
- Compatibilidade: peerDependencies: React >=18. Sem CSS.
- Dependências principais: attr-accept, file-selector.
- Recomendado para nós: Dropzone, File Upload, Image Upload, Media Upload. peerDependency opcional; `<input type="file">` nativo quando bastar.
- Riscos: Baixo. Progresso e envio ficam com o app.
- Avaliado em: commit `6871517` (2026-11-22), release `v20.2.1` de 2026-11-19, release v20.2.1. Último push 2026-11-22; 11026 estrelas; 0 issues e PRs abertos.

#### adobe/react-spectrum

**83/100 · referência · só referência visual** · Primitivos headless (React Aria) · Apache-2.0

- Funcionalidades: React Aria Components: o conjunto mais completo em acessibilidade, datas, tabelas e internacionalização.
- Notas: qualidade 24/25, acessibilidade 20/20, manutenção 14/15, stack 5/15, docs 9/10, performance 6/10, comunidade 5/5.
- Compatibilidade: peerDependencies: React 16.8 a 19. Outra família de primitivos: não entra.
- Dependências principais: react-aria, react-stately, @internationalized/date, @internationalized/string, @swc/helpers.
- Recomendado para nós: Nenhum como código. Usar como gabarito de teclado e leitor de tela ao escrever testes de acessibilidade.
- Riscos: Apache-2.0 exige manter avisos de copyright se algum trecho for copiado. API verbosa.
- Avaliado em: commit `6be3466` (2026-11-21), release `react-aria-components@1.22.0` de 2026-10-09, pacote `react-aria-components` 1.22.1. Último push 2026-11-22; 16061 estrelas; 681 issues e PRs abertos.

#### clauderic/dnd-kit

**83/100 · aprovado · dependência** · Arrastar e soltar · MIT

- Funcionalidades: Arrastar e ordenar com ponteiro, toque e teclado, anúncios para leitor de tela; núcleo agnóstico com adaptadores.
- Notas: qualidade 21/25, acessibilidade 17/20, manutenção 12/15, stack 13/15, docs 7/10, performance 8/10, comunidade 5/5.
- Compatibilidade: `@dnd-kit/react`: React 18 e 19.
- Dependências principais: @dnd-kit/abstract, @dnd-kit/dom, @dnd-kit/state, tslib.
- Recomendado para nós: Kanban Board, Kanban Column, Swimlane Board, Drag-and-Drop List, Column Ordering. peerDependency opcional.
- Riscos: `@dnd-kit/react` está em 0.5.3 (pré-1.0): fixar a versão exata. O repositório hoje só contém a arquitetura nova; os pacotes antigos `@dnd-kit/core` e `@dnd-kit/sortable`, usados por shadcn, kibo e reui, não estão mais em `packages/`, então exemplos copiados precisam ser portados.
- Avaliado em: commit `ccaf3d5` (2026-10-31), release `@dnd-kit/geometry@0.5.3` de 2026-10-31, pacote `@dnd-kit/react` 0.5.3. Último push 2026-10-31; 17817 estrelas; 163 issues e PRs abertos.

#### ueberdosis/tiptap

**83/100 · aprovado · dependência** · Editor de texto rico · MIT

- Funcionalidades: Editor headless sobre ProseMirror com extensões (menções, tabelas, links, placeholder).
- Notas: qualidade 22/25, acessibilidade 13/20, manutenção 15/15, stack 13/15, docs 9/10, performance 6/10, comunidade 5/5.
- Compatibilidade: `@tiptap/react`: React 17 a 19. Sem CSS próprio.
- Dependências principais: @tiptap/core, @tiptap/pm (pacotes prosemirror-*), fast-equals, use-sync-external-store.
- Recomendado para nós: Rich Text Editor e menções em Comments Thread. peerDependency opcional.
- Riscos: As "Pro Extensions" exigem assinatura (README): usar só os pacotes MIT do repositório. ProseMirror pesa: nunca no caminho de quem não usa. A barra de ferramentas acessível é trabalho nosso (Base UI Toolbar).
- Avaliado em: commit `643792f` (2026-11-22), release `v3.35.0` de 2026-11-20, release v3.35.0. Último push 2026-11-22; 39114 estrelas; 944 issues e PRs abertos.

#### taiga-family/maskito

**83/100 · aprovado · dependência** · Máscara de input · Apache-2.0

- Funcionalidades: Máscara agnóstica de framework: núcleo, kit (número, data, hora), phone e adaptadores.
- Notas: qualidade 21/25, acessibilidade 14/20, manutenção 14/15, stack 14/15, docs 8/10, performance 9/10, comunidade 3/5.
- Compatibilidade: `@maskito/react`: React >=16.8. `@maskito/core` não tem dependências.
- Dependências principais: @maskito/core (peer). `@maskito/phone` usa libphonenumber-js (não verificado).
- Recomendado para nós: Masked Input (CPF, CNPJ, CEP), Phone Input, Currency Input junto do NumberField do Base UI.
- Riscos: Comunidade pequena (1,6 mil estrelas). Apache-2.0: manter o aviso de licença.
- Avaliado em: commit `2eb5c8d` (2026-11-14), release `v5.6.1` de 2026-10-28, release v5.6.1. Último push 2026-11-16; 1672 estrelas; 16 issues e PRs abertos.

#### fullcalendar/fullcalendar

**81/100 · aprovado · dependência** · Agenda · MIT (padrão; Premium é pago)

- Funcionalidades: Agenda com visões de mês, semana, dia e lista, arrastar e redimensionar, recorrência (rrule), iCalendar e temas em CSS.
- Notas: qualidade 21/25, acessibilidade 14/20, manutenção 14/15, stack 12/15, docs 8/10, performance 7/10, comunidade 5/5.
- Compatibilidade: `@fullcalendar/react`: React 17 a 19, mais o peer `temporal-polyfill`. Tema por arquivos CSS separados (skeleton, theme, palette), mapeável para tokens.
- Dependências principais: @fullcalendar/core, @full-ui/headless-calendar, temporal-polyfill (peer).
- Recomendado para nós: Monthly, Weekly e Daily Calendar, Agenda View, Booking Calendar, Event Card. peerDependency opcional.
- Riscos: Timeline View e Vertical Resource View são Premium pagos (fullcalendar.io/pricing): Resource Availability e Schedule Grid não saem daqui. A v7 é uma reescrita recente. Alguns package.json não têm o campo `license`; vale o LICENSE.md da raiz.
- Avaliado em: commit `4c1aa07` (2026-11-12), release `v7.1.5` de 2026-11-12, release v7.1.5. Último push 2026-11-12; 20789 estrelas; 1085 issues e PRs abertos.

#### cosscom/ui

**80/100 · aprovado · adaptar código com atribuição** · Registro copia-e-cola (Base UI) · MIT

- Funcionalidades: coss ui (antigo Origin UI), design system do Cal.com: componentes sobre Base UI com muitas variações de input, select, combobox, tabela, datas e toast.
- Notas: qualidade 21/25, acessibilidade 17/20, manutenção 13/15, stack 11/15, docs 7/10, performance 7/10, comunidade 4/5.
- Compatibilidade: `@coss/ui` declara React ^19.2.6, Next ^16 e Tailwind >=4.1.17. Como é código copiado, o primitivo já é o nosso; falta trocar Tailwind por CSS.
- Dependências principais: @base-ui/react, @daypicker/react, class-variance-authority, tailwind-merge, lucide-react, motion.
- Recomendado para nós: Number Input, Combobox, Multi Select, Autocomplete, Date Picker, Toast, Table, Tag Input, Password Input.
- Riscos: Sem releases versionadas: fixar por SHA. Tailwind. A pasta `apps/origin` é legado anterior à aquisição. O titular do copyright é coss.com e Origin UI.
- Avaliado em: commit `b2336c4` (2026-11-17), sem release no GitHub, pacote `@coss/ui` 0.0.0 (sem versão). Último push 2026-11-19; 11053 estrelas; 14 issues e PRs abertos.

#### emilkowalski/sonner

**80/100 · referência · só referência visual** · Toast · MIT

- Funcionalidades: Toast empilhado com swipe, `toast.promise` e ações.
- Notas: qualidade 20/25, acessibilidade 15/20, manutenção 10/15, stack 12/15, docs 8/10, performance 10/10, comunidade 5/5.
- Compatibilidade: peerDependencies: React 18 e 19. Sem dependências, CSS próprio embutido.
- Dependências principais: nenhuma.
- Recomendado para nós: Nenhum como dependência: o Base UI Toast já está instalado. Usar a API (`toast()`, `toast.promise`) e o visual como alvo do item "Sonner-style Notifications".
- Riscos: Sem push desde 2026-08-10. Adotar duplicaria o Toast do Base UI.
- Avaliado em: commit `8e4662b` (2026-08-10), release `v2.0.8` de 2026-08-09, pacote `sonner` 2.0.8. Último push 2026-08-10; 13253 estrelas; 88 issues e PRs abertos.

#### davidjerleke/embla-carousel

**80/100 · aprovado · dependência** · Carrossel · MIT

- Funcionalidades: Carrossel headless com arrasto, loop, autoplay e plugins.
- Notas: qualidade 21/25, acessibilidade 13/20, manutenção 11/15, stack 14/15, docs 8/10, performance 9/10, comunidade 4/5.
- Compatibilidade: `embla-carousel-react`: React 16.8 a 19. Sem CSS.
- Dependências principais: embla-carousel, embla-carousel-reactive-utils.
- Recomendado para nós: Content Carousel, Product Gallery, Testimonials, só quando `scroll-snap` em CSS não bastar. peerDependency opcional.
- Riscos: Última release estável v8.6.0 em 2025-04-04; a main está em 9.0.0-rc04: usar a 8.6.0. `aria-roledescription`, botões e região viva são trabalho nosso.
- Avaliado em: commit `0423b61` (2026-10-12), release `v8.6.0` de 2025-04-04, release v8.6.0 (main em 9.0.0-rc04). Último push 2026-11-01; 8485 estrelas; 34 issues e PRs abertos.

#### recharts/recharts

**79/100 · aprovado · dependência** · Gráficos · MIT

- Funcionalidades: Linha, barra, área, pizza, radar, dispersão, funil e treemap em SVG, com componentes declarativos.
- Notas: qualidade 20/25, acessibilidade 13/20, manutenção 14/15, stack 13/15, docs 8/10, performance 6/10, comunidade 5/5.
- Compatibilidade: peerDependencies: React 16.8 a 19. Cores e fontes aceitam `var(--uui-*)`.
- Dependências principais: @reduxjs/toolkit, react-redux, immer, reselect, es-toolkit, decimal.js-light, victory-vendor, eventemitter3.
- Recomendado para nós: Line, Bar, Area, Pie, Donut, Scatter e Funnel Chart, Sparkline, Chart Container, Legend e Tooltip. Entrar como peerDependency opcional.
- Riscos: A v3 trouxe Redux Toolkit como dependência: pesa no bundle. SVG sofre com milhares de pontos. 486 issues e PRs abertos.
- Avaliado em: commit `e48b350` (2026-11-22), release `v3.11.0` de 2026-11-17, pacote `recharts` 3.11.0. Último push 2026-11-22; 27736 estrelas; 486 issues e PRs abertos.

#### radix-ui/primitives

**76/100 · referência · só referência visual** · Primitivos headless · MIT

- Funcionalidades: Primitivos acessíveis que servem de base ao shadcn.
- Notas: qualidade 22/25, acessibilidade 18/20, manutenção 10/15, stack 5/15, docs 8/10, performance 8/10, comunidade 5/5.
- Compatibilidade: peerDependencies: React 16.8 a 19. Tecnicamente compatível, mas a regra do projeto proíbe misturar com Base UI.
- Dependências principais: Pacote agregador `radix-ui` com cerca de 50 pacotes `@radix-ui/react-*`.
- Recomendado para nós: Nenhum como código. Serve de referência de API quando o Base UI não tiver equivalente.
- Riscos: Manutenção mais lenta que o Base UI (último push 2026-10-14). Sem release marcada no GitHub.
- Avaliado em: commit `eb3a2b7` (2026-10-14), sem release no GitHub, pacote `radix-ui` 1.8.1. Último push 2026-10-14; 19544 estrelas; 302 issues e PRs abertos.

#### heroui-inc/heroui

**75/100 · referência · só referência visual** · Kit completo estilizado · Apache-2.0

- Funcionalidades: Antigo NextUI. A v3 é React Aria com Tailwind v4 e API de componentes compostos.
- Notas: qualidade 20/25, acessibilidade 18/20, manutenção 14/15, stack 4/15, docs 8/10, performance 6/10, comunidade 5/5.
- Compatibilidade: `@heroui/react` 3.2.8: React >=19, tailwindcss >=4 e react-aria-components como peers. Fora para os sistemas em React 18 e sem Tailwind.
- Dependências principais: @heroui/styles, tailwind-variants, input-otp, @radix-ui/react-avatar.
- Recomendado para nós: Nenhum.
- Riscos: React 19 e Tailwind 4 obrigatórios. HeroUI Pro é pago (não verificado).
- Avaliado em: commit `4d13b2b` (2026-11-22), release `v3.2.8` de 2026-11-22, release v3.2.8. Último push 2026-11-22; 31288 estrelas; 9 issues e PRs abertos.

#### chakra-ui/chakra-ui

**74/100 · referência · só referência visual** · Kit completo estilizado · MIT

- Funcionalidades: Kit com props de estilo sobre Ark UI.
- Notas: qualidade 21/25, acessibilidade 17/20, manutenção 14/15, stack 4/15, docs 8/10, performance 5/10, comunidade 5/5.
- Compatibilidade: peerDependencies: React >=18 e @emotion/react >=11 (CSS-in-JS em tempo de execução).
- Dependências principais: @ark-ui/react, pacotes @emotion/*, @pandacss/is-valid-prop.
- Recomendado para nós: Nenhum.
- Riscos: Emotion conflita com a decisão de CSS puro e pesa em Next com componentes de servidor.
- Avaliado em: commit `4fca088` (2026-11-19), release `@chakra-ui/panda-preset@3.38.0` de 2026-11-03, pacote `@chakra-ui/react` 3.38.0. Último push 2026-11-23; 40749 estrelas; 13 issues e PRs abertos.

#### Comcast/react-data-grid

**74/100 · experimental · dependência** · Data grid · MIT

- Funcionalidades: Grade tipo planilha: edição em célula, virtualização, colunas fixas, agrupamento, navegação por teclado.
- Notas: qualidade 20/25, acessibilidade 16/20, manutenção 12/15, stack 7/15, docs 6/10, performance 9/10, comunidade 4/5.
- Compatibilidade: peerDependencies: React ^19.2. Não roda nos sistemas em React 18. CSS próprio com variáveis.
- Dependências principais: nenhuma.
- Recomendado para nós: Advanced Data Grid e Editable Cells, apenas como componente `experimental` atrás de peerDependency opcional, para sistemas em React 19.
- Riscos: Nunca saiu de beta (v7.0.0-beta.64). React 18 fora. O GitHub mostra licença não reconhecida por causa do cabeçalho com dois titulares; o texto é MIT.
- Avaliado em: commit `5c6c611` (2026-11-23), release `v7.0.0-beta.64` de 2026-11-05, release v7.0.0-beta.64. Último push 2026-11-23; 7689 estrelas; 79 issues e PRs abertos.

#### mui/material-ui

**72/100 · referência · só referência visual** · Kit completo estilizado · MIT

- Funcionalidades: Material Design completo.
- Notas: qualidade 21/25, acessibilidade 16/20, manutenção 14/15, stack 3/15, docs 9/10, performance 4/10, comunidade 5/5.
- Compatibilidade: peerDependencies: React 17 a 19, @emotion/react e @emotion/styled.
- Dependências principais: @mui/system, @mui/utils, @popperjs/core, react-transition-group, clsx.
- Recomendado para nós: Nenhum.
- Riscos: Visual Google difícil de vestir com a marca; Emotion. A master já está em 10.0.0-alpha.0. MUI X (data grid, datas avançadas) tem partes pagas (não verificado nesta rodada).
- Avaliado em: commit `9879540` (2026-11-23), release `v9.5.0` de 2026-10-09, pacote `@mui/material` 10.0.0-alpha.0 na master. Último push 2026-11-23; 99388 estrelas; 1517 issues e PRs abertos.

#### keenthemes/reui

**69/100 · aprovado · adaptar código com atribuição** · Registro copia-e-cola · MIT

- Funcionalidades: Componentes de admin sobre shadcn. O package.json lista pacotes `@reui/components-base-*` (Base UI) e também dependências Radix: autocomplete, cascader, calendar, carousel, chart, color picker, combobox e outros.
- Notas: qualidade 17/25, acessibilidade 14/20, manutenção 11/15, stack 9/15, docs 8/10, performance 6/10, comunidade 4/5.
- Compatibilidade: Tailwind. Há variante em Base UI (pacotes `components-base-*`).
- Dependências principais: @base-ui/react, pacotes @radix-ui/*, @dnd-kit/core, @dnd-kit/sortable, @headless-tree/react, @hookform/resolvers.
- Recomendado para nós: Filter Toolbar, Stepper, Hierarchy Tree, Table Toolbar, Column Visibility.
- Riscos: O README anuncia 648 "Pro Blocks" pagos: só vale o que está no repositório MIT. Sem push desde 2026-10-16.
- Avaliado em: commit `067aa0d` (2026-10-16), sem release no GitHub, pacote `reui` 2.8.1. Último push 2026-10-16; 4258 estrelas; 31 issues e PRs abertos.

#### tailwindlabs/headlessui

**68/100 · referência · só referência visual** · Primitivos headless · MIT

- Funcionalidades: Menu, Dialog, Combobox, Listbox, Popover, Tabs, Switch, Disclosure e poucos mais.
- Notas: qualidade 19/25, acessibilidade 17/20, manutenção 8/15, stack 6/15, docs 7/10, performance 7/10, comunidade 4/5.
- Compatibilidade: peerDependencies: React 18 e 19.
- Dependências principais: @floating-ui/react, @react-aria/focus, @react-aria/interactions, @tanstack/react-virtual, use-sync-external-store.
- Recomendado para nós: Nenhum.
- Riscos: Conjunto pequeno. Sem push desde 2026-04-13. Traz partes do React Aria por dentro.
- Avaliado em: commit `eea57cf` (2026-04-13), release `@headlessui/react@v2.2.10` de 2026-04-07, pacote `@headlessui/react` 2.2.10. Último push 2026-04-13; 28845 estrelas; 125 issues e PRs abertos.

#### untitleduico/react

**68/100 · referência · só referência visual** · Kit copia-e-cola (React Aria) · MIT (só o repo aberto)

- Funcionalidades: Componentes do Untitled UI em React Aria e Tailwind.
- Notas: qualidade 18/25, acessibilidade 17/20, manutenção 12/15, stack 5/15, docs 7/10, performance 6/10, comunidade 3/5.
- Compatibilidade: README: React 19.3, Tailwind v4.3, TypeScript 6. Outra família de primitivos.
- Dependências principais: react-aria-components, react-aria, @untitledui/icons, @untitledui/file-icons, tailwindcss, motion, recharts, sonner.
- Recomendado para nós: Nenhum. Referência visual de formulários e tabelas.
- Riscos: Os componentes importam `@untitledui/icons`, cuja licença (repo `untitleduico/icons`) proíbe distribuir os ícones e usá-los em UI kit ou biblioteca. A linha PRO tem contrato próprio que proíbe criar biblioteca ou kit derivado.
- Avaliado em: commit `bff7606` (2026-11-18), sem release no GitHub, pacote `@untitledui/react` 0.0.0 (sem versão). Último push 2026-11-18; 2018 estrelas; 5 issues e PRs abertos.

#### plouc/nivo

**67/100 · referência · só referência visual** · Gráficos · MIT

- Funcionalidades: Muitos tipos de gráfico prontos em SVG, canvas e HTML, incluindo heatmap, calendar, sankey e funnel.
- Notas: qualidade 19/25, acessibilidade 12/20, manutenção 7/15, stack 11/15, docs 8/10, performance 5/10, comunidade 5/5.
- Compatibilidade: peerDependencies: React 16.14 a 19.
- Dependências principais: d3-_, @react-spring/web, lodash e vários pacotes @nivo/_.
- Recomendado para nós: Nenhum por enquanto. Reavaliar se Heatmap ou Sankey virarem necessidade real.
- Riscos: Última release 0.99.0 em 2025-05-23 e último push 2026-07-21: manutenção lenta. Ainda 0.x.
- Avaliado em: commit `0dae2c3` (2026-07-21), release `v0.99.0` de 2025-05-23, release v0.99.0. Último push 2026-07-21; 14142 estrelas; 75 issues e PRs abertos.

#### tailark/blocks

**60/100 · aprovado · adaptar código com atribuição** · Blocos de marketing · MIT

- Funcionalidades: Blocos de página: hero, features, preços, depoimentos, FAQ, logo cloud, rodapé, CTA. O registro serve Base UI por padrão e Radix como alternativa.
- Notas: qualidade 15/25, acessibilidade 11/20, manutenção 9/15, stack 10/15, docs 6/10, performance 6/10, comunidade 3/5.
- Compatibilidade: Tailwind. A base padrão já é Base UI.
- Dependências principais: @base-ui/react, pacotes @radix-ui/*, motion, recharts, swiper, three, lucide-react.
- Recomendado para nós: Família landing: Hero Section, Feature Grid, Pricing Section, Testimonials, FAQ Section, Multi-Column Footer.
- Riscos: Sem releases; último push 2026-07-29. Existe uma linha Pro paga (não verificado; há o repo `tailark/pro-images`).
- Avaliado em: commit `8139698` (2026-07-29), sem release no GitHub, pacote `tailark-registry` 0.1.0. Último push 2026-07-29; 2344 estrelas; 14 issues e PRs abertos.

#### magicuidesign/magicui

**59/100 · aprovado · adaptar código com atribuição** · Landing e efeitos · MIT

- Funcionalidades: Efeitos de landing: marquee, bento grid, texto animado, number ticker, partículas, bordas animadas.
- Notas: qualidade 15/25, acessibilidade 8/20, manutenção 12/15, stack 7/15, docs 7/10, performance 5/10, comunidade 5/5.
- Compatibilidade: Tailwind v4 e `motion`; o site usa Radix. Muitos efeitos são só CSS e podem ser reescritos com tokens.
- Dependências principais: motion, class-variance-authority, tailwind-merge, cobe, canvas-confetti, rough-notation.
- Recomendado para nós: Família landing: Logo Cloud (marquee), Statistics Section (number ticker), Feature Grid (bento), Announcement Banner.
- Riscos: Acessibilidade e `prefers-reduced-motion` nem sempre tratados (juízo por amostra). Sem releases. Magic UI Pro é pago (não verificado).
- Avaliado em: commit `b0b2e49` (2026-11-17), sem release no GitHub, sem versão publicada. Último push 2026-11-17; 23457 estrelas; 12 issues e PRs abertos.

#### DavidHDev/react-bits

**59/100 · rejeitado · só referência visual** · Landing e efeitos · MIT + Commons Clause

- Funcionalidades: Fundos, textos e efeitos animados; cada componente em quatro sabores (JS ou TS, CSS ou Tailwind).
- Notas: qualidade 15/25, acessibilidade 6/20, manutenção 13/15, stack 8/15, docs 8/10, performance 4/10, comunidade 5/5.
- Compatibilidade: Tem variante em CSS puro, o que seria ideal para nós, mas a licença impede.
- Dependências principais: three, @react-three/fiber, gsap, ogl, matter-js, motion, lenis.
- Recomendado para nós: Nenhum. Só inspiração visual.
- Riscos: O LICENSE.md permite uso dentro de um produto, mas proíbe vender, sublicenciar ou redistribuir os próprios componentes, sozinhos, em pacote ou em versão portada. Uma biblioteca de componentes distribuída a 15 sistemas é redistribuição em pacote e versão portada. React Bits Pro é pago. Dependências 3D pesadas.
- Avaliado em: commit `701a8ac` (2026-11-19), sem release no GitHub, sem versão publicada. Último push 2026-11-19; 52503 estrelas; 1 issues e PRs abertos.

#### shadcnblocks/kibo

**59/100 · aprovado · adaptar código com atribuição** · Registro copia-e-cola · MIT

- Funcionalidades: Cerca de 40 pacotes sobre shadcn: kanban, gantt, calendar, mini-calendar, dropzone, editor, color-picker, image-crop, image-zoom, tree, rating, stories, video-player, qr-code, tags, combobox, table.
- Notas: qualidade 16/25, acessibilidade 12/20, manutenção 7/15, stack 7/15, docs 7/10, performance 6/10, comunidade 4/5.
- Compatibilidade: Tailwind e shadcn (Radix). O kanban usa @dnd-kit/core e @dnd-kit/sortable, a API antiga do dnd-kit.
- Dependências principais: @dnd-kit/core, @dnd-kit/sortable, tunnel-rat (kanban); varia por pacote.
- Recomendado para nós: Kanban Board, Gantt, Color Picker, Image Crop, Rating, Tree, Video Player Wrapper, como ponto de partida de estrutura.
- Riscos: Ritmo caiu: última release v1.1.5 em 2025-10-29, último push 2026-05-04. Agora pertence à organização shadcnblocks, que em outro repo (`shadcn-ui-blocks`) usa MIT + Commons Clause: reconferir o LICENSE a cada reavaliação.
- Avaliado em: commit `3d63cdb` (2026-05-04), release `v1.1.5` de 2025-10-29, release v1.1.5. Último push 2026-05-04; 3985 estrelas; 34 issues e PRs abertos.

#### primefaces/primereact

**59/100 · referência · só referência visual** · Kit completo estilizado · MIT (só versões já publicadas)

- Funcionalidades: Kit enorme com DataTable forte, TreeTable, calendário e editor.
- Notas: qualidade 17/25, acessibilidade 15/20, manutenção 3/15, stack 7/15, docs 8/10, performance 5/10, comunidade 4/5.
- Compatibilidade: React 18 e 19 não conferidos no package.json (a raiz não declara peerDependencies).
- Dependências principais: chart.js, quill, primeicons, primeflex, react-transition-group, xlsx, jspdf.
- Recomendado para nós: Nenhum.
- Riscos: O README avisa que o repositório recebe só correções de segurança. Segundo primeui.dev/nextchapter (lido em 2026-11-23), PrimeReact 11 em diante sai sob a licença PrimeUI e deixa de ser open source. Beco sem saída para dependência nova.
- Avaliado em: commit `5cd9b14` (2026-09-24), release `10.9.9` de 2026-08-27, release 10.9.9. Último push 2026-11-02; 8314 estrelas; 323 issues e PRs abertos.

#### bigcalendar/react-big-calendar

**57/100 · referência · só referência visual** · Agenda · MIT

- Funcionalidades: Agenda estilo Google Calendar: mês, semana, dia e lista; arrastar e redimensionar por addon.
- Notas: qualidade 15/25, acessibilidade 11/20, manutenção 8/15, stack 10/15, docs 6/10, performance 3/10, comunidade 4/5.
- Compatibilidade: peerDependencies: React 16.14 a 19. CSS próprio.
- Dependências principais: moment, moment-timezone, luxon, dayjs, globalize, lodash, lodash-es, date-arithmetic, react-overlays, dom-helpers, prop-types.
- Recomendado para nós: Nenhum. Serve de referência de comportamento.
- Riscos: Quatro bibliotecas de data mais duas cópias de lodash em `dependencies`. Sem push desde 2026-06-01.
- Avaliado em: commit `183783a` (2026-06-01), release `v1.20.0` de 2026-06-01, release v1.20.0. Último push 2026-06-01; 8766 estrelas; 130 issues e PRs abertos.

#### shadcnstudio/shadcn-studio

**55/100 · rejeitado · só referência visual** · Registro copia-e-cola · MIT + Commons Clause

- Funcionalidades: Variações de componentes, blocos e templates shadcn com gerador de tema.
- Notas: qualidade 14/25, acessibilidade 11/20, manutenção 9/15, stack 6/15, docs 7/10, performance 5/10, comunidade 3/5.
- Compatibilidade: Tailwind v4 e Radix.
- Dependências principais: pacotes @radix-ui/_, @dnd-kit/_, cmdk, vaul, recharts, react-day-picker, xlsx, shepherd.js.
- Recomendado para nós: Nenhum. Só inspiração visual.
- Riscos: O LICENSE.md acrescenta ao MIT uma seção de Commons Clause: proíbe vender, sublicenciar ou redistribuir os componentes sem modificação (redação ambígua) e proíbe usar o software para criar produto concorrente. O README e o package.json dizem só MIT: a contradição já basta para rejeitar. Tem parte premium paga.
- Avaliado em: commit `72a2033` (2026-08-20), release `v1.9.0` de 2026-08-20, release v1.9.0. Último push 2026-08-20; 1999 estrelas; 7 issues e PRs abertos.

#### vercel/ai-elements

**53/100 · referência · só referência visual** · Chat e IA · Apache-2.0

- Funcionalidades: Mensagem, conversa, prompt, raciocínio, fontes e bloco de código para interfaces de IA.
- Notas: qualidade 16/25, acessibilidade 12/20, manutenção 5/15, stack 5/15, docs 7/10, performance 4/10, comunidade 4/5.
- Compatibilidade: Tailwind, shadcn (Radix) e AI SDK da Vercel; pensado para Next.
- Dependências principais: ai, streamdown, shiki, katex, motion, @xyflow/react, media-chrome, lucide-react.
- Recomendado para nós: Nenhum agora. Se chat entrar no catálogo, partir da versão que for publicada dentro do shadcn/ui.
- Riscos: O README avisa: o projeto será descontinuado no fim de novembro de 2026 e migra para o shadcn/ui. O GitHub não reconhece a licença; o arquivo LICENSE é o aviso curto da Apache-2.0.
- Avaliado em: commit `ca8be60` (2026-10-14), release `ai-elements@1.9.1` de 2026-10-14, release ai-elements@1.9.1. Último push 2026-10-14; 2534 estrelas; 126 issues e PRs abertos.

#### 21st-dev/magic-mcp

**46/100 · referência · só referência visual** · Ferramenta (MCP de busca) · ISC

- Funcionalidades: O README diz que o pacote virou um proxy fino para o 21st MCP: busca no catálogo do 21st.dev e geração de UI por IA.
- Notas: qualidade 10/25, acessibilidade 5/20, manutenção 9/15, stack 5/15, docs 6/10, performance 7/10, comunidade 4/5.
- Compatibilidade: Não é código de componente. O que ele devolve é Tailwind + shadcn.
- Dependências principais: nenhuma em `dependencies`.
- Recomendado para nós: Nenhum. Pode servir para descobrir ideias, nunca como fonte de código.
- Riscos: A licença ISC cobre só o proxy. Os componentes do 21st.dev pertencem aos autores e os Termos do site não concedem licença clara: código obtido por ele é de licença desconhecida. Exige chave de API e envia o pedido a um serviço externo. O README menciona recuperação de código paga.
- Avaliado em: commit `6b5299e` (2026-09-09), release `v0.2.3` de 2026-09-09, pacote `@21st-dev/magic` 0.2.3. Último push 2026-09-09; 6639 estrelas; 8 issues e PRs abertos.

## Demais candidatos pesquisados

119 repositórios consultados individualmente que não entraram nos 40. Licença é o campo do GitHub, salvo quando marcada "(lido)". `NOASSERTION` e `NONE` significam que o GitHub não reconheceu a licença.

| Repositório                              | Categoria                   | Licença                                                               | Último push            | Por que não entrou                                                                                     |
| ---------------------------------------- | --------------------------- | --------------------------------------------------------------------- | ---------------------- | ------------------------------------------------------------------------------------------------------ |
| 1771-Technologies/lytenyte               | data grid                   | Apache-2.0 (core) + PRO proprietário (lido)                           | 2026-08-15             | licença dupla e projeto jovem                                                                          |
| ag-grid/ag-grid                          | data grid                   | MIT (community) + comercial (enterprise) (lido)                       | 2026-11-23             | pesado; pivot, agrupamento e exportação Excel são Enterprise pagos                                     |
| airbnb/visx                              | gráficos                    | MIT                                                                   | 2026-06-22             | baixo nível; sem push desde 2026-06                                                                    |
| akiran/react-slick                       | carrossel                   | MIT                                                                   | 2025-08-07             | sem push desde 2025-08                                                                                 |
| ant-design/ant-design                    | kit estilizado              | MIT                                                                   | 2026-11-23             | CSS-in-JS e visual próprios; só onde já existe                                                         |
| ant-design/pro-components                | kit admin                   | MIT                                                                   | 2026-11-20             | amarrado ao antd                                                                                       |
| apache/echarts                           | gráficos                    | Apache-2.0                                                            | 2026-10-13             | canvas e pesado; reserva para volume alto de dados                                                     |
| apexcharts/apexcharts.js                 | gráficos                    | dupla: Community com teto de receita de US$ 2 mi, ou comercial (lido) | 2026-11-18             | rejeitado por licença                                                                                  |
| argyleink/open-props                     | tokens CSS                  | MIT                                                                   | 2026-10-11             | já temos `--uui-*`; serve de referência de escalas                                                     |
| ariakit/ariakit                          | primitivos                  | MIT no pacote `@ariakit/react`; raiz sem LICENSE                      | 2026-11-23             | outra família de primitivos                                                                            |
| assistant-ui/assistant-ui                | chat e IA                   | MIT                                                                   | 2026-11-23             | Tailwind e shadcn; chat não está no catálogo planejado                                                 |
| atlassian/pragmatic-drag-and-drop        | arrastar                    | Apache-2.0 (lido)                                                     | 2026-11-21             | segunda opção: leve e estável, mas teclado e leitor de tela ficam por nossa conta                      |
| birobirobiro/awesome-shadcn-ui           | índice                      | MIT                                                                   | 2026-11-23             | lista de links, não código                                                                             |
| bklit/bklit-ui                           | gráficos shadcn             | MIT                                                                   | 2026-11-15             | Tailwind; projeto jovem                                                                                |
| borabaloglu/9ui                          | registro Base UI + Tailwind | MIT (lido)                                                            | 2026-11-22             | mesmo primitivo que o nosso, mas projeto pequeno (661 estrelas); coss/ui cobre o mesmo com mais fôlego |
| bumbeishvili/org-chart                   | organograma                 | MIT                                                                   | 2026-07-08             | d3 imperativo, sem React; xyflow cobre                                                                 |
| bvaughn/react-resizable-panels           | painéis                     | MIT                                                                   | 2026-11-21             | bom candidato para Resizable Panels e Split View; reavaliar quando o componente entrar                 |
| bvaughn/react-virtualized                | virtualização               | MIT                                                                   | 2026-11-14             | legado                                                                                                 |
| bvaughn/react-window                     | virtualização               | MIT                                                                   | 2026-11-21             | bom, mas o TanStack Virtual é headless e da mesma família da tabela                                    |
| carbon-design-system/carbon              | kit estilizado              | Apache-2.0                                                            | 2026-11-22             | Sass e visual IBM                                                                                      |
| casesandberg/react-color                 | color picker                | MIT                                                                   | 2024-01-12             | sem push desde 2024-01                                                                                 |
| catamphetamine/react-phone-number-input  | telefone                    | MIT                                                                   | 2026-05-29             | CSS próprio; maskito cobre                                                                             |
| chakra-ui/ark                            | primitivos                  | MIT                                                                   | 2026-11-23             | outra família de primitivos (máquinas de estado)                                                       |
| chakra-ui/park-ui                        | kit sobre Ark               | MIT                                                                   | 2026-04-10             | Panda CSS; sem push desde 2026-04                                                                      |
| chartjs/Chart.js                         | gráficos                    | MIT                                                                   | 2026-11-22             | canvas: tema por CSS e acessibilidade difíceis                                                         |
| coreui/coreui-free-react-admin-template  | template admin              | MIT                                                                   | 2026-10-20             | Bootstrap; tem versão Pro paga                                                                         |
| dabeng/react-orgchart                    | organograma                 | MIT                                                                   | 2026-11-04             | 150 estrelas; pouca adoção                                                                             |
| date-fns/date-fns                        | datas (utilitário)          | MIT em `pkgs/core/LICENSE.md` (lido); raiz sem LICENSE                | 2026-10-26             | entra como dependência transitiva do react-day-picker                                                  |
| dip/cmdk                                 | comando                     | MIT (lido)                                                            | 2025-10-29             | depende de Radix (`@radix-ui/react-dialog`) e está sem push desde 2025-10                              |
| downshift-js/downshift                   | combobox headless           | MIT                                                                   | 2026-11-09             | Base UI Combobox cobre                                                                                 |
| embedpdf/embed-pdf-viewer                | PDF                         | Apache-2.0 em parte + Fair Core License no servidor (lido)            | 2026-11-22             | licença mista; ler LICENSING.md antes de qualquer uso                                                  |
| emilkowalski/vaul                        | drawer                      | MIT                                                                   | 2025-10-03             | sem push desde 2025-10; Base UI Drawer cobre                                                           |
| fabian-hiller/valibot                    | validação                   | MIT                                                                   | 2026-11-21             | repo agora é `open-circle/valibot`; alternativa menor ao zod, com menos adoção                         |
| facebook/lexical                         | editor                      | MIT                                                                   | 2026-11-23             | repo agora é `meta/lexical`; segunda opção de editor, exige mais UI escrita por nós                    |
| fkhadra/react-toastify                   | toast                       | MIT                                                                   | 2026-10-28             | CSS próprio; Base UI Toast cobre                                                                       |
| floating-ui/floating-ui                  | posicionamento              | MIT (lido)                                                            | 2026-11-12             | já vem dentro do Base UI                                                                               |
| FormidableLabs/victory                   | gráficos                    | MIT (lido)                                                            | 2026-11-20             | menos adoção que recharts para o mesmo papel                                                           |
| frappe/gantt                             | gantt                       | MIT                                                                   | 2026-06-18             | sem React; sem push desde 2026-06                                                                      |
| glideapps/glide-data-grid                | data grid em canvas         | MIT (lido)                                                            | 2026-11-21             | canvas dificulta acessibilidade; última release em 2024-02                                             |
| guilhermerodz/input-otp                  | OTP                         | MIT                                                                   | 2026-09-10             | Base UI OTPField cobre                                                                                 |
| Hacker0x01/react-datepicker              | datas                       | MIT                                                                   | 2026-04-02             | CSS próprio acoplado; sem push desde 2026-04                                                           |
| handsontable/handsontable                | data grid                   | proprietária: grátis só para uso não comercial (lido)                 | 2026-11-23             | rejeitado por licença                                                                                  |
| hello-pangea/dnd                         | arrastar                    | Apache-2.0 (lido)                                                     | 2026-11-22             | só listas; dnd-kit cobre mais casos                                                                    |
| htmlstreamofficial/preline               | blocos HTML Tailwind        | dupla: MIT + Preline UI Fair Use (lido)                               | 2026-11-11             | licença dupla com termos próprios; Tailwind                                                            |
| iamkun/dayjs                             | datas (utilitário)          | MIT                                                                   | 2026-11-06             | date-fns já vem com o react-day-picker                                                                 |
| ibelick/motion-primitives                | animação                    | MIT (lido)                                                            | 2026-09-28             | Tailwind e motion; sem push desde 2026-09; magicui cobre                                               |
| ibelick/ui                               | efeitos (ui.ibelick.com)    | sem licença                                                           | 2024-07-31             | repo real é `ibelick/ui-snippets`; rejeitado: sem LICENSE e parado desde 2024-07                       |
| igordanchenko/yet-another-react-lightbox | lightbox                    | MIT                                                                   | 2026-11-18             | bom candidato para Lightbox; reavaliar quando o componente entrar                                      |
| imskyleen/animate-ui                     | animação                    | MIT + Commons Clause (lido)                                           | 2026-11-15             | rejeitado por licença                                                                                  |
| inokawa/virtua                           | virtualização               | MIT (lido)                                                            | 2026-11-20             | API simples, mas ainda 0.x; TanStack Virtual escolhido                                                 |
| irsyadadl/intentui                       | kit React Aria + Tailwind   | MIT (lido)                                                            | 2026-11-22             | site intentui.com; outra família de primitivos e Tailwind: só referência visual                        |
| jaredpalmer/formik                       | formulário                  | Apache-2.0                                                            | 2025-11-10             | sem push desde 2025-11                                                                                 |
| JedWatson/react-select                   | select                      | MIT                                                                   | 2026-07-16             | estilo embutido; Base UI Select e Combobox cobrem                                                      |
| jolbol1/jolly-ui                         | kit React Aria              | MIT                                                                   | 2026-11-01             | outra família de primitivos                                                                            |
| jquense/yup                              | validação                   | MIT                                                                   | 2026-11-22             | inferência de tipos mais fraca que a do zod                                                            |
| karthikmudunuri/eldoraui                 | efeitos de landing          | MIT                                                                   | 2026-09-26             | Tailwind; sobrepõe magicui                                                                             |
| KevinVandy/mantine-react-table           | tabela                      | MIT                                                                   | 2026-06-05             | amarrado ao Mantine; sem push desde 2026-06                                                            |
| KevinVandy/material-react-table          | tabela                      | MIT                                                                   | 2026-06-05             | amarrado ao MUI; sem push desde 2026-06                                                                |
| kokonut-labs/kokonutui                   | efeitos de landing          | MIT                                                                   | 2026-11-21             | Tailwind; sobrepõe magicui                                                                             |
| leeoniya/uPlot                           | gráficos                    | MIT                                                                   | 2026-11-22             | canvas sem React; reserva para séries temporais enormes                                                |
| maplibre/maplibre-gl-js                  | mapa                        | estilo BSD (início do arquivo lido)                                   | 2026-11-22             | mapa não está no catálogo planejado                                                                    |
| marmelab/react-admin                     | framework admin             | MIT                                                                   | 2026-11-20             | framework inteiro sobre MUI; edição Enterprise paga                                                    |
| mdx-editor/editor                        | editor markdown             | MIT                                                                   | 2026-11-02             | só markdown/MDX                                                                                        |
| mehdibha/dotUI                           | design system               | MIT                                                                   | 2026-11-04             | Tailwind; primitivo não verificado                                                                     |
| microsoft/fluentui                       | kit estilizado              | MIT (lido)                                                            | 2026-11-21             | CSS-in-JS e visual Microsoft                                                                           |
| Milkdown/milkdown                        | editor markdown             | MIT                                                                   | 2026-11-22             | voltado a markdown; Tiptap cobre                                                                       |
| nick-keller/react-datasheet-grid         | data grid                   | MIT                                                                   | 2026-11-02             | nicho de planilha; menos adoção                                                                        |
| nolimits4web/swiper                      | carrossel                   | MIT                                                                   | 2026-10-30             | pesado e com CSS próprio; embla é headless                                                             |
| nolly-studio/cult-ui                     | efeitos e blocos            | MIT                                                                   | 2026-10-29             | Tailwind e shadcn; sobrepõe magicui                                                                    |
| omgovich/react-colorful                  | color picker                | MIT                                                                   | 2026-11-20             | bom candidato para Color Picker; reavaliar quando o componente entrar                                  |
| palantir/blueprint                       | kit estilizado              | Apache-2.0                                                            | 2026-11-20             | Sass e visual próprio                                                                                  |
| PaulLeCam/react-leaflet                  | mapa                        | Hippocratic License 2.1 (lido)                                        | 2026-11-15             | rejeitado: licença não padrão com condições de uso                                                     |
| petyosi/react-virtuoso                   | virtualização               | MIT no pacote `react-virtuoso`; raiz sem LICENSE                      | 2026-11-22             | repo junta pacotes vizinhos de licença não verificada                                                  |
| phosphor-icons/react                     | ícones                      | MIT                                                                   | 2026-01-06             | sem push desde 2026-01                                                                                 |
| pqina/filepond                           | upload                      | MIT                                                                   | 2026-11-19             | UI e CSS próprios                                                                                      |
| radix-ui/icons                           | ícones                      | MIT                                                                   | 2026-04-02             | conjunto pequeno; sem push desde 2026-04                                                               |
| radix-ui/themes                          | kit sobre Radix             | MIT                                                                   | 2026-04-11             | Radix; sem push desde 2026-04                                                                          |
| rcbyr/keen-slider                        | carrossel                   | MIT                                                                   | 2026-01-22             | sem push desde 2026-01                                                                                 |
| react-dnd/react-dnd                      | arrastar                    | MIT                                                                   | 2025-07-06             | sem push desde 2025-07                                                                                 |
| react-grid-layout/react-grid-layout      | grade arrastável            | MIT                                                                   | 2026-11-19             | candidato para Dashboard Grid; reavaliar quando o componente entrar                                    |
| react-pdf-viewer/react-pdf-viewer        | PDF                         | comercial: o LICENSE manda comprar (lido)                             | 2024-08-19 (arquivado) | rejeitado por licença; repo arquivado                                                                  |
| react-querybuilder/react-querybuilder    | construtor de filtros       | MIT                                                                   | 2026-11-20             | nicho; reavaliar para Filter Toolbar avançado                                                          |
| reactchartjs/react-chartjs-2             | gráficos                    | MIT                                                                   | 2026-11-20             | canvas (Chart.js)                                                                                      |
| refinedev/refine                         | framework CRUD              | MIT                                                                   | 2026-09-10             | framework, não componente; sem push desde 2026-09                                                      |
| rjsf-team/react-jsonschema-form          | formulário por JSON Schema  | Apache-2.0                                                            | 2026-11-23             | gera UI com tema próprio; foge do modelo `Field`                                                       |
| rsuite/rsuite                            | kit estilizado              | MIT                                                                   | 2026-11-22             | estilo e visual próprios                                                                               |
| s-yadav/react-number-format              | máscara numérica            | MIT                                                                   | 2026-03-22             | Base UI NumberField e maskito cobrem; sem push desde 2026-03                                           |
| saadeghi/daisyui                         | classes Tailwind            | MIT                                                                   | 2026-11-20             | plugin de Tailwind, sem React                                                                          |
| sadmann7/diceui                          | registro shadcn             | MIT (lido)                                                            | 2026-11-22             | boa fonte de adaptação para mention, tags-input e kanban; Tailwind; ficou fora por espaço              |
| sadmann7/tablecn                         | data table shadcn           | MIT                                                                   | 2026-11-22             | fonte de adaptação para filtros de tabela; Tailwind e exemplo acoplado a Next                          |
| satnaing/shadcn-admin                    | template admin              | MIT                                                                   | 2026-09-10             | template de aplicação; sem push desde 2026-09                                                          |
| schedule-x/schedule-x                    | agenda                      | MIT (lido)                                                            | 2026-11-21             | Preact por baixo; lista de plugins pagos não verificada (página fora do ar)                            |
| serafimcloud/21st                        | registro 21st.dev           | MIT (lido; cobre a plataforma)                                        | 2025-05-28             | sem push desde 2025-05; cada componente tem dono e licença próprios                                    |
| shadcn-labs/form-builder                 | gerador de formulário       | MIT                                                                   | 2026-10-12             | ferramenta que gera Tailwind                                                                           |
| shoelace-style/webawesome                | web components              | MIT                                                                   | 2026-11-20             | web components com camada Pro paga; fora do modelo React + Base UI                                     |
| slab/quill                               | editor                      | BSD-3-Clause                                                          | 2025-07-25             | sem push desde 2025-07                                                                                 |
| SortableJS/Sortable                      | arrastar                    | MIT                                                                   | 2026-03-24             | sem React; sem push desde 2026-03                                                                      |
| surveyjs/survey-library                  | pesquisa e formulário       | MIT                                                                   | 2026-11-21             | motor de pesquisa com UI própria; produtos vizinhos são comerciais (não verificado)                    |
| tabler/tabler                            | kit HTML Bootstrap          | MIT                                                                   | 2026-11-21             | Bootstrap                                                                                              |
| tabler/tabler-icons                      | ícones                      | MIT                                                                   | 2026-11-20             | segunda opção de ícones                                                                                |
| TanStack/form                            | formulário                  | MIT (lido)                                                            | 2026-11-22             | segunda opção; não misturar com react-hook-form                                                        |
| themesberg/flowbite-react                | kit Tailwind                | MIT                                                                   | 2026-10-30             | Tailwind obrigatório                                                                                   |
| timc1/kbar                               | comando                     | MIT                                                                   | 2026-08-10             | estilo próprio; Base UI cobre                                                                          |
| timolins/react-hot-toast                 | toast                       | MIT                                                                   | 2026-09-16             | Base UI Toast cobre                                                                                    |
| transloadit/uppy                         | upload                      | MIT                                                                   | 2026-11-22             | completo, mas pesado e com UI própria; só se precisar de upload retomável                              |
| tremorlabs/tremor                        | dashboard                   | Apache-2.0                                                            | 2025-10-10             | Tailwind; sem push desde 2025-10                                                                       |
| TypeCellOS/BlockNote                     | editor em blocos            | MPL-2.0; pacotes `xl-*` em GPL-3.0 ou comercial (lido)                | 2026-11-22             | copyleft: MPL obriga a publicar alterações; `xl-*` rejeitado                                           |
| udecode/plate                            | editor                      | MIT na raiz; pacotes podem ter LICENSE próprio (lido)                 | 2026-11-23             | Tailwind e shadcn; Tiptap é mais neutro                                                                |
| uNmAnNeR/imaskjs                         | máscara                     | MIT                                                                   | 2024-10-11             | sem push desde 2024-10                                                                                 |
| unovue/inspira-ui                        | efeitos (Vue)               | MIT (lido)                                                            | 2026-10-17             | site inspira-ui.com; Vue e Nuxt: não serve como código React                                           |
| ValentinH/react-easy-crop                | recorte de imagem           | MIT                                                                   | 2026-11-09             | candidato para Image Upload com recorte; reavaliar quando o componente entrar                          |
| visgl/react-google-maps                  | mapa                        | MIT                                                                   | 2026-11-20             | exige chave do Google; mapa fora do catálogo                                                           |
| visgl/react-map-gl                       | mapa                        | MIT (lido)                                                            | 2026-10-24             | mapa fora do catálogo planejado                                                                        |
| WickyNilliams/cally                      | calendário web component    | MIT                                                                   | 2026-11-20             | pequeno e bem feito, mas web component: fora do modelo React + `Field`                                 |
| wojtekmaj/react-calendar                 | datas                       | MIT                                                                   | 2026-11-17             | CSS próprio; react-day-picker documenta melhor a acessibilidade                                        |
| wojtekmaj/react-date-picker              | datas                       | MIT                                                                   | 2026-11-17             | mesmo motivo do react-calendar                                                                         |
| wojtekmaj/react-pdf                      | PDF                         | MIT                                                                   | 2026-11-16             | candidato para PDF Preview; reavaliar quando o componente entrar                                       |
| xiaolin/react-image-gallery              | galeria                     | MIT                                                                   | 2026-05-23             | CSS próprio; sem push desde 2026-05                                                                    |
| ybrusentsov/react-international-phone    | telefone                    | MIT                                                                   | 2026-02-22             | 450 estrelas; sem push desde 2026-02                                                                   |

Vistos só nas buscas e descartados sem consulta individual por estarem arquivados ou parados há mais de dois anos: `atlassian/react-beautiful-dnd`, `Shopify/draggable`, `TanStack/react-charts`, `nhn/tui.calendar`, `nhn/tui.grid`, `DevExpress/devextreme-reactive`, `react-dates/react-dates`, `mui/material-ui-pickers`, `MaTeMaTuK/gantt-task-react`, `handsontable/react-handsontable`. Os nomes `aceternity/ui` e `shadcnblocks/shadcnblocks` foram testados e não existem.

## Sites sem repositório aberto ou pagos

| Site                 | Repositório correspondente                                                                                                                    | Pode reutilizar                                                                                              | Não pode                                                                                                                                                                                                                |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| reui.io              | `keenthemes/reui` (MIT, finalista)                                                                                                            | Os componentes que estão no repositório, adaptando para CSS.                                                 | Os 648 "Pro Blocks" anunciados no README: são pagos.                                                                                                                                                                    |
| intentui.com         | `irsyadadl/intentui` (MIT)                                                                                                                    | Referência visual. A licença permitiria adaptar, mas é React Aria com Tailwind.                              | Usar como dependência. Blocos e templates do site de design são produto à parte (não verificado).                                                                                                                       |
| coss.com/ui          | `cosscom/ui` (MIT, finalista)                                                                                                                 | Qualquer componente do repositório, adaptando para CSS. É a fonte mais próxima da nossa por já usar Base UI. | Nada identificado. Sem releases: fixar por SHA.                                                                                                                                                                         |
| heroui.com           | `heroui-inc/heroui` (Apache-2.0, finalista)                                                                                                   | Referência visual e de API.                                                                                  | Dependência: exige React 19 e Tailwind 4. HeroUI Pro é pago (não verificado).                                                                                                                                           |
| untitledui.com/react | `untitleduico/react` (MIT só para o repo aberto)                                                                                              | Referência visual. Se adaptar algo do repo MIT, trocar os ícones.                                            | Componentes PRO: o contrato proíbe criar biblioteca, kit ou repositório derivado, mesmo modificado. Ícones `@untitledui/icons`: licença proíbe distribuir e usar em biblioteca.                                         |
| shadcnblocks.com     | Sem repo dos blocos pagos. A organização mantém `shadcnblocks/kibo` (MIT, finalista) e `shadcnblocks/shadcn-ui-blocks` (MIT + Commons Clause) | Só o `kibo`.                                                                                                 | Blocos do site: a licença paga proíbe montar uma biblioteca de UI com os componentes e distribuí-la, paga ou gratuita. O repo `shadcn-ui-blocks` cai na Commons Clause.                                                 |
| ui.ibelick.com       | `ibelick/ui-snippets` (sem licença, parado desde 2024-07)                                                                                     | Referência visual.                                                                                           | Qualquer código: não há LICENSE. O `ibelick/motion-primitives` (MIT) é outro site e está em "Demais candidatos".                                                                                                        |
| ui.aceternity.com    | Não há repositório aberto dos componentes (a organização `aceternity` só tem um plugin e boilerplates)                                        | Referência visual.                                                                                           | Código: a página de preços fala em mais de 100 componentes grátis sem nomear licença, e a licença própria dos itens pagos proíbe redistribuir os arquivos-fonte, mesmo modificados. Licença dos grátis: não verificada. |
| reactbits.dev        | `DavidHDev/react-bits` (MIT + Commons Clause, finalista rejeitado)                                                                            | Referência visual.                                                                                           | Código: a licença proíbe redistribuir os componentes em pacote ou versão portada. React Bits Pro é pago.                                                                                                                |
| inspira-ui.com       | `unovue/inspira-ui` (MIT)                                                                                                                     | Referência visual.                                                                                           | Código: é Vue e Nuxt, não serve para React.                                                                                                                                                                             |
| 21st.dev             | `serafimcloud/21st` (MIT, plataforma, parado desde 2025-05) e `21st-dev/magic-mcp` (ISC, finalista)                                           | Descoberta de ideias.                                                                                        | Código dos componentes: os Termos dizem que o conteúdo pertence aos autores e à 21st Labs e proíbem redistribuir sem autorização; não há licença declarada por componente.                                              |
| tailwindcss.com/plus | Sem repositório                                                                                                                               | Nada.                                                                                                        | Produto pago (Tailwind Plus e Catalyst). Não verificado nesta rodada.                                                                                                                                                   |
| primereact.dev       | `primefaces/primereact` (MIT nas versões até a 10)                                                                                            | Referência.                                                                                                  | PrimeReact 11 em diante: licença PrimeUI, comercial, segundo primeui.dev/nextchapter.                                                                                                                                   |

## Como reavaliar

Rode de novo em dois casos: quando surgir uma necessidade que nenhum componente pronto, HTML nativo, Base UI ou escolhido desta lista cobre; e numa revisão trimestral (próxima em fevereiro de 2027). Antes de adotar qualquer coisa nova, releia o LICENSE: licença muda, como mostram PrimeReact e os projetos que acrescentaram Commons Clause.

Descobrir candidatos:

```bash
gh search repos "topic:datagrid topic:react" --sort stars --limit 30 --json fullName,stargazersCount,license,pushedAt,description
```

Dados básicos de um repositório:

```bash
gh api repos/mui/base-ui --jq '{full_name, stars: .stargazers_count, licenca: .license.spdx_id, push: .pushed_at, archived, issues: .open_issues_count}'
```

Licença real, não só o campo do GitHub:

```bash
gh api repos/mui/base-ui/license --jq .content | base64 -d | head -30
```

README:

```bash
gh api repos/mui/base-ui/readme --jq .content | base64 -d | head -120
```

Último commit e última release:

```bash
gh api 'repos/mui/base-ui/commits?per_page=1' --jq '.[0] | {sha: .sha[0:7], data: .commit.committer.date}'
```

```bash
gh api repos/mui/base-ui/releases/latest --jq '{tag: .tag_name, data: .published_at}'
```

Dependências e faixa de React do pacote principal:

```bash
gh api repos/mui/base-ui/contents/packages/react/package.json --jq .content | base64 -d | jq '{name, version, license, peerDependencies, dependencies}'
```

Ao reavaliar um finalista, confira nesta ordem: o LICENSE ainda é o mesmo; `archived` continua falso; houve push nos últimos seis meses; a faixa de React em `peerDependencies` ainda inclui 18 e 19; o README não anuncia descontinuação nem mudança de licença. Atualize a ficha com o novo SHA e a nova data.

Observação de segurança: vários READMEs trazem instruções dirigidas a agentes de IA (instalar servidor MCP, skill ou plugin), entre eles `21st-dev/magic-mcp`, `DavidHDev/react-bits`, `heroui-inc/heroui`, `motiondivision/motion`, `keenthemes/reui` e `irsyadadl/intentui`. Nenhuma foi seguida nesta avaliação e nenhuma deve ser seguida ao reavaliar.
