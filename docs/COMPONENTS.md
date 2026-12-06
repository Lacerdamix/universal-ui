# Componentes

GERADO por `pnpm gen` a partir dos `meta.json`. Não edite à mão.

**58 componentes implementados**, cobrindo 88 dos 299 itens do catálogo pedido (88 como estável).

Status possíveis: planejado, em-desenvolvimento, experimental, estavel, depreciado. Só é "estavel" o que tem código, história e teste (o `pnpm gen --check` barra o resto).

## Implementados

### dashboards

| Componente | Status | Exports | Para que serve |
|---|---|---|---|
| [DashboardGrid](../packages/ui/src/dashboard-grid/dashboard-grid.tsx) | estavel | `DashboardGrid`, `DashboardGridItem` | Grade responsiva de cartões: 1 coluna no celular, 2 no tamanho médio e `columns` quando há espaço, pela largura do contêiner. Cada item define quantas colunas e linhas ocupa. |
| [Sparkline](../packages/ui/src/sparkline/sparkline.tsx) | estavel | `Sparkline`, `sparklinePoints` | Mini gráfico de linha em SVG puro, sem biblioteca, com descrição acessível obrigatória e área preenchida opcional. Ocupa a largura do contêiner. |
| [StatCard](../packages/ui/src/stat-card/stat-card.tsx) | estavel | `StatCard`, `TrendIndicator` | Cartão de indicador com rótulo, valor, variação (seta, sinal e cor), texto de comparação, slot para gráfico pequeno e estado de carregando. O `TrendIndicator` também funciona sozinho. |

### formularios

| Componente | Status | Exports | Para que serve |
|---|---|---|---|
| [Checkbox](../packages/ui/src/checkbox/checkbox.tsx) | estavel | `Checkbox` | Checkbox nativo estilizado com rótulo (children), descrição e estado misto (`indeterminate`). Funciona com `register` do React Hook Form e liga-se ao Field em volta. |
| [Combobox](../packages/ui/src/combobox/combobox.tsx) | estavel | `Combobox` | Seleção com busca: digitar filtra a lista (sem diferenciar acento), setas e Enter escolhem, com estado vazio e botão de limpar. Com `multiple`, as escolhas viram chips removíveis. Guarda o value das opções; com React Hook Form use Controller. |
| [Field](../packages/ui/src/field/field.tsx) | estavel | `Field`, `useFieldControl` | Liga label, texto de ajuda e mensagem de erro a um controle (id, aria-describedby, aria-invalid). Recebe o erro do React Hook Form; não valida nada. |
| [FieldGroup](../packages/ui/src/field-group/field-group.tsx) | estavel | `FieldGroup` | Agrupa campos relacionados em um fieldset com legend, descrição e grade responsiva de até 4 colunas, que responde à largura do próprio grupo (container query). `disabled` desabilita os campos de dentro. |
| [FileUpload](../packages/ui/src/file-upload/file-upload.tsx) | estavel | `FileUpload` | Seleção de arquivos por clique, teclado ou arrastar e soltar, com lista dos escolhidos e botão de remover. Respeita accept e multiple e avisa o que recusou. Não envia nada: devolve os File; com React Hook Form use Controller. |
| [Input](../packages/ui/src/input/input.tsx) | estavel | `Input`, `inputClasses`, `inputSizes` | Campo de texto nativo com tamanhos e estados (hover, foco, inválido, somente leitura, desabilitado). Liga-se sozinho ao Field em volta. |
| [NumberInput](../packages/ui/src/number-input/number-input.tsx) | estavel | `NumberInput` | Campo numérico com botões de mais e menos, setas do teclado, mínimo, máximo, passo e formatação por idioma. Devolve number (ou null); com React Hook Form use Controller. |
| [OtpInput](../packages/ui/src/otp-input/otp-input.tsx) | estavel | `OtpInput` | Código de verificação em casas separadas: avança ao digitar, aceita colar o código inteiro, navega por setas e pede o preenchimento automático do SMS (autocomplete one-time-code). Não confere o código; com React Hook Form use Controller. |
| [PasswordInput](../packages/ui/src/password-input/password-input.tsx) | estavel | `PasswordInput` | Campo de senha com botão de mostrar e ocultar (aria-pressed e nome que muda). Não mede força nem valida; liga-se ao Field em volta. |
| [RadioGroup](../packages/ui/src/radio-group/radio-group.tsx) | estavel | `RadioGroup`, `Radio` | Grupo de opções exclusivas com radios nativos: fieldset com legend, ajuda e erro, orientação vertical ou horizontal. Funciona com `register` do React Hook Form em cada Radio ou controlado por `value`. |
| [SearchInput](../packages/ui/src/search-input/search-input.tsx) | estavel | `SearchInput` | Campo de busca (<input type="search">) com lupa e botão de limpar nomeado, que só aparece quando há texto. Devolve o texto pelo onChange; não filtra nem busca nada. |
| [Select](../packages/ui/src/select/select.tsx) | estavel | `Select` | Select nativo estilizado com placeholder, seta e tamanhos. Usa <option> e <optgroup> comuns, abre o seletor do sistema no celular e funciona com `register` do React Hook Form. |
| [Select Card](../packages/ui/src/select-card/select-card.tsx) | experimental | `SelectCard` | Cartão inteiro tocável para escolher, com checkbox ou radio nativo por baixo (teclado, formulário e `register` funcionam). Título é o nome acessível; descrição vira ajuda. Marcado ganha borda, realce e o sinal na caixa, nunca só cor. Bom para listas curtas no celular, como escolher as crianças no check-in. |
| [Slider](../packages/ui/src/slider/slider.tsx) | estavel | `Slider` | Controle deslizante de valor único ou de intervalo com dois polegares (passe [início, fim]). Teclado, mínimo, máximo, passo, valor formatado e envio nativo pelo name. Com React Hook Form use Controller. |
| [Switch](../packages/ui/src/switch/switch.tsx) | estavel | `Switch` | Chave liga/desliga: checkbox nativo com role="switch", rótulo (children) e descrição. Funciona com `register` do React Hook Form e liga-se ao Field em volta. |
| [Textarea](../packages/ui/src/textarea/textarea.tsx) | estavel | `Textarea` | Campo de texto longo nativo com os mesmos estados do Input e altura automática opcional (`autoResize`). Liga-se sozinho ao Field em volta. |

