"use client";

import { useRender } from "@base-ui/react/use-render";
import { Children, forwardRef, type HTMLAttributes, type ReactNode, useEffect, useRef, useState } from "react";
import { cn } from "../utils/cn";

export interface BreadcrumbsProps extends HTMLAttributes<HTMLElement> {
  /** Nome da navegação para leitor de tela. */
  label?: string;
  /** Nome do botão "…" que aparece em telas estreitas e revela os itens do meio. */
  expandLabel?: string;
  /** Separador entre os itens. O padrão é uma seta. */
  separator?: ReactNode;
  /** Um `BreadcrumbItem` por nível, do mais geral ao atual. */
  children: ReactNode;
}

const chevron = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M9 6l6 6-6 6" />
  </svg>
);

/**
 * Trilha de navegação. Com quatro itens ou mais, os do meio viram um botão "…" quando o espaço é estreito
 * (largura do contêiner, não da tela); o botão revela o caminho inteiro.
 */
export function Breadcrumbs({
  label = "Trilha de navegação",
  expandLabel = "Mostrar caminho completo",
  separator = chevron,
  className,
  children,
  ...props
}: BreadcrumbsProps) {
  const items = Children.toArray(children);
  const [expanded, setExpanded] = useState(false);
  const listRef = useRef<HTMLOListElement>(null);
  const justExpanded = useRef(false);
  // Sempre ficam o primeiro e os dois últimos; o resto é "meio".
  const isMiddle = (index: number) => items.length >= 4 && index > 0 && index < items.length - 2;

  // O botão "…" some ao expandir: o foco vai para o primeiro item revelado em vez de se perder.
  useEffect(() => {
    if (!expanded || !justExpanded.current) return;
    justExpanded.current = false;
    listRef.current?.querySelector<HTMLElement>("[data-middle] :is(a, button)")?.focus();
  }, [expanded]);

  const sep = (
    <span data-slot="breadcrumbs-separator" className="inline-flex flex-none text-uui-muted-foreground [&_svg]:size-4" aria-hidden="true">
      {separator}
    </span>
  );

  return (
    <nav
      data-slot="breadcrumbs"
      className={cn("@container min-w-0 font-uui text-sm leading-tight", className)}
      aria-label={label}
      data-expanded={expanded ? "" : undefined}
      {...props}
    >
      <ol ref={listRef} data-slot="breadcrumbs-list" className="m-0 flex list-none flex-wrap items-center gap-1 p-0">
        {items.map((item, index) => (
          <li
            // biome-ignore lint/suspicious/noArrayIndexKey: a trilha é posicional
            key={index}
            data-slot="breadcrumbs-li"
            // Em contêiner estreito os itens do meio somem até alguém pedir o caminho inteiro.
            className={cn("inline-flex min-w-0 items-center gap-1", isMiddle(index) && !expanded && "@max-[30rem]:hidden")}
            data-middle={isMiddle(index) ? "" : undefined}
          >
            {index > 0 && sep}
            {item}
            {index === 0 && items.length >= 4 && !expanded && (
              // O "…" só existe em espaço estreito.
              <span data-slot="breadcrumbs-collapsed" className="hidden items-center gap-1 @max-[30rem]:inline-flex">
                {sep}
                <button
                  type="button"
                  data-slot="breadcrumbs-expand"
                  className={cn(
                    "h-6 min-w-6 cursor-pointer rounded-uui-sm border-0 bg-transparent px-1 text-uui-muted-foreground [font:inherit]",
                    "hover:bg-uui-accent hover:text-uui-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-uui-ring",
                  )}
                  aria-label={expandLabel}
                  onClick={() => {
                    justExpanded.current = true;
                    setExpanded(true);
                  }}
                >
                  …
                </button>
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export interface BreadcrumbItemProps extends Omit<useRender.ComponentProps<"a">, "ref"> {
  /** Marca a página atual (em geral o último item). Sem `href` nem `render`, vira texto em vez de link. */
  current?: boolean;
}

/**
 * Um nível da trilha. É um `<a>`; para o Link do roteador use `render`:
 * `<BreadcrumbItem render={<Link to="/pessoas" />}>Pessoas</BreadcrumbItem>`.
 */
export const BreadcrumbItem = forwardRef<HTMLElement, BreadcrumbItemProps>(function BreadcrumbItem({ current = false, render, className, ...props }, ref) {
  const asText = current && !render && props.href === undefined;
  return useRender({
    defaultTagName: asText ? "span" : "a",
    render,
    ref,
    props: {
      ...props,
      className: cn(
        // Alvo de toque de 24px sem aumentar a linha.
        "inline-block max-w-64 overflow-hidden rounded-uui-sm py-1 text-ellipsis whitespace-nowrap text-uui-muted-foreground no-underline @max-[30rem]:max-w-40",
        "[a&]:hover:text-uui-foreground [a&]:hover:underline [a&]:hover:underline-offset-[0.2em]",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-uui-ring",
        "aria-[current=page]:font-medium aria-[current=page]:text-uui-foreground",
        className,
      ),
      "data-slot": "breadcrumbs-item",
      "aria-current": current ? "page" : undefined,
    },
  });
});
