"use client";

import { Dialog as Base } from "@base-ui/react/dialog";
import { useRender } from "@base-ui/react/use-render";
import { createContext, forwardRef, type HTMLAttributes, type MouseEvent, type ReactNode, useContext, useId, useMemo } from "react";
import { IconButton } from "../button/button";
import { cn } from "../utils/cn";
import { useControlled } from "../utils/use-controlled";

export interface AppShellLabels {
  skipToContent: string;
  openMenu: string;
  closeMenu: string;
  collapseSidebar: string;
  expandSidebar: string;
  /** Nome do menu lateral (região no desktop, painel no celular). */
  sidebar: string;
}

const defaultLabels: AppShellLabels = {
  skipToContent: "Pular para o conteúdo",
  openMenu: "Abrir menu",
  closeMenu: "Fechar menu",
  collapseSidebar: "Recolher menu lateral",
  expandSidebar: "Expandir menu lateral",
  sidebar: "Menu lateral",
};

interface ShellState {
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
  hasSidebar: boolean;
  labels: AppShellLabels;
}

const ShellContext = createContext<ShellState | null>(null);

// A Sidebar é desenhada duas vezes (fixa no desktop, painel no celular). Cada cópia tem o seu estado:
// a fixa pode estar recolhida; a do painel nunca, e fecha ao navegar.
const SidebarContext = createContext<{ collapsed: boolean; drawer?: boolean; onNavigate?: () => void }>({ collapsed: false });

// O recolhido só aparece no desktop: abaixo de 48rem a cópia fixa está escondida.
// Rótulos continuam no nome acessível; só saem da vista.
const hideWhenCollapsed = "md:sr-only";
const focusInset = "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-uui-ring";

// Base comum às duas cópias do menu lateral (a fixa e o painel).
const sidebarBase = cn(
  "box-border w-[var(--uui-app-shell-sidebar-width,16rem)] flex-none flex-col gap-2 p-2",
  "border-r border-uui-border bg-uui-surface font-uui text-sm text-uui-foreground",
);

const icon = (path: string) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={path} />
  </svg>
);

export interface AppShellProps extends HTMLAttributes<HTMLDivElement> {
  /** O menu lateral: um `<Sidebar>`. */
  sidebar?: ReactNode;
  /** A barra do topo: um `<Topbar>`. */
  topbar?: ReactNode;
  /** Menu lateral recolhido (só ícones) no desktop. Controlado; para guardar a preferência use `onCollapsedChange`. */
  collapsed?: boolean;
  defaultCollapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  /** Painel do menu aberto no celular. Controlado. */
  mobileOpen?: boolean;
  onMobileOpenChange?: (open: boolean) => void;
  /** id do `<main>`, alvo do link "Pular para o conteúdo". */
  mainId?: string;
  labels?: Partial<AppShellLabels>;
  /** Conteúdo da página, dentro do `<main>`. */
  children: ReactNode;
}

/**
 * Estrutura de aplicação: link "Pular para o conteúdo", menu lateral, barra do topo e `<main>`.
 * No desktop o menu lateral fica fixo e recolhe para só ícones; no celular vira um painel deslizante
 * com foco preso, aberto pelo botão de menu da `Topbar`. A troca é feita por CSS (48rem).
 */