### fundamentais

| Componente | Status | Exports | Para que serve |
|---|---|---|---|
| [Accordion](../packages/ui/src/accordion/accordion.tsx) | estavel | `Accordion`, `AccordionItem`, `AccordionTrigger`, `AccordionContent` | Seções que abrem e fecham, uma por vez ou várias (`multiple`), com animação de altura e título no nível certo da página. |
| [Alert](../packages/ui/src/alert/alert.tsx) | estavel | `Alert` | Aviso em linha com quatro variantes, cada uma com ícone próprio além da cor. Tem título, descrição, espaço para ação e botão de dispensar. |
| [Alert Dialog](../packages/ui/src/alert-dialog/alert-dialog.tsx) | estavel | `AlertDialog`, `AlertDialogTrigger`, `AlertDialogContent`, `AlertDialogTitle`, `AlertDialogDescription`, `AlertDialogFooter`, `AlertDialogCancel`, `AlertDialogAction` | Confirmação que exige resposta: não fecha clicando fora, tem título, descrição, ação e cancelar. Reaproveita a janela e as classes do Dialog. |
| [Avatar](../packages/ui/src/avatar/avatar.tsx) | estavel | `Avatar`, `AvatarGroup` | Foto de perfil com iniciais de reserva quando a imagem falta ou falha, em três tamanhos. AvatarGroup sobrepõe avatares com limite e "+N". |
| [Badge](../packages/ui/src/badge/badge.tsx) | estavel | `Badge` | Selo curto para contagem, categoria ou situação, com seis tons e ponto opcional. Não é interativo. |
| [Button](../packages/ui/src/button/button.tsx) | estavel | `Button`, `IconButton`, `buttonVariants` | Botão de ação com variantes, tamanhos, estado de carregamento e versão só com ícone. Vira link com `render`. |
| [Button Group](../packages/ui/src/button-group/button-group.tsx) | estavel | `ButtonGroup`, `ToggleButton` | ButtonGroup une botões relacionados num role="group" nomeado, horizontal ou vertical. ToggleButton é o Button de liga e desliga (aria-pressed), controlado ou não. |
| [Card](../packages/ui/src/card/card.tsx) | estavel | `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter` | Superfície que agrupa um assunto, montada com cabeçalho, título, descrição, corpo e rodapé de ações. O nível do título muda com `render`. |
| [Dialog](../packages/ui/src/dialog/dialog.tsx) | estavel | `Dialog`, `DialogTrigger`, `DialogContent`, `DialogTitle`, `DialogDescription`, `DialogBody`, `DialogFooter`, `DialogClose` | Modal com foco preso, Esc para fechar, devolução do foco, corpo rolável e rodapé de ações que empilha no celular. |
| [Drawer](../packages/ui/src/drawer/drawer.tsx) | estavel | `Drawer`, `DrawerTrigger`, `DrawerContent`, `DrawerTitle`, `DrawerDescription`, `DrawerBody`, `DrawerFooter`, `DrawerClose` | Painel que sai da direita, da esquerda ou de baixo (folha inferior no celular), com título, corpo rolável e rodapé. Foco preso, Esc, clique fora e arrasto para fechar. |
| [Empty State](../packages/ui/src/empty-state/empty-state.tsx) | estavel | `EmptyState`, `ErrorState`, `LoadingState` | Estados de tela inteira ou de lista: EmptyState (ícone, título, descrição, ação), ErrorState (role="alert" com tentar de novo) e LoadingState (spinner e texto em role="status"). |
| [Hover Card](../packages/ui/src/hover-card/hover-card.tsx) | estavel | `HoverCard`, `HoverCardTrigger`, `HoverCardContent` | Cartão de prévia de um link, que aparece ao passar o mouse ou focar pelo teclado. Complemento visual: não entra na leitura de tela nem abre por toque. |
| [Link](../packages/ui/src/link/link.tsx) | estavel | `Link` | Link de texto sempre sublinhado. Com `external` abre em nova aba, mostra ícone e avisa o leitor de tela. Vira o link do roteador com `render`. |
| [Popover](../packages/ui/src/popover/popover.tsx) | estavel | `Popover`, `PopoverTrigger`, `PopoverContent`, `PopoverTitle`, `PopoverDescription`, `PopoverClose` | Painel flutuante ancorado a um gatilho, com conteúdo interativo, título e seta opcionais. Fecha com Esc ou clique fora e devolve o foco. |
| [Progress](../packages/ui/src/progress/progress.tsx) | estavel | `Progress`, `CircularProgress` | Barra de progresso sobre o <progress> nativo, determinada ou indeterminada, com rótulo e valor em texto. CircularProgress é a versão em anel (SVG). |
| [Scroll Area](../packages/ui/src/scroll-area/scroll-area.tsx) | estavel | `ScrollArea` | Área de rolagem com rolagem nativa (roda, toque, teclado) e barra estilizada, vertical, horizontal ou ambas, que aparece ao passar o mouse ou rolar. |
| [Separator](../packages/ui/src/separator/separator.tsx) | estavel | `Separator` | Linha divisória horizontal ou vertical, com rótulo central opcional. Sem rótulo é um <hr> nativo. |
| [Skeleton](../packages/ui/src/skeleton/skeleton.tsx) | estavel | `Skeleton` | Marcador de conteúdo carregando em forma de linha, círculo ou bloco. O pulso usa os tokens de duração e para com prefers-reduced-motion. |
| [Spinner](../packages/ui/src/spinner/spinner.tsx) | estavel | `Spinner` | Indicador de carregamento sem prazo conhecido: role="status" com rótulo para leitor de tela, em três tamanhos. |
| [Status Indicator](../packages/ui/src/status-indicator/status-indicator.tsx) | estavel | `StatusIndicator` | Ponto e texto para a situação de um registro (ativo, pendente, inativo, erro). Cada estado tem forma própria além da cor, e o texto está sempre visível. |
| [Tabs](../packages/ui/src/tabs/tabs.tsx) | estavel | `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent` | Abas com lista, gatilhos, painéis e indicador deslizante, na horizontal (rola de lado no celular) ou na vertical. Navegação por setas. |
| [Tag](../packages/ui/src/tag/tag.tsx) | estavel | `Tag`, `Chip` | Tag é um rótulo estático; Chip é o rótulo interativo, removível (botão de remover nomeado) e/ou selecionável (aria-pressed). |
| [Toast](../packages/ui/src/toast/toast.tsx) | estavel | `ToastProvider`, `toast` | Notificações disparadas por função (`toast`, `toast.success`, `toast.error`, com ação, com promise), em pilha recolhida que abre no hover ou foco, com dispensa por X, arrasto ou tempo, numa região aria-live. |
| [Tooltip](../packages/ui/src/tooltip/tooltip.tsx) | estavel | `TooltipProvider`, `Tooltip`, `TooltipTrigger`, `TooltipContent` | Rótulo visual que aparece ao passar o mouse ou focar pelo teclado, com provider de atraso, posição e seta. Não abre por toque. |

