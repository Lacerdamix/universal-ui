import { forwardRef, type HTMLAttributes, type TableHTMLAttributes, type TdHTMLAttributes, type ThHTMLAttributes } from "react";
import { cn } from "../utils/cn";

export interface TableProps extends TableHTMLAttributes<HTMLTableElement> {
  /** Nome da região rolável para leitor de tela. Use o assunto da tabela: "Pedidos", "Voluntários". */
  label: string;
  striped?: boolean;
  /** Mantém o cabeçalho visível ao rolar. Exige altura máxima no contêiner (`style={{ maxHeight }}` em `wrapperProps`). */
  stickyHeader?: boolean;
  wrapperProps?: HTMLAttributes<HTMLDivElement>;
}

/**
 * Tabela HTML semântica com rolagem horizontal própria: em telas estreitas a tabela rola, a página não.
 * A região rolável é focável para quem navega por teclado.
 */
export const Table = forwardRef<HTMLTableElement, TableProps>(function Table({ label, striped, stickyHeader, wrapperProps, className, ...props }, ref) {
  return (
    // biome-ignore lint/a11y/useSemanticElements: <section> mudaria o tipo de wrapperProps sem ganho; o papel é o mesmo
    <div
      data-slot="table-wrap"
      {...wrapperProps}
      className={cn(
        "relative w-full overflow-auto rounded-uui-lg border border-uui-border bg-uui-surface-elevated",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-uui-ring",
        wrapperProps?.className,
      )}
      role="region"
      aria-label={label}
      // biome-ignore lint/a11y/noNoninteractiveTabindex: região rolável precisa de foco por teclado (WCAG 2.1.1)
      tabIndex={0}
    >
      <table
        ref={ref}
        data-slot="table"
        data-striped={striped ? "" : undefined}
        data-sticky={stickyHeader ? "" : undefined}
        className={cn("group/table m-0 w-full border-collapse border-0 text-start font-uui text-sm leading-normal text-uui-foreground", className)}
        {...props}
      />
    </div>
  );
});

export function TableHeader({ className, ...props }: HTMLAttributes<HTMLTableSectionElement>) {
  return <thead data-slot="table-header" className={className} {...props} />;
}

export function TableBody({ className, ...props }: HTMLAttributes<HTMLTableSectionElement>) {
  return <tbody data-slot="table-body" className={cn("group/body", className)} {...props} />;
}

// Só as linhas do corpo ganham borda, hover, zebra e seleção; a linha do cabeçalho não.
const bodyRow = [
  "group-data-[slot=table-body]/body:border-b group-data-[slot=table-body]/body:border-uui-border group-data-[slot=table-body]/body:last:border-b-0",
  "group-data-[slot=table-body]/body:transition-colors group-data-[slot=table-body]/body:duration-(--uui-duration-fast)",
  "group-data-[slot=table-body]/body:hover:bg-uui-muted",
  "group-data-striped/table:group-data-[slot=table-body]/body:even:not-data-selected:bg-uui-surface",
  "data-selected:bg-uui-accent data-selected:hover:bg-uui-accent",
];

export function TableRow({ className, ...props }: HTMLAttributes<HTMLTableRowElement>) {
  return <tr data-slot="table-row" className={cn(bodyRow, className)} {...props} />;
}

// Números alinhados à direita e com algarismos de mesma largura: comparam-se melhor numa coluna.
const cell = "px-uui-cell-x py-uui-cell-y text-start align-middle data-[align=end]:text-end data-[align=end]:tabular-nums";

export interface TableHeadProps extends Omit<ThHTMLAttributes<HTMLTableCellElement>, "align"> {
  align?: "start" | "end";
}

/** Célula de cabeçalho. `scope="col"` por padrão. */
export function TableHead({ align, className, scope = "col", ...props }: TableHeadProps) {
  return (
    <th
      data-slot="table-head"
      data-align={align}
      scope={scope}
      className={cn(
        cell,
        "border-b border-uui-border bg-uui-surface text-xs font-semibold tracking-[0.02em] whitespace-nowrap text-uui-muted-foreground",
        "group-data-sticky/table:sticky group-data-sticky/table:top-0 group-data-sticky/table:z-1",
        className,
      )}
      {...props}
    />
  );
}

export interface TableCellProps extends Omit<TdHTMLAttributes<HTMLTableCellElement>, "align"> {
  /** Use `end` para números e valores, que se comparam melhor alinhados à direita. */
  align?: "start" | "end";
}

export function TableCell({ align, className, ...props }: TableCellProps) {
  return <td data-slot="table-cell" data-align={align} className={cn(cell, className)} {...props} />;
}
