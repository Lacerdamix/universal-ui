"use client";

import { PreviewCard as Base } from "@base-ui/react/preview-card";
import type { ComponentProps } from "react";
import { cn } from "../utils/cn";

type WithClassName<T> = Omit<T, "className"> & { className?: string };

/** Raiz do cartão de prévia. Controle com `open` + `onOpenChange` se precisar. */
export const HoverCard = Base.Root;

/**
 * Link que mostra a prévia ao passar o mouse ou focar pelo teclado. Renderiza um `<a>`: passe `href`.
 * `delay` (padrão 600 ms) e `closeDelay` (padrão 300 ms) ajustam o tempo. No toque o link só navega.
 */
export function HoverCardTrigger({ className, ...props }: WithClassName<ComponentProps<typeof Base.Trigger>>) {
  return (
    <Base.Trigger
      data-slot="hover-card-trigger"
      className={cn(
        "rounded-uui-sm text-uui-link underline underline-offset-[0.2em] hover:decoration-2 data-popup-open:decoration-2",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-uui-ring",
        className,
      )}
      {...props}
    />
  );
}

// Quadrado girado sobre a borda do cartão: os dois lados de dentro perdem a borda e o fundo cobre a linha.
// O 1px a mais põe o centro do quadrado na face de fora da borda.
const arrowClass = cn(
  "box-border size-2.5 rotate-45 border border-uui-border bg-uui-surface-elevated",
  "data-[side=top]:bottom-[calc(-0.3125rem-1px)] data-[side=top]:border-t-transparent data-[side=top]:border-l-transparent",
  "data-[side=bottom]:top-[calc(-0.3125rem-1px)] data-[side=bottom]:border-r-transparent data-[side=bottom]:border-b-transparent",
  "data-[side=left]:right-[calc(-0.3125rem-1px)] data-[side=left]:border-b-transparent data-[side=left]:border-l-transparent",
  "data-[side=right]:left-[calc(-0.3125rem-1px)] data-[side=right]:border-t-transparent data-[side=right]:border-r-transparent",
);

type PositionerProps = ComponentProps<typeof Base.Positioner>;

export interface HoverCardContentProps extends WithClassName<ComponentProps<typeof Base.Popup>> {
  /** Lado do link em que o cartão aparece. Troca sozinho se não couber. */
  side?: "top" | "bottom" | "left" | "right";
  /** Alinhamento em relação ao link. */
  align?: PositionerProps["align"];
  /** Distância do link, em px. */
  sideOffset?: number;
  /** Mostra a seta apontando para o link. */
  arrow?: boolean;
}

/**
 * Cartão da prévia. É um complemento visual: leitor de tela, teclado e toque não entram nele,
 * então tudo o que ele mostra precisa existir também na página de destino do link.
 */
export function HoverCardContent({ side = "bottom", align = "center", sideOffset = 8, arrow = false, className, children, ...props }: HoverCardContentProps) {
  return (
    <Base.Portal>
      <Base.Positioner data-slot="hover-card-positioner" className="z-(--uui-z-popover)" side={side} align={align} sideOffset={sideOffset}>
        <Base.Popup
          data-slot="hover-card"
          className={cn(
            "relative box-border w-80 max-w-[var(--available-width,calc(100vw-1rem))] p-4",
            "rounded-uui-lg border border-uui-border bg-uui-surface-elevated font-uui text-sm leading-normal text-uui-foreground shadow-uui-md",
            "origin-(--transform-origin) transition-[opacity,scale] duration-(--uui-duration-fast) ease-uui",
            "data-starting-style:scale-[0.97] data-starting-style:opacity-0 data-ending-style:scale-[0.97] data-ending-style:opacity-0",
            className,
          )}
          {...props}
        >
          {arrow && <Base.Arrow data-slot="hover-card-arrow" className={arrowClass} />}
          {children}
        </Base.Popup>
      </Base.Positioner>
    </Base.Portal>
  );
}