### navegacao

| Componente | Status | Exports | Para que serve |
|---|---|---|---|
| [ActionBar](../packages/ui/src/action-bar/action-bar.tsx) | estavel | `ActionBar` | Barra de ações presa na base ou no topo de uma área que rola (salvar e cancelar de um formulário longo, ações em lote), com texto de contexto. No celular as ações ocupam a largura toda e respeitam a área segura. |
| [AppShell](../packages/ui/src/app-shell/app-shell.tsx) | estavel | `AppShell`, `Sidebar`, `SidebarHeader`, `SidebarNav`, `SidebarGroup`, `SidebarItem`, `SidebarFooter`, `Topbar` | Estrutura de aplicação: link "Pular para o conteúdo", menu lateral com grupos e itens, barra do topo e `main`. O menu lateral recolhe para só ícones no desktop e vira painel deslizante com foco preso no celular. Itens aceitam o Link do roteador por `render`. |
| [BottomNavigation](../packages/ui/src/bottom-navigation/bottom-navigation.tsx) | estavel | `BottomNavigation`, `BottomNavigationItem` | Barra inferior de navegação para aplicação no celular, com 3 a 5 destinos (ícone, rótulo e selo opcional), destino atual marcado e respeito à área segura do aparelho. |
| [Breadcrumbs](../packages/ui/src/breadcrumbs/breadcrumbs.tsx) | estavel | `Breadcrumbs`, `BreadcrumbItem` | Trilha de navegação em `nav`/`ol` com a página atual marcada. Em contêiner estreito os itens do meio viram um botão "…" que revela o caminho inteiro. |
| [Context Menu](../packages/ui/src/context-menu/context-menu.tsx) | estavel | `ContextMenu`, `ContextMenuTrigger`, `ContextMenuContent`, `ContextMenuItem`, `ContextMenuLinkItem`, `ContextMenuCheckboxItem`, `ContextMenuRadioGroup`, `ContextMenuRadioItem`, `ContextMenuGroup`, `ContextMenuLabel`, `ContextMenuSeparator`, `ContextMenuShortcut` | Menu de contexto aberto por clique direito, toque longo ou teclado (tecla de menu, Shift+F10), na posição do ponteiro. Os itens são os mesmos do Menu. |
| [Grouped List](../packages/ui/src/grouped-list/grouped-list.tsx) | experimental | `GroupedList`, `GroupedListSection`, `GroupedListItem` | Lista agrupada de navegação, como os Ajustes do celular: seções com título, linhas tocáveis com ícone, descrição, valor à direita e seta, e nota embaixo. Serve de menu no celular no lugar do menu lateral (ex.: a aba Gerir). Cada linha é botão ou, com `render`, o Link do roteador. Não decide permissão: recebe só os itens que a pessoa pode ver. |
| [Menu](../packages/ui/src/menu/menu.tsx) | estavel | `Menu`, `MenuTrigger`, `MenuContent`, `MenuItem`, `MenuLinkItem`, `MenuCheckboxItem`, `MenuRadioGroup`, `MenuRadioItem`, `MenuGroup`, `MenuLabel`, `MenuSeparator`, `MenuShortcut`, `menuPopupClass` | Menu suspenso com itens, links, separador, rótulo de grupo, itens de checkbox e radio, item destrutivo e atalho à direita. Navegação por setas e letras. |
| [Mode Toggle](../packages/ui/src/mode-toggle/mode-toggle.tsx) | experimental | `ModeToggle` | Alternador do modo do aplicativo (ex.: Família / Ministério), no comportamento do alternador do Serve: some quando a pessoa tem um modo só, marca o ativo com preenchimento e aria-pressed e só avisa quando o modo muda. `full` ocupa a largura; `compact` cabe na barra do topo do celular; `button` é um botão simples na cor do modo, que mostra o modo atual e passa ao próximo a cada toque. Não decide permissão: recebe os modos do servidor. |
| [Navbar](../packages/ui/src/navbar/navbar.tsx) | estavel | `Navbar`, `NavbarLink` | Barra de site institucional com logo, links e ação. No celular os links e a ação ficam atrás de um botão de menu; Esc fecha e devolve o foco. Links aceitam o Link do roteador por `render`. |
| [PageHeader](../packages/ui/src/page-header/page-header.tsx) | estavel | `PageHeader`, `SectionHeader` | Cabeçalho de página (trilha, título, descrição, ações) e cabeçalho de seção. As ações descem para a linha de baixo quando o espaço é estreito. |
| [Pagination](../packages/ui/src/pagination/pagination.tsx) | estavel | `Pagination`, `pageRange` | Navegação entre páginas com anterior, próxima, números e reticências. No celular mostra só anterior, atual e próxima. |
| [Stepper](../packages/ui/src/stepper/stepper.tsx) | estavel | `Stepper` | Etapas de um fluxo, na horizontal ou na vertical, com estado concluída, atual e pendente mostrado por ícone, número e texto para leitor de tela. Etapas concluídas podem virar botões para voltar. |

