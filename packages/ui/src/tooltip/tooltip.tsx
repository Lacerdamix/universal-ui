"use client";

import { Tooltip as Base } from "@base-ui/react/tooltip";
import type { ComponentProps } from "react";
import { cn } from "../utils/cn";

/**
 * Compartilha o atraso entre os tooltips de uma região: `delay` (ms até abrir), `closeDelay` e `timeout`
 * (janela em que o próximo tooltip abre na hora, ao passar de um botão para o vizinho). Opcional.
 */
export const TooltipProvider = Base.Provider;

/** Raiz de um tooltip. Controle com `open` + `onOpenChange` se precisar; `disabled` desliga. */
export const Tooltip = Base.Root;

/**
 * Elemento que mostra o tooltip ao passar o mouse ou focar pelo teclado. Use `render` para o Button da biblioteca.
 * O tooltip é só um rótulo visual: o gatilho precisa de nome próprio (`aria-label` num botão de ícone).
 * `delay` (padrão 600 ms) e `closeDelay` ajustam só este gatilho. Não abre por toque: no celular use Popover.
 */
export const TooltipTrigger = Base.Trigger;

type PositionerProps = ComponentProps<typeof Base.Positioner>;

export interface TooltipContentProps extends Omit<ComponentProps<typeof Base.Popup>, "className"> {
  className?: string;
  /** Lado do gatilho em que o tooltip aparece. Troca sozinho se não couber. */
  side?: "top" | "bottom" | "left" | "right";
  /** Alinhamento em relação ao gatilho. */
  align?: PositionerProps["align"];
  /** Distância do gatilho, em px. */
  sideOffset?: number;
  /** Mostra a seta apontando para o gatilho. */
  arrow?: boolean;
}

/** Balão do tooltip. Texto curto, sem conteúdo interativo. */
export function TooltipContent({ side = "top", align = "center", sideOffset = 8, arrow = true, className, children, ...props }: TooltipContentProps) {
  return (
    <Base.Portal>
      <Base.Positioner data-slot="tooltip-positioner" className="z-(--uui-z-tooltip)" side={side} align={align} sideOffset={sideOffset}>
        <Base.Popup
          data-slot="tooltip"
          className={cn(
            "relative box-border max-w-[min(20rem,var(--available-width,20rem))] px-2 py-1 wrap-anywhere",
            "rounded-uui-md bg-uui-foreground font-uui text-xs leading-normal font-medium text-uui-background shadow-uui-md",
            "origin-(--transform-origin) transition-[opacity,scale] duration-(--uui-duration-fast) ease-uui",
            "data-starting-style:scale-[0.96] data-starting-style:opacity-0 data-ending-style:scale-[0.96] data-ending-style:opacity-0",
            // Ao passar de um gatilho para o vizinho o Base UI pede troca sem animação.
            "data-instant:transition-none",
            className,
          )}
          {...props}
        >
          {/* Quadrado girado: metade fica sob o balão, a outra metade é a ponta. */}
          {arrow && (
            <Base.Arrow
              data-slot="tooltip-arrow"
              className="size-2 rotate-45 bg-uui-foreground data-[side=bottom]:-top-1 data-[side=left]:-right-1 data-[side=right]:-left-1 data-[side=top]:-bottom-1"
            />
          )}
          {children}
        </Base.Popup>
      </Base.Positioner>
    </Base.Portal>
  );
}
