import type { HTMLAttributes } from "react";
import { cn } from "../utils/cn";

const sizes = { sm: "size-4", md: "size-5", lg: "size-8" } as const;

export interface SpinnerProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
  size?: "sm" | "md" | "lg";
  /** Texto lido pelo leitor de tela. Não aparece na tela. */
  label?: string;
}

/**
 * Indicador de carregamento sem prazo conhecido. É um `role="status"` com o rótulo só para leitor de tela.
 * Ao lado de um texto visível que já diz "Carregando", passe `aria-hidden="true"`.
 */
export function Spinner({ size = "md", label = "Carregando", className, ...props }: SpinnerProps) {
  return (
    <span
      role="status"
      data-slot="spinner"
      className={cn("relative inline-flex flex-none align-middle text-uui-foreground", sizes[size], className)}
      data-size={size}
      {...props}
    >
      <span
        data-slot="spinner-ring"
        className={cn(
          "box-border size-full rounded-full border-2 border-solid border-current border-r-transparent",
          "animate-spin motion-reduce:animate-none",
          size === "lg" && "border-3",
        )}
        aria-hidden="true"
      />
      <span className="sr-only">{label}</span>
    </span>
  );
}