export function AppShell({
  sidebar,
  topbar,
  collapsed: collapsedProp,
  defaultCollapsed = false,
  onCollapsedChange,
  mobileOpen: mobileOpenProp,
  onMobileOpenChange,
  mainId = "conteudo",
  labels,
  className,
  children,
  ...props
}: AppShellProps) {
  const [collapsed, setCollapsed] = useControlled(collapsedProp, defaultCollapsed, onCollapsedChange);
  const [mobileOpen, setMobileOpen] = useControlled(mobileOpenProp, false, onMobileOpenChange);
  const hasSidebar = Boolean(sidebar);
  const state = useMemo<ShellState>(
    () => ({ collapsed, setCollapsed, mobileOpen, setMobileOpen, hasSidebar, labels: { ...defaultLabels, ...labels } }),
    [collapsed, setCollapsed, mobileOpen, setMobileOpen, hasSidebar, labels],
  );

  return (
    <ShellContext.Provider value={state}>
      <div
        data-slot="app-shell"
        className={cn(
          // Larguras e altura da barra: sobrescreva no elemento (className ou style).
          "[--uui-app-shell-sidebar-width:16rem]",
          "[--uui-app-shell-sidebar-collapsed-width:calc(var(--uui-control-height)+var(--uui-space-4))]",
          "[--uui-app-shell-topbar-height:calc(var(--uui-control-height)+var(--uui-space-4))]",
          "relative flex min-h-dvh bg-uui-background font-uui text-uui-foreground",
          className,
        )}
        data-collapsed={collapsed ? "" : undefined}
        {...props}
      >
        {/* Invisível até receber foco: é o primeiro Tab da página. O clique foca o <main> mesmo quando o roteador intercepta a âncora. */}
        <a
          data-slot="app-shell-skip"
          className={cn(
            "absolute top-2 left-2 z-(--uui-z-popover) -translate-y-[200%] rounded-uui-md px-4 py-2",
            "bg-uui-primary text-sm font-medium text-uui-primary-foreground no-underline",
            "focus:translate-y-0 focus:outline-2 focus:outline-offset-2 focus:outline-uui-ring",
          )}
          href={`#${mainId}`}
          onClick={() => document.getElementById(mainId)?.focus()}
        >
          {state.labels.skipToContent}
        </a>
        {sidebar}
        <div data-slot="app-shell-body" className="flex min-w-0 flex-1 flex-col">
          {topbar}
          <main
            id={mainId}
            data-slot="app-shell-main"
            // scroll-margin: um salto por âncora ou pelo link de pular não esconde o conteúdo atrás da barra fixa.
            className={cn("box-border min-w-0 flex-1 scroll-mt-(--uui-app-shell-topbar-height) p-4 md:p-6", focusInset)}
            tabIndex={-1}
          >
            {children}
          </main>
        </div>
      </div>
    </ShellContext.Provider>
  );
}

export interface SidebarProps extends HTMLAttributes<HTMLElement> {
  /** `SidebarHeader`, `SidebarNav` e `SidebarFooter`. */
  children: ReactNode;
}

/**
 * Menu lateral. Dentro do `AppShell` é fixo no desktop e, no celular, o mesmo conteúdo abre num painel
 * deslizante (Dialog do Base UI: foco preso, Esc e clique fora fecham, o foco volta ao botão de menu).
 */
export function Sidebar({ className, children, ...props }: SidebarProps) {
  const shell = useContext(ShellContext);
  const collapsed = shell?.collapsed ?? false;
  const label = shell?.labels.sidebar ?? defaultLabels.sidebar;
  const fixed = useMemo(() => ({ collapsed }), [collapsed]);
  const drawer = useMemo(() => ({ collapsed: false, drawer: true, onNavigate: () => shell?.setMobileOpen(false) }), [shell]);

  return (
    <>
      {/* Celular primeiro: a cópia fixa não aparece; quem aparece é o painel. */}
      <aside
        data-slot="sidebar"
        className={cn(
          sidebarBase,
          "hidden md:sticky md:top-0 md:flex md:h-dvh md:transition-[width] md:duration-(--uui-duration) md:ease-uui",
          collapsed && "md:w-(--uui-app-shell-sidebar-collapsed-width)",
          className,
        )}
        aria-label={label}
        data-collapsed={collapsed ? "" : undefined}
        {...props}
      >
        <SidebarContext.Provider value={fixed}>{children}</SidebarContext.Provider>
      </aside>
      {shell && (
        <Base.Root open={shell.mobileOpen} onOpenChange={(open) => shell.setMobileOpen(open)}>
          <Base.Portal>
            <Base.Backdrop
              data-slot="sidebar-backdrop"
              className={cn(
                "fixed inset-0 z-(--uui-z-overlay) min-h-dvh bg-uui-overlay transition-opacity duration-(--uui-duration) ease-uui",
                "data-starting-style:opacity-0 data-ending-style:opacity-0",
                // iOS: garante que o fundo cubra a área visível inteira.
                "supports-[-webkit-touch-callout:none]:absolute",
              )}
            />
            <Base.Popup
              data-slot="sidebar-drawer"
              className={cn(
                sidebarBase,
                "fixed inset-y-0 left-0 z-(--uui-z-modal) flex h-dvh w-[min(18rem,calc(100vw-3rem))] shadow-uui-lg",
                "pt-[max(var(--uui-space-2),env(safe-area-inset-top))] pb-[max(var(--uui-space-2),env(safe-area-inset-bottom))] pl-[max(var(--uui-space-2),env(safe-area-inset-left))]",
                "transition-transform duration-(--uui-duration) ease-uui data-starting-style:-translate-x-full data-ending-style:-translate-x-full",
                focusInset,
                className,
              )}
              aria-label={label}
            >
              <SidebarContext.Provider value={drawer}>{children}</SidebarContext.Provider>
              <Base.Close
                render={
                  <IconButton aria-label={shell.labels.closeMenu} size="sm" className="absolute top-[max(var(--uui-space-3),env(safe-area-inset-top))] right-2">
                    {icon("M6 6l12 12M18 6L6 18")}
                  </IconButton>
                }
              />
            </Base.Popup>
          </Base.Portal>
        </Base.Root>
      )}
    </>
  );
}

