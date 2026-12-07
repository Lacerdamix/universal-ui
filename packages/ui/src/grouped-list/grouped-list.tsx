"use client";

import { useRender } from "@base-ui/react/use-render";
import { forwardRef, type HTMLAttributes, type ReactNode, useId } from "react";
import { cn } from "../utils/cn";

export interface GroupedListProps extends HTMLAttributes<HTMLDivElement> {
  /** Um ou mais `GroupedListSection`. */
  children: ReactNode;
}

/**
 * Lista agrupada de navegação, como os Ajustes do celular: seções com título e linhas tocáveis que abrem outra tela.
 * Serve de menu no celular, no lugar do menu lateral. Não decide o que aparece: quem monta passa só os itens permitidos.
 */
export function GroupedList({ className, children, ...props }: GroupedListProps) {
  return (
    <div data-slot="grouped-list" className={cn("grid gap-6 font-uui text-uui-foreground", className)} {...props}>
      {children}
    </div>
  );
}

export interface GroupedListSectionProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** Título curto da seção, lido como nome do grupo. */
  title?: ReactNode;
  /** Nota abaixo da seção (ex.: o que fica só no computador). */
  footer?: ReactNode;
  /** Nível do título para leitor de tela. Padrão 2. */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  /** `GroupedListItem`. */
  children: ReactNode;
}

/** Seção da lista: título acima, linhas num cartão e nota opcional embaixo. */
export function GroupedListSection({ title, footer, headingLevel = 2, className, children, ...props }: GroupedListSectionProps) {
  const id = useId();
  const Heading = `h${headingLevel}` as const;
  return (
    <section data-slot="grouped-list-section" aria-labelledby={title != null ? id : undefined} className={cn("grid gap-2", className)} {...props}>
      {title != null && (
        <Heading id={id} data-slot="grouped-list-title" className="m-0 px-1 text-xs font-semibold tracking-wide text-uui-muted-foreground uppercase">
          {title}
        </Heading>
      )}
      <ul data-slot="grouped-list-items" className="m-0 list-none overflow-hidden rounded-uui-lg border border-uui-border bg-uui-surface p-0 shadow-uui-sm">
        {children}
      </ul>
      {footer != null && (
        <p data-slot="grouped-list-footer" className="m-0 px-1 text-sm text-uui-muted-foreground">
          {footer}
        </p>
      )}
    </section>
  );
}

export interface GroupedListItemProps extends Omit<useRender.ComponentProps<"button">, "ref"> {
  /** Ícone à esquerda (SVG com `aria-hidden`), num quadrado na cor de destaque do tema. */
  icon?: ReactNode;
  /** Texto de apoio abaixo do nome. */
  description?: ReactNode;
  /** Conteúdo à direita, antes da seta: contador, selo ou um valor curto. Entra no nome lido. */
  meta?: ReactNode;
  /** Mostra a seta "abre outra tela". Padrão true. */
  chevron?: boolean;
}

/**
 * Linha da lista. É um `<button>`; para link use `render`: `<GroupedListItem render={<Link to="/salas" />}>Salas</GroupedListItem>`.
 * Link com `disabled` vira `<a role="link" aria-disabled="true">` sem `href`, fora da ordem do Tab e sem clique: não navega.
 * Área de toque de no mínimo 56 px de altura.
 */
// Padrão de link desabilitado (WAI-ARIA): `<a>` sem href, com role="link" e aria-disabled. O texto entra pelo useRender.
// biome-ignore lint/a11y/useValidAnchor: link desabilitado de propósito, sem destino
// biome-ignore lint/a11y/useAnchorContent: o conteúdo é colocado pelo useRender
const DEAD_LINK = <a role="link" aria-disabled="true" />;

export const GroupedListItem = forwardRef<HTMLElement, GroupedListItemProps>(function GroupedListItem(
  { icon, description, meta, chevron = true, render, disabled, onClick, className, children, ...props },
  ref,
) {
  // Link não tem `disabled` no HTML: o elemento do app (com href ou `to`) sai e entra um link morto, anunciado como indisponível.
  const deadLink = render != null && disabled === true;
  const row = useRender({
    defaultTagName: "button",
    render: deadLink ? DEAD_LINK : render,
    ref,
    props: {
      ...(render == null ? { type: "button" as const, disabled, onClick } : deadLink ? {} : { onClick }),
      ...props,
      "data-slot": "grouped-list-item",
      className: cn(
        "m-0 box-border flex min-h-14 w-full cursor-pointer items-center gap-3 border-0 bg-transparent px-4 py-2 text-left",
        "font-[inherit] text-uui-foreground no-underline [-webkit-tap-highlight-color:transparent]",
        "transition-colors duration-(--uui-duration) ease-uui hover:bg-uui-muted active:bg-uui-muted",
        "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-uui-ring",
        "disabled:cursor-not-allowed disabled:opacity-50 aria-disabled:cursor-not-allowed aria-disabled:opacity-50",
        className,
      ),
      children: (
        <>
          {icon != null && (
            <span
              aria-hidden="true"
              data-slot="grouped-list-icon"
              className="grid size-8 flex-none place-items-center rounded-uui-md bg-uui-accent text-uui-primary [&_svg]:size-4"
            >
              {icon}
            </span>
          )}
          <span className="grid min-w-0 flex-1 gap-0.5">
            <span data-slot="grouped-list-label" className="text-[0.9375rem] font-medium leading-snug">
              {children}
            </span>
            {description != null && (
              <span data-slot="grouped-list-description" className="text-sm text-uui-muted-foreground">
                {description}
              </span>
            )}
          </span>
          {meta != null && (
            <>
              {" "}
              <span data-slot="grouped-list-meta" className="flex-none text-sm text-uui-muted-foreground">
                {meta}
              </span>
            </>
          )}
          {chevron && (
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-4 flex-none text-uui-muted-foreground"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          )}
        </>
      ),
    },
  });
  return (
    <li data-slot="grouped-list-li" className="border-b border-uui-border last:border-b-0">
      {row}
    </li>
  );
});