### tabelas

| Componente | Status | Exports | Para que serve |
|---|---|---|---|
| [DataTable](../packages/ui/src/data-table/data-table.tsx) | estavel | `DataTable` | Tabela de dados com busca, ordenação, paginação, seleção, ações em lote e estados de carregando, vazio e erro. Funciona no cliente ou no modo servidor (`manual`), sem conhecer API nem permissão. |
| [Table](../packages/ui/src/table/table.tsx) | estavel | `Table`, `TableHeader`, `TableBody`, `TableRow`, `TableHead`, `TableCell` | Tabela HTML semântica com rolagem horizontal própria, cabeçalho fixo opcional, zebra e alinhamento numérico. Base da DataTable. |

### workflows

| Componente | Status | Exports | Para que serve |
|---|---|---|---|
| [Timeline](../packages/ui/src/timeline/timeline.tsx) | estavel | `Timeline`, `TimelineItem` | Linha do tempo vertical de eventos em lista ordenada: marcador com ícone, avatar ou ponto, título, horário e descrição. Serve de histórico de um registro e de feed de atividades. |

## Matriz de status do catálogo completo

### fundamentais (33/33)

| Item | Status | Onde |
|---|---|---|
| Button | estavel | `Button` em `button` |
| Icon Button | estavel | `Button` em `button` |
| Button Group | estavel | `ButtonGroup` em `button-group` |
| Toggle Button | estavel | `ButtonGroup` em `button-group` |
| Link | estavel | `Link` em `link` |
| Badge | estavel | `Badge` em `badge` |
| Tag | estavel | `Tag` em `tag` |
| Chip | estavel | `Tag` em `tag` |
| Avatar | estavel | `Avatar` em `avatar` |
| Avatar Group | estavel | `Avatar` em `avatar` |
| Separator | estavel | `Separator` em `separator` |
| Divider | estavel | `Separator` em `separator` |
| Tooltip | estavel | `TooltipProvider` em `tooltip` |
| Popover | estavel | `Popover` em `popover` |
| Hover Card | estavel | `HoverCard` em `hover-card` |
| Dialog | estavel | `Dialog` em `dialog` |
| Alert Dialog | estavel | `AlertDialog` em `alert-dialog` |
| Drawer | estavel | `Drawer` em `drawer` |
| Sheet | estavel | `Drawer` em `drawer` |
| Accordion | estavel | `Accordion` em `accordion` |
| Tabs | estavel | `Tabs` em `tabs` |
| Scroll Area | estavel | `ScrollArea` em `scroll-area` |
| Skeleton | estavel | `Skeleton` em `skeleton` |
| Spinner | estavel | `Spinner` em `spinner` |
| Progress | estavel | `Progress` em `progress` |
| Circular Progress | estavel | `Progress` em `progress` |
| Alert | estavel | `Alert` em `alert` |
| Toast | estavel | `ToastProvider` em `toast` |
| Sonner-style Notifications | estavel | `ToastProvider` em `toast` |
| Empty State | estavel | `EmptyState` em `empty-state` |
| Error State | estavel | `EmptyState` em `empty-state` |
| Loading State | estavel | `EmptyState` em `empty-state` |
| Status Indicator | estavel | `StatusIndicator` em `status-indicator` |