/** Topo do menu lateral: marca e nome da aplicação. Com o menu recolhido só o primeiro filho (a marca) fica visível. */
export function SidebarHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  const { collapsed, drawer } = useContext(SidebarContext);
  // No painel, deixa espaço para o botão de fechar.
  return <div data-slot="sidebar-header" className={cn(edgeClasses(collapsed), drawer && "pr-10", className)} {...props} />;
}

// Topo e rodapé. Um SVG solto (marca, avatar) ganha tamanho de ícone; um logo maior entra dentro de um link ou span.
// Recolhido, fica só o primeiro filho (a marca, o avatar); o resto continua para leitor de tela.
function edgeClasses(collapsed: boolean) {
  return cn(
    "flex min-h-uui-control flex-none items-center gap-2 overflow-hidden px-2 py-1 [&>svg]:size-6 [&>svg]:flex-none",
    collapsed && "md:justify-center md:px-0 md:*:not-first:sr-only",
  );
}

/** Rodapé do menu lateral: usuário, versão, ajuda. Com o menu recolhido só o primeiro filho (o avatar) fica visível. */
export function SidebarFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  const { collapsed } = useContext(SidebarContext);
  return <div data-slot="sidebar-footer" className={cn(edgeClasses(collapsed), "mt-auto border-t border-uui-border pt-2", className)} {...props} />;
}

export interface SidebarNavProps extends HTMLAttributes<HTMLElement> {
  /** Nome da navegação para leitor de tela. */
  label?: string;
  /** Um ou mais `SidebarGroup`. */
  children: ReactNode;
}

/** Navegação do menu lateral, com rolagem própria. */
export function SidebarNav({ label = "Navegação principal", className, ...props }: SidebarNavProps) {
  return (
    <nav
      data-slot="sidebar-nav"
      className={cn("flex min-h-0 flex-1 flex-col gap-4 overflow-x-hidden overflow-y-auto", className)}
      aria-label={label}
      {...props}
    />
  );
}

export interface SidebarGroupProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /** Título do grupo. Com o menu recolhido vira uma linha divisória, mas continua lido por leitor de tela. */
  label?: ReactNode;
  /** Os `SidebarItem` do grupo. */
  children: ReactNode;
}

/** Grupo de itens do menu, com título opcional. */
export function SidebarGroup({ label, className, children, ...props }: SidebarGroupProps) {
  const id = useId();
  const { collapsed } = useContext(SidebarContext);
  return (
    <div
      data-slot="sidebar-group"
      className={cn(
        // Recolhido, no lugar do título do grupo, uma linha separa os grupos.
        collapsed && "md:[[data-slot=sidebar-group]+&]:border-t md:[[data-slot=sidebar-group]+&]:border-uui-border md:[[data-slot=sidebar-group]+&]:pt-4",
        className,
      )}
      {...props}
    >
      {label && (
        <p
          data-slot="sidebar-group-label"
          className={cn("m-0 px-2 py-1 text-xs font-medium whitespace-nowrap text-uui-muted-foreground", collapsed && hideWhenCollapsed)}
          id={id}
        >
          {label}
        </p>
      )}
      <ul data-slot="sidebar-list" className="m-0 flex list-none flex-col gap-1 p-0" aria-labelledby={label ? id : undefined}>
        {children}
      </ul>
    </div>
  );
}

export interface SidebarItemProps extends Omit<useRender.ComponentProps<"a">, "ref"> {
  /** Ícone (SVG com `aria-hidden`). Sem ícone, o menu recolhido mostra a inicial do rótulo. */
  icon?: ReactNode;
  /** Marca a página atual com `aria-current="page"`. Quem decide é a aplicação (o roteador dela). */
  current?: boolean;
  /** Conteúdo no fim da linha: contador, selo. Some com o menu recolhido. */
  suffix?: ReactNode;
}

/**
 * Item do menu lateral. É um `<a>`; para o Link do roteador use `render`:
 * `<SidebarItem render={<Link to="/pessoas" />} icon={<Icone />} current>Pessoas</SidebarItem>`.
 */
