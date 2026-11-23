import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../utils/cn";

const row = "flex flex-wrap items-start justify-between gap-x-uui-gap gap-y-3";
const textClass = "flex min-w-0 flex-[1_1_16rem] flex-col gap-1";
const descriptionClass = "m-0 text-sm leading-normal text-uui-muted-foreground";
// Espaço estreito: as ações ocupam a linha de baixo inteira.
const actionsClass = "flex flex-wrap items-center gap-2 @max-[30rem]:flex-[1_1_100%]";
const titleClass = "m-0 font-uui-display leading-tight font-uui-heading wrap-anywhere";

type Heading = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

export interface PageHeaderProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** Título da página. */
  title: ReactNode;
  /** Texto curto abaixo do título. */
  description?: ReactNode;
  /** Trilha de navegação, acima do título. Em geral um `<Breadcrumbs>`. */
  breadcrumbs?: ReactNode;
  /** Ações da página (botões). No celular descem para a linha de baixo e podem quebrar. */
  actions?: ReactNode;
  /** Nível do título. Uma página tem um único `h1`. */
  as?: Heading;
  /** Conteúdo extra abaixo do cabeçalho: abas, filtros, resumo. */
  children?: ReactNode;
}

/** Cabeçalho de página: trilha, título, descrição e ações. */
export function PageHeader({ title, description, breadcrumbs, actions, as: Tag = "h1", className, children, ...props }: PageHeaderProps) {
  return (
    <div data-slot="page-header" className={cn("@container flex min-w-0 flex-col gap-3 font-uui text-uui-foreground", className)} {...props}>
      {breadcrumbs && <div data-slot="page-header-breadcrumbs">{breadcrumbs}</div>}
      <div data-slot="page-header-row" className={row}>
        <div data-slot="page-header-text" className={textClass}>
          <Tag data-slot="page-header-title" className={cn("text-2xl @max-[30rem]:text-xl", titleClass)}>
            {title}
          </Tag>
          {description && (
            <p data-slot="page-header-description" className={descriptionClass}>
              {description}
            </p>
          )}
        </div>
        {actions && (
          <div data-slot="page-header-actions" className={actionsClass}>
            {actions}
          </div>
        )}
      </div>
      {children}
    </div>
  );
}

export interface SectionHeaderProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** Título da seção. */
  title: ReactNode;
  description?: ReactNode;
  /** Ações da seção, à direita do título. No celular descem para a linha de baixo. */
  actions?: ReactNode;
  /** Nível do título dentro da página. */
  as?: Heading;
}

/** Cabeçalho de uma seção dentro da página: título menor, descrição e ações. */
export function SectionHeader({ title, description, actions, as: Tag = "h2", className, ...props }: SectionHeaderProps) {
  return (
    <div data-slot="section-header" className={cn("@container min-w-0 font-uui text-uui-foreground", row, className)} {...props}>
      <div data-slot="section-header-text" className={textClass}>
        <Tag data-slot="section-header-title" className={cn("text-lg", titleClass)}>
          {title}
        </Tag>
        {description && (
          <p data-slot="section-header-description" className={descriptionClass}>
            {description}
          </p>
        )}
      </div>
      {actions && (
        <div data-slot="section-header-actions" className={actionsClass}>
          {actions}
        </div>
      )}
    </div>
  );
}