### formularios (19/37)

| Item | Status | Onde |
|---|---|---|
| Input | estavel | `Input` em `input` |
| Textarea | estavel | `Textarea` em `textarea` |
| Search Input | estavel | `SearchInput` em `search-input` |
| Password Input | estavel | `PasswordInput` em `password-input` |
| Number Input | estavel | `NumberInput` em `number-input` |
| Currency Input | planejado | |
| Phone Input | planejado | |
| Masked Input | planejado | |
| OTP Input | estavel | `OtpInput` em `otp-input` |
| Checkbox | estavel | `Checkbox` em `checkbox` |
| Radio Group | estavel | `RadioGroup` em `radio-group` |
| Switch | estavel | `Switch` em `switch` |
| Select | estavel | `Select` em `select` |
| Multi Select | estavel | `Combobox` em `combobox` |
| Combobox | estavel | `Combobox` em `combobox` |
| Autocomplete | planejado | |
| Command Menu | planejado | |
| Date Picker | planejado | |
| Date Range Picker | planejado | |
| Time Picker | planejado | |
| DateTime Picker | planejado | |
| Calendar | planejado | |
| Slider | estavel | `Slider` em `slider` |
| Range Slider | estavel | `Slider` em `slider` |
| File Upload | estavel | `FileUpload` em `file-upload` |
| Image Upload | planejado | |
| Dropzone | estavel | `FileUpload` em `file-upload` |
| Rich Text Editor | planejado | |
| Color Picker | planejado | |
| Tag Input | planejado | |
| Form Field | estavel | `Field` em `field` |
| Field Group | estavel | `FieldGroup` em `field-group` |
| Multi-Step Form | planejado | |
| Form Wizard | planejado | |
| Dynamic Field Array | planejado | |
| Form Summary | planejado | |
| Validation Message | estavel | `Field` em `field` |