export const SidebarItem = forwardRef<HTMLElement, SidebarItemProps>(function SidebarItem(
  { icon: itemIcon, current = false, suffix, render, className, children, onClick, ...props },
  ref,
) {
  const { collapsed, onNavigate } = useContext(SidebarContext);
  const text = typeof children === "string" ? children : undefined;
  const link = useRender({
    defaultTagName: "a",
    render,
    ref,
    props: {
      // Recolhido, o rótulo fica só para leitor de tela: o title dá a dica a quem usa mouse.
      title: collapsed ? text : undefined,
      ...props,
      className: cn(
        "relative box-border flex min-h-uui-control cursor-pointer items-center gap-3 rounded-uui-md px-3",
        "font-medium text-uui-foreground no-underline transition-colors duration-(--uui-duration-fast) ease-uui hover:bg-uui-accent",
        focusInset,
        // Página atual: fundo, peso e uma barra na lateral (não depende só de cor).
        "aria-[current=page]:bg-uui-accent aria-[current=page]:font-semibold aria-[current=page]:text-uui-accent-foreground",
        "aria-[current=page]:before:absolute aria-[current=page]:before:inset-y-2 aria-[current=page]:before:left-0 aria-[current=page]:before:w-[3px] aria-[current=page]:before:rounded-full aria-[current=page]:before:bg-uui-primary",
        collapsed && "md:justify-center md:p-0",
        className,
      ),
      "data-slot": "sidebar-item",
      "aria-current": current ? "page" : undefined,
      onClick: (event: MouseEvent<HTMLAnchorElement>) => {
        onClick?.(event);
        onNavigate?.();
      },
      children: (
        <>
          {(itemIcon || (collapsed && text)) && (
            <span
              data-slot="sidebar-item-icon"
              className="inline-flex size-5 flex-none items-center justify-center font-semibold uppercase [&_svg]:size-full"
              aria-hidden="true"
            >
              {itemIcon ?? text?.charAt(0)}
            </span>
          )}
          <span data-slot="sidebar-item-label" className={cn("min-w-0 flex-1 truncate", collapsed && hideWhenCollapsed)}>
            {children}
          </span>
          {suffix && (
            <>
              {" "}
              <span data-slot="sidebar-item-suffix" className={cn("flex-none text-xs text-uui-muted-foreground tabular-nums", collapsed && hideWhenCollapsed)}>
                {suffix}
              </span>
            </>
          )}
        </>
      ),
    },
  });
  return <li data-slot="sidebar-li">{link}</li>;
});

export interface TopbarProps extends HTMLAttributes<HTMLElement> {
  /** Lado direito da barra: busca, notificações, menu do usuário. */
  actions?: ReactNode;
  /** Lado esquerdo, depois dos botões de menu: título da área, trilha, seletor de contexto. */
  children?: ReactNode;
}

/**
 * Barra do topo (`<header>`). Dentro de um `AppShell` com menu lateral, mostra sozinha o botão que abre o
 * painel no celular e o que recolhe o menu no desktop. Fora do `AppShell` é só um cabeçalho com dois lados.
 */
export function Topbar({ actions, className, children, ...props }: TopbarProps) {
  const shell = useContext(ShellContext);
  return (
    <header
      data-slot="topbar"
      className={cn(
        "sticky top-0 z-(--uui-z-sticky) box-border flex min-h-[var(--uui-app-shell-topbar-height,3.5rem)] items-center gap-2",
        "px-4 py-2 pt-[max(var(--uui-space-2),env(safe-area-inset-top))]",
        "border-b border-uui-border bg-uui-background font-uui text-uui-foreground",
        className,
      )}
      {...props}
    >
      {shell?.hasSidebar && (
        <>
          <IconButton
            // Some no desktop, onde o menu lateral é fixo.
            className="-ml-2 flex-none md:hidden"
            aria-label={shell.labels.openMenu}
            aria-haspopup="dialog"
            aria-expanded={shell.mobileOpen}
            onClick={() => shell.setMobileOpen(true)}
          >
            {icon("M4 6h16M4 12h16M4 18h16")}
          </IconButton>
          <IconButton
            // Só no desktop.
            className="-ml-2 hidden flex-none md:inline-flex"
            aria-label={shell.collapsed ? shell.labels.expandSidebar : shell.labels.collapseSidebar}
            onClick={() => shell.setCollapsed(!shell.collapsed)}
          >
            {icon("M4 5h16v14H4zM9 5v14")}
          </IconButton>
        </>
      )}
      <div data-slot="topbar-content" className="flex min-w-0 flex-1 items-center gap-3 font-medium">
        {children}
      </div>
      {actions && (
        <div data-slot="topbar-actions" className="flex flex-none items-center gap-2">
          {actions}
        </div>
      )}
    </header>
  );
}
