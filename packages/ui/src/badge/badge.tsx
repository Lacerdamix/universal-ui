import { cva } from "class-variance-authority";
import type { HTMLAttributes } from "react";
import { cn } from "../utils/cn";

const badgeVariants = cva(
  [
    "box-border inline-flex min-h-5 items-center gap-1 px-2 whitespace-nowrap",
    "rounded-full border border-transparent bg-uui-muted text-uui-foreground",
    "font-uui text-xs leading-tight font-medium",
  ],
  {
    variants: {
      variant: {
        neutral: "border-uui-border",
        primary: "bg-uui-primary text-uui-primary-foreground",
        success: "bg-uui-success-subtle text-uui-success",
        warning: "bg-uui-warning-subtle text-uui-warning",
        error: "bg-uui-error-subtle text-uui-error",
        info: "bg-uui-info-subtle text-uui-info",
      },
    },
  },
);

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** Tom do selo. A cor reforça o texto, nunca o substitui. */
  variant?: "neutral" | "primary" | "success" | "warning" | "error" | "info";
  /** Mostra um ponto antes do texto. */
  dot?: boolean;
}

/** Selo curto para contagem, categoria ou situação. Não é interativo: para remover ou selecionar use `Chip`. */
export function Badge({ variant = "neutral", dot = false, className, children, ...props }: BadgeProps) {
  return (
    <span data-slot="badge" className={cn(badgeVariants({ variant }), className)} data-variant={variant} {...props}>
      {dot && <span data-slot="badge-dot" className="size-2 flex-none rounded-full bg-current" aria-hidden="true" />}
      {children}
    </span>
  );
}