### navegacao (17/27)

| Item | Status | Onde |
|---|---|---|
| App Shell | estavel | `AppShell` em `app-shell` |
| Sidebar | estavel | `AppShell` em `app-shell` |
| Collapsible Sidebar | estavel | `AppShell` em `app-shell` |
| Header | estavel | `AppShell` em `app-shell` |
| Topbar | estavel | `AppShell` em `app-shell` |
| Navbar | estavel | `Navbar` em `navbar` |
| Mobile Navigation | estavel | `AppShell` em `app-shell` |
| Bottom Navigation | estavel | `BottomNavigation` em `bottom-navigation` |
| Breadcrumbs | estavel | `Breadcrumbs` em `breadcrumbs` |
| Mega Menu | planejado | |
| Navigation Menu | planejado | |
| Context Menu | estavel | `ContextMenu` em `context-menu` |
| Dropdown Menu | estavel | `Menu` em `menu` |
| User Menu | planejado | |
| Command Palette | planejado | |
| Pagination | estavel | `Pagination` em `pagination` |
| Stepper | estavel | `Stepper` em `stepper` |
| Page Header | estavel | `PageHeader` em `page-header` |
| Section Header | estavel | `PageHeader` em `page-header` |
| Section Layout | planejado | |
| Split View | planejado | |
| Resizable Panels | planejado | |
| Sticky Toolbar | estavel | `ActionBar` em `action-bar` |
| Responsive Container | planejado | |
| Filter Toolbar | planejado | |
| Action Bar | estavel | `ActionBar` em `action-bar` |
| Floating Action Button | planejado | |

### tabelas (11/23)

