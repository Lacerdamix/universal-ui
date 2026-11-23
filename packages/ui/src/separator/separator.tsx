import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../utils/cn";

const base = "m-0 box-border w-full flex-none border-0 font-uui text-xs leading-tight text-uui-muted-foreground";

export interface SeparatorProps extends Omit<HTMLAttributes<HTMLElement>, "children"> {
  orientation?: "horizontal" | "vertical";
  /** Texto no meio da linha, como "ou". */
  label?: ReactNode;
}

/**
 * Linha que separa conteúdos. Sem rótulo é um `<hr>` nativo; com rótulo é um `role="separator"` com o texto no meio.
 * O vertical precisa de um pai flex ou de altura definida para aparecer.
 */
export function Separator({ orientation = "horizontal", label, className, ...props }: SeparatorProps) {
  // O padrão de role="separator" já é horizontal: só o vertical precisa ser dito.
  const ariaOrientation = orientation === "vertical" ? "vertical" : undefined;

  if (label === undefined || label === null || label === false) {
    return (
      <hr
        data-slot="separator"
        className={cn(
          base,
          "h-px bg-uui-border data-[orientation=vertical]:h-auto data-[orientation=vertical]:min-h-[1em] data-[orientation=vertical]:w-px data-[orientation=vertical]:self-stretch",
          className,
        )}
        data-orientation={orientation}
        aria-orientation={ariaOrientation}
        {...props}
      />
    );
  }
  return (
    // biome-ignore lint/a11y/useSemanticElements: <hr> não aceita filhos, e o rótulo fica dentro da linha
    <div
      role="separator"
      data-slot="separator"
      className={cn(
        base,
        // Com rótulo, a linha passa a ser desenhada dos dois lados do texto.
        "flex h-auto items-center gap-3 bg-transparent before:h-px before:flex-1 before:bg-uui-border before:content-[''] after:h-px after:flex-1 after:bg-uui-border after:content-['']",
        orientation === "vertical" &&
          "min-h-[1em] w-auto flex-col gap-2 self-stretch before:h-auto before:min-h-2 before:w-px after:h-auto after:min-h-2 after:w-px",
        className,
      )}
      data-orientation={orientation}
      data-labeled=""
      aria-orientation={ariaOrientation}
      {...props}
    >
      <span data-slot="separator-label">{label}</span>
    </div>
  );
}
