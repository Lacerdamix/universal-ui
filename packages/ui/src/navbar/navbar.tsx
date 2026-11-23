"use client";

import { useRender } from "@base-ui/react/use-render";
import { createContext, forwardRef, type HTMLAttributes, type MouseEvent, type ReactNode, useContext, useId, useRef, useState } from "react";
import { IconButton } from "../button/button";
import { cn } from "../utils/cn";

// Fecha o menu do celular quando um link é escolhido.
const NavbarContext = createContext<(() => void) | null>(null);

export interface NavbarProps extends HTMLAttributes<HTMLElement> {
  /** Logo ou nome do site. Em geral um link para a página inicial. */
  logo?: ReactNode;
  /** Ação principal (ex.: "Entrar", "Fale conosco"). No celular fica dentro do menu, abaixo dos links. */
  action?: ReactNode;
  /** Nome da navegação para leitor de tela. */
  label?: string;
  /** Nome do botão que abre e fecha o menu no celular. */
  menuLabel?: string;
  /** Mantém a barra presa no topo ao rolar a página. */
  sticky?: boolean;
  /** Os `NavbarLink`. */
  children?: ReactNode;
}

/**
 * Barra de site institucional: logo, links e ação. No celular os links e a ação ficam atrás de um
 * botão de menu (aria-expanded); Esc fecha e devolve o foco ao botão.
 */
export function Navbar({
  logo,
  action,
  label = "Navegação principal",
  menuLabel = "Menu",
  sticky = false,
  className,
  children,
  onKeyDown,
  ...props
}: NavbarProps) {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: o header só escuta Esc vindo dos filhos para fechar o menu
    <header
      data-slot="navbar"
      className={cn(
        "box-border border-b border-uui-border bg-uui-background font-uui text-uui-foreground",
        sticky && "sticky top-0 z-(--uui-z-sticky)",
        className,
      )}
      data-open={open ? "" : undefined}
      data-sticky={sticky ? "" : undefined}
      {...props}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggleRef.current?.focus();
        }
      }}
    >
      {/* Celular primeiro: logo e botão na barra; links e ação descem para o menu quando aberto. */}
      <div
        data-slot="navbar-bar"
        className={cn(
          "mx-auto box-border flex min-h-[calc(var(--uui-control-height)+var(--uui-space-4))] max-w-7xl flex-wrap items-center justify-between gap-x-4 md:flex-nowrap",
          "py-2 pr-[max(var(--uui-space-4),env(safe-area-inset-right))] pl-[max(var(--uui-space-4),env(safe-area-inset-left))]",
        )}
      >
        {logo && (
          <div
            data-slot="navbar-logo"
            className={cn(
              "flex min-w-0 items-center font-uui-display text-lg font-uui-heading",
              "[&_a]:rounded-uui-sm [&_a]:text-inherit [&_a]:no-underline",
              "[&_a]:focus-visible:outline-2 [&_a]:focus-visible:outline-offset-2 [&_a]:focus-visible:outline-uui-ring",
            )}
          >
            {logo}
          </div>
        )}
        <IconButton ref={toggleRef} className="md:hidden" aria-label={menuLabel} aria-expanded={open} aria-controls={menuId} onClick={() => setOpen(!open)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </IconButton>
        <div
          data-slot="navbar-menu"
          className={cn(
            "hidden flex-[1_1_100%] flex-col gap-3 pt-2 pb-3",
            open && "flex",
            "md:flex md:min-w-0 md:flex-1 md:flex-row md:items-center md:justify-between md:gap-4 md:p-0",
          )}
          id={menuId}
        >
          <nav data-slot="navbar-nav" aria-label={label}>
            <ul data-slot="navbar-list" className="m-0 flex list-none flex-col gap-1 p-0 md:flex-row md:flex-wrap">
              <NavbarContext.Provider value={() => setOpen(false)}>{children}</NavbarContext.Provider>
            </ul>
          </nav>
          {action && (
            <div data-slot="navbar-action" className="flex flex-col md:ml-auto md:flex-none md:flex-row">
              {action}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export interface NavbarLinkProps extends Omit<useRender.ComponentProps<"a">, "ref"> {
  /** Marca a página atual com `aria-current="page"`. */
  current?: boolean;
}

/**
 * Link da barra. É um `<a>`; para o Link do roteador use `render`:
 * `<NavbarLink render={<Link href="/sobre" />}>Sobre</NavbarLink>`.
 */
export const NavbarLink = forwardRef<HTMLElement, NavbarLinkProps>(function NavbarLink({ current = false, render, className, onClick, ...props }, ref) {
  const close = useContext(NavbarContext);
  const link = useRender({
    defaultTagName: "a",
    render,
    ref,
    props: {
      ...props,
      className: cn(
        // Alvo de toque de 44px no celular.
        "box-border flex min-h-11 items-center rounded-uui-md px-3 text-base font-medium text-uui-muted-foreground no-underline",
        "md:min-h-uui-control-sm md:text-sm",
        "hover:bg-uui-accent hover:text-uui-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-uui-ring",
        // Página atual: cor, peso e sublinhado (não depende só de cor).
        "aria-[current=page]:font-semibold aria-[current=page]:text-uui-foreground aria-[current=page]:underline aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-[0.4em]",
        className,
      ),
      "data-slot": "navbar-link",
      "aria-current": current ? "page" : undefined,
      onClick: (event: MouseEvent<HTMLAnchorElement>) => {
        onClick?.(event);
        close?.();
      },
    },
  });
  return <li data-slot="navbar-li">{link}</li>;
});