| Item | Status | Onde |
|---|---|---|
| Basic Table | estavel | `Table` em `table` |
| Data Table | estavel | `DataTable` em `data-table` |
| Advanced Data Grid | planejado | |
| Sortable Table | estavel | `DataTable` em `data-table` |
| Filterable Table | planejado | |
| Searchable Table | estavel | `DataTable` em `data-table` |
| Selectable Rows | estavel | `DataTable` em `data-table` |
| Column Visibility | planejado | |
| Column Resizing | planejado | |
| Column Pinning | planejado | |
| Column Ordering | planejado | |
| Row Expansion | planejado | |
| Grouped Rows | planejado | |
| Editable Cells | planejado | |
| Bulk Actions | estavel | `DataTable` em `data-table` |
| Server-Side Pagination | estavel | `DataTable` em `data-table` |
| Virtualized Table | planejado | |
| Export Controls | planejado | |
| Table Toolbar | estavel | `DataTable` em `data-table` |
| Table Loading State | estavel | `DataTable` em `data-table` |
| Table Empty State | estavel | `DataTable` em `data-table` |
| Table Error State | estavel | `DataTable` em `data-table` |
| Responsive Data List | planejado | |

### dashboards (6/29)

| Item | Status | Onde |
|---|---|---|
| KPI Card | estavel | `StatCard` em `stat-card` |
| Metric Card | estavel | `StatCard` em `stat-card` |
| Stat Card | estavel | `StatCard` em `stat-card` |
| Trend Indicator | estavel | `StatCard` em `stat-card` |
| Comparison Card | planejado | |
| Chart Container | planejado | |
| Chart Legend | planejado | |
| Chart Tooltip | planejado | |
| Line Chart | planejado | |
| Bar Chart | planejado | |
| Area Chart | planejado | |
| Pie Chart | planejado | |
| Donut Chart | planejado | |
| Scatter Chart | planejado | |
| Funnel Chart | planejado | |
| Heatmap | planejado | |
| Sparkline | estavel | `Sparkline` em `sparkline` |
| Progress Ring | planejado | |
| Gauge | planejado | |
| Goal Progress | planejado | |
| Ranking List | planejado | |
| Top Performers | planejado | |
| Activity Timeline | planejado | |
| Date Range Filter | planejado | |
| Dashboard Filters | planejado | |
| Dashboard Grid | estavel | `DashboardGrid` em `dashboard-grid` |
| Drilldown Pattern | planejado | |
| Data Freshness Indicator | planejado | |
| No Data State | planejado | |

### workflows (2/20)

| Item | Status | Onde |
|---|---|---|
| Kanban Board | planejado | |
| Kanban Column | planejado | |
| Task Card | planejado | |
| Task Detail Panel | planejado | |
| Task Assignment | planejado | |
| Priority Indicator | planejado | |
| Status Selector | planejado | |
| Due Date Indicator | planejado | |
| Checklist | planejado | |
| Subtasks | planejado | |
| Activity Feed | estavel | `Timeline` em `timeline` |
| Comments Thread | planejado | |
| Timeline | estavel | `Timeline` em `timeline` |
| Workflow Steps | planejado | |
| Approval Card | planejado | |
| Approval Flow | planejado | |
| Drag-and-Drop List | planejado | |
| Swimlane Board | planejado | |
| Task Filters | planejado | |
| Task Summary | planejado | |

### calendarios (0/15)

| Item | Status | Onde |
|---|---|---|
| Monthly Calendar | planejado | |
| Weekly Calendar | planejado | |
| Daily Calendar | planejado | |
| Agenda View | planejado | |
| Event Card | planejado | |
| Event Details | planejado | |
| Booking Calendar | planejado | |
| Resource Availability | planejado | |
| Time Slot Picker | planejado | |
| Schedule Grid | planejado | |
| Recurrence Editor | planejado | |
| Date Conflict Indicator | planejado | |
| Scheduling Wizard | planejado | |
| Resource Selector | planejado | |
| Booking Summary | planejado | |

### comercial (0/17)

| Item | Status | Onde |
|---|---|---|
| Product Card | planejado | |
| Product Grid | planejado | |
| Product Gallery | planejado | |
| Product Details | planejado | |
| Price Display | planejado | |
| Stock Badge | planejado | |
| Quantity Selector | planejado | |
| Cart Item | planejado | |
| Shopping Cart | planejado | |
| Cart Summary | planejado | |
| Checkout Steps | planejado | |
| Payment Method Selector | planejado | |
| Order Summary | planejado | |
| Order Status | planejado | |
| Inventory Table | planejado | |
| Sales KPI | planejado | |
| Receipt View | planejado | |

