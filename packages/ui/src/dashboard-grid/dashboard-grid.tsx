"use client";

import { type CSSProperties, createContext, type HTMLAttributes, useContext } from "react";
import { cn } from "../utils/cn";

const ColumnsContext = createContext(4);

export interface DashboardGridProps extends HTMLAttributes<HTMLDivElement> {
  /** Colunas quando há espaço (contêiner a partir de 60rem). Abaixo disso a grade cai sozinha para 2 e, no celular, 1. */
  columns?: number;
}

/**
 * Grade responsiva de cartões. As colunas dependem da largura do contêiner (não da tela), então a mesma grade
 * funciona na página inteira ou dentro de um painel estreito. Os filhos são `DashboardGridItem`.
 */
export function DashboardGrid({ columns = 4, className, style, children, ...props }: DashboardGridProps) {
  return (
    <div
      data-slot="dashboard-grid"
      className={cn("@container min-w-0", className)}
      style={{ "--uui-dashboard-grid-columns": columns, ...style } as CSSProperties}
      {...props}
    >
      {/* Celular primeiro: uma coluna; 2 a partir de 30rem de contêiner; `columns` a partir de 60rem. */}
      <div
        data-slot="dashboard-grid-track"
        className="grid grid-cols-[minmax(0,1fr)] gap-uui-gap @[30rem]:grid-cols-2 @[60rem]:grid-cols-[repeat(var(--uui-dashboard-grid-columns,4),minmax(0,1fr))]"
      >
        <ColumnsContext.Provider value={columns}>{children}</ColumnsContext.Provider>
      </div>
    </div>
  );
}

export interface DashboardGridItemProps extends HTMLAttributes<HTMLDivElement> {
  /** Quantas colunas o item ocupa na grade cheia. `full` ocupa a linha inteira. Com 2 colunas, qualquer valor acima de 1 ocupa a linha inteira. */
  colSpan?: number | "full";
  /** Quantas linhas o item ocupa (a partir de 2 colunas). */
  rowSpan?: number;
}

/** Célula da grade. Em geral envolve um cartão: `<DashboardGridItem colSpan={2}><StatCard /></DashboardGridItem>`. */
export function DashboardGridItem({ colSpan = 1, rowSpan = 1, className, style, ...props }: DashboardGridItemProps) {
  const columns = useContext(ColumnsContext);
  // Um span maior que a grade criaria colunas extras e estouraria a largura.
  const span = colSpan === "full" || colSpan >= columns ? "full" : Math.max(1, colSpan);
  return (
    <div
      data-slot="dashboard-grid-item"
      className={cn(
        // O cartão de dentro estica para as linhas da grade ficarem alinhadas.
        "min-w-0 *:box-border *:h-full @[30rem]:row-span-[var(--uui-dashboard-grid-row-span,1)]",
        // Com duas colunas, quem pede mais de uma ocupa a linha inteira; com a grade cheia, ocupa o que pediu.
        span !== 1 && "@[30rem]:col-span-full",
        typeof span === "number" && span > 1 && "@[60rem]:col-span-[var(--uui-dashboard-grid-col-span,1)]",
        className,
      )}
      data-col-span={span}
      style={{ "--uui-dashboard-grid-col-span": span === "full" ? undefined : span, "--uui-dashboard-grid-row-span": rowSpan, ...style } as CSSProperties}
      {...props}
    />
  );
}
