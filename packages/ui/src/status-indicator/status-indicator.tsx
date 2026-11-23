import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../utils/cn";

type Status = "active" | "pending" | "inactive" | "error";

const LABELS: Record<Status, string> = { active: "Ativo", pending: "Pendente", inactive: "Inativo", error: "Erro" };

/** Uma forma por estado (cheio, meio cheio, vazado, losango): dá para distinguir sem enxergar a cor. */
const SHAPES: Record<Status, ReactNode> = {
  active: <circle cx="6" cy="6" r="5" fill="currentColor" stroke="none" />,
  pending: (
    <>
      <circle cx="6" cy="6" r="4.25" />
      <path d="M6 1.75a4.25 4.25 0 010 8.5z" fill="currentColor" stroke="none" />
    </>
  ),
  inactive: <circle cx="6" cy="6" r="4.25" />,
  error: <path d="M6 .5L11.5 6 6 11.5.5 6z" fill="currentColor" stroke="none" />,
};

const COLORS: Record<Status, string> = {
  active: "text-uui-success",
  pending: "text-uui-warning",
  inactive: "text-uui-muted-foreground",
  error: "text-uui-error",
};

export interface StatusIndicatorProps extends HTMLAttributes<HTMLSpanElement> {
  /** Estado mostrado. Define a forma e a cor do ponto. */
  status: Status;
  /** Texto do estado. Padrão: "Ativo", "Pendente", "Inativo" ou "Erro". */
  children?: ReactNode;
}

/** Ponto e texto para a situação de um registro. O texto está sempre visível; o ponto é decorativo. */
export function StatusIndicator({ status, className, children, ...props }: StatusIndicatorProps) {
  return (
    <span
      data-slot="status-indicator"
      className={cn("inline-flex items-center gap-2 whitespace-nowrap font-uui text-sm leading-normal text-uui-foreground", className)}
      data-status={status}
      {...props}
    >
      <svg
        data-slot="status-indicator-dot"
        className={cn("size-3 flex-none", COLORS[status])}
        viewBox="0 0 12 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        aria-hidden="true"
      >
        {SHAPES[status]}
      </svg>
      {children ?? LABELS[status]}
    </span>
  );
}