### pessoas (0/16)

| Item | Status | Onde |
|---|---|---|
| Person Card | planejado | |
| Member Profile | planejado | |
| User Profile Header | planejado | |
| Contact Card | planejado | |
| Team Card | planejado | |
| Team Member List | planejado | |
| Organization Chart | planejado | |
| Hierarchy Tree | planejado | |
| Relationship View | planejado | |
| Attendance Indicator | planejado | |
| Volunteer Schedule | planejado | |
| Availability Selector | planejado | |
| Participant List | planejado | |
| Profile Timeline | planejado | |
| Profile Tabs | planejado | |
| Contact Information Panel | planejado | |

### autenticacao (0/12)

| Item | Status | Onde |
|---|---|---|
| Login Form | planejado | |
| Registration Form | planejado | |
| Password Recovery | planejado | |
| Two-Factor Verification | planejado | |
| Session Expired | planejado | |
| Unauthorized State | planejado | |
| Permission Matrix | planejado | |
| Role Selector | planejado | |
| Access Summary | planejado | |
| Account Switcher | planejado | |
| Profile Settings | planejado | |
| Security Settings | planejado | |

### midia (0/14)

| Item | Status | Onde |
|---|---|---|
| Image Gallery | planejado | |
| Lightbox | planejado | |
| Video Player Wrapper | planejado | |
| Video Card | planejado | |
| Media Grid | planejado | |
| Media Upload | planejado | |
| File Preview | planejado | |
| Document Viewer | planejado | |
| PDF Preview | planejado | |
| Media Metadata | planejado | |
| Thumbnail Card | planejado | |
| Content Carousel | planejado | |
| Audio Player | planejado | |
| Embedded Content | planejado | |

### landing (0/22)

| Item | Status | Onde |
|---|---|---|
| Hero Section | planejado | |
| Split Hero | planejado | |
| Editorial Hero | planejado | |
| CTA Section | planejado | |
| Feature Grid | planejado | |
| Feature Showcase | planejado | |
| Testimonials | planejado | |
| FAQ Section | planejado | |
| Statistics Section | planejado | |
| Pricing Section | planejado | |
| Contact Section | planejado | |
| Newsletter Form | planejado | |
| Image and Text Section | planejado | |
| Logo Cloud | planejado | |
| Masonry Gallery | planejado | |
| Gallery Section | planejado | |
| Video Hero | planejado | |
| Sticky Section | planejado | |
| Editorial Footer | planejado | |
| Multi-Column Footer | planejado | |
| Mobile CTA | planejado | |
| Announcement Banner | planejado | |

### patterns (0/22)

| Item | Status | Onde |
|---|---|---|
| Lista de registros com filtros | planejado | |
| Cadastro com múltiplas etapas | planejado | |
| Edição de perfil | planejado | |
| Gestão de usuários | planejado | |
| Matriz de permissões | planejado | |
| Página de configurações | planejado | |
| Dashboard executivo | planejado | |
| Gestão de tarefas | planejado | |
| Lista e detalhes de pedidos | planejado | |
| Gestão de equipes | planejado | |
| Calendário de reservas | planejado | |
| Agenda de eventos | planejado | |
| Busca e seleção de pessoas | planejado | |
| Upload e gestão de arquivos | planejado | |
| Histórico de atividades | planejado | |
| Central de notificações | planejado | |
| Página de detalhes de entidade | planejado | |
| Configurações organizacionais | planejado | |
| Dashboard mobile | planejado | |
| Onboarding | planejado | |
| Autenticação | planejado | |
| Landing page institucional | planejado | |

### templates (0/12)

| Item | Status | Onde |
|---|---|---|
| Dashboard administrativo | planejado | |
| SaaS com sidebar | planejado | |
| Sistema de gestão | planejado | |
| Portal institucional | planejado | |
| Loja virtual | planejado | |
| Aplicação de voluntariado | planejado | |
| Gestão de eventos | planejado | |
| Gestão de tarefas (template) | planejado | |
| Aplicação mobile-first | planejado | |
| Landing page | planejado | |
| Página de autenticação | planejado | |
| Portal de conteúdo | planejado | |
