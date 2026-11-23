"use client";

import { useRender } from "@base-ui/react/use-render";
import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { cn } from "../utils/cn";

export interface BottomNavigationProps extends HTMLAttributes<HTMLElement> {
  /** Nome da navegação para leitor de tela. */
  label?: string;
  /**
   * `fixed` prende a barra na base da tela (reserve espaço no fim do conteúdo com
   * `padding-bottom: var(--uui-bottom-navigation-height)`). `static` deixa no fluxo, para quem já tem o layout.
   */
  position?: "fixed" | "static";
  /** De 3 a 5 `BottomNavigationItem`: os destinos principais da aplicação. */
  children: ReactNode;
}

/** Barra inferior de navegação para aplicação no celular. Respeita a área segura do aparelho (safe-area). */
export function BottomNavigation({ label = "Navegação principal", position = "fixed", className, children, ...props }: BottomNavigationProps) {
  return (
    <nav
      data-slot="bottom-navigation"
      className={cn(
        // A área segura cobre o indicador de início do iPhone e os cantos em paisagem.
        "box-border pt-0 pr-[env(safe-area-inset-right)] pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)]",
        "border-t border-uui-border bg-uui-surface-elevated font-uui text-uui-muted-foreground",
        position === "fixed" && "fixed inset-x-0 bottom-0 z-(--uui-z-sticky)",
        className,
      )}
      aria-label={label}
      data-position={position}
      {...props}
    >
      <ul data-slot="bottom-navigation-list" className="m-0 flex h-(--uui-bottom-navigation-height) list-none p-0">
        {children}
      </ul>
    </nav>
  );
}

export interface BottomNavigationItemProps extends Omit<useRender.ComponentProps<"a">, "ref"> {
  /** Ícone do destino (SVG com `aria-hidden`). */
  icon: ReactNode;
  /** Marca o destino atual com `aria-current="page"`. */
  current?: boolean;
  /** Selo sobre o ícone: contador de pendências. Entra no nome lido pelo leitor de tela. */
  badge?: ReactNode;
}

/**
 * Destino da barra inferior. É um `<a>`; para o Link do roteador use `render`:
 * `<BottomNavigationItem render={<Link to="/agenda" />} icon={<Icone />}>Agenda</BottomNavigationItem>`.
 */
export const BottomNavigationItem = forwardRef<HTMLElement, BottomNavigationItemProps>(function BottomNavigationItem(
  { icon, current = false, badge, render, className, children, ...props },
  ref,
) {
  const link = useRender({
    defaultTagName: "a",
    render,
    ref,
    props: {
      ...props,
      className: cn(
        "relative flex min-w-0 flex-1 flex-col items-center justify-center gap-1 px-1",
        "text-xs leading-none font-medium text-inherit no-underline [-webkit-tap-highlight-color:transparent]",
        "hover:text-uui-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-uui-ring",
        // Destino atual: cor, peso e uma barra no topo (não depende só de cor).
        "aria-[current=page]:font-semibold aria-[current=page]:text-uui-foreground",
        "aria-[current=page]:before:absolute aria-[current=page]:before:top-0 aria-[current=page]:before:left-1/4 aria-[current=page]:before:h-[3px] aria-[current=page]:before:w-1/2 aria-[current=page]:before:rounded-b-full aria-[current=page]:before:bg-uui-primary",
        className,
      ),
      "data-slot": "bottom-navigation-item",
      "aria-current": current ? "page" : undefined,
      children: (
        <>
          <span data-slot="bottom-navigation-icon" className="inline-flex [&_svg]:block [&_svg]:size-6" aria-hidden="true">
            {icon}
          </span>
          <span data-slot="bottom-navigation-label" className="max-w-full truncate">
            {children}
          </span>
          {/* Depois do rótulo para ser lido como "Avisos 3"; o CSS o põe sobre o ícone. */}
          {badge != null && (
            <>
              {" "}
              <span
                data-slot="bottom-navigation-badge"
                className={cn(
                  "absolute top-1 left-[calc(50%+var(--uui-space-1))] box-border min-w-4 rounded-full px-1 py-0.5",
                  "bg-uui-error text-center text-[0.625rem] font-semibold text-uui-error-foreground tabular-nums",
                )}
              >
                {badge}
              </span>
            </>
          )}
        </>
      ),
    },
  });
  return (
    <li data-slot="bottom-navigation-li" className="flex min-w-0 flex-1">
      {link}
    </li>
  );
});
