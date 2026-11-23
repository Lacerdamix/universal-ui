import type { HTMLAttributes } from "react";
import { cn } from "../utils/cn";

/** Páginas a mostrar: primeira, última, a atual com `siblings` vizinhas de cada lado, e "…" nos saltos. */
export function pageRange(page: number, pageCount: number, siblings = 1): Array<number | "…"> {
  // Poucas páginas cabem inteiras: reticências só entram quando economizam espaço de verdade.
  if (pageCount <= siblings * 2 + 5) return Array.from({ length: pageCount }, (_, i) => i + 1);
  const keep = new Set([1, pageCount]);
  for (let p = page - siblings; p <= page + siblings; p++) if (p >= 1 && p <= pageCount) keep.add(p);
  const sorted = [...keep].sort((a, b) => a - b);
  const out: Array<number | "…"> = [];
  for (const p of sorted) {
    const prev = out[out.length - 1];
    if (typeof prev === "number" && p - prev === 2)
      out.push(prev + 1); // um salto de 1 página não vira "…"
    else if (typeof prev === "number" && p - prev > 2) out.push("…");
    out.push(p);
  }
  return out;
}

const item = cn(
  "box-border inline-flex h-uui-control-sm min-w-uui-control-sm cursor-pointer items-center justify-center rounded-uui-md border border-transparent bg-transparent px-2",
  "font-uui text-sm text-uui-foreground tabular-nums [&_svg]:size-4",
  "hover:not-disabled:not-aria-[current]:bg-uui-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-uui-ring",
  "aria-[current=page]:border-uui-input aria-[current=page]:bg-uui-surface-elevated aria-[current=page]:font-semibold",
  "disabled:cursor-not-allowed disabled:opacity-40",
  // No celular: só anterior, página atual e próxima.
  "max-[480px]:not-aria-[current]:not-first:not-last:hidden",
);

export interface PaginationLabels {
  nav: string;
  previous: string;
  next: string;
  page: (page: number) => string;
}

const defaultLabels: PaginationLabels = {
  nav: "Paginação",
  previous: "Página anterior",
  next: "Próxima página",
  page: (page) => `Página ${page}`,
};

export interface PaginationProps extends Omit<HTMLAttributes<HTMLElement>, "onChange"> {
  /** Página atual, começando em 1. */
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  /** Quantas páginas vizinhas mostrar de cada lado da atual. */
  siblings?: number;
  labels?: Partial<PaginationLabels>;
}

/** Navegação entre páginas. No celular mostra só anterior, página atual e próxima. */
export function Pagination({ page, pageCount, onPageChange, siblings = 1, labels, className, ...props }: PaginationProps) {
  const t = { ...defaultLabels, ...labels };
  if (pageCount <= 1) return null;
  return (
    <nav data-slot="pagination" className={cn("flex items-center gap-1 font-uui", className)} aria-label={t.nav} {...props}>
      <button type="button" className={item} aria-label={t.previous} disabled={page <= 1} onClick={() => onPageChange(page - 1)}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M15 6l-6 6 6 6" />
        </svg>
      </button>
      {pageRange(page, pageCount, siblings).map((p, i) =>
        p === "…" ? (
          // biome-ignore lint/suspicious/noArrayIndexKey: as reticências não têm identidade própria
          <span key={`gap-${i}`} className="min-w-6 text-center text-uui-muted-foreground max-[480px]:hidden" aria-hidden="true">
            …
          </span>
        ) : (
          <button key={p} type="button" className={item} aria-label={t.page(p)} aria-current={p === page ? "page" : undefined} onClick={() => onPageChange(p)}>
            {p}
          </button>
        ),
      )}
      <button type="button" className={item} aria-label={t.next} disabled={page >= pageCount} onClick={() => onPageChange(page + 1)}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 6l6 6-6 6" />
        </svg>
      </button>
    </nav>
  );
}
