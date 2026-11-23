"use client";

import { Popover as Base } from "@base-ui/react/popover";
import type { ComponentProps } from "react";
import { cn } from "../utils/cn";

/** Raiz do popover. Controle com `open` + `onOpenChange`, ou deixe o `PopoverTrigger` abrir. */
export const Popover = Base.Root;

/**
 * Elemento que abre o popover no clique. Para usar o Button da biblioteca: `<PopoverTrigger render={<Button />}>`.
 * Com `openOnHover` também abre ao passar o mouse (ícone de ajuda), sem deixar de funcionar no toque e no teclado.
 */
export const PopoverTrigger = Base.Trigger;

/** Fecha o popover. Para usar o Button da biblioteca: `<PopoverClose render={<Button variant="outline" />}>`. */
export const PopoverClose = Base.Close;

// Quadrado girado sobre a borda do painel: os dois lados de dentro perdem a borda e o fundo cobre a linha.
// O 1px a mais põe o centro do quadrado na face de fora da borda.
const arrowClass = cn(
  "box-border size-2.5 rotate-45 border border-uui-border bg-uui-surface-elevated",
  "data-[side=top]:bottom-[calc(-0.3125rem-1px)] data-[side=top]:border-t-transparent data-[side=top]:border-l-transparent",
  "data-[side=bottom]:top-[calc(-0.3125rem-1px)] data-[side=bottom]:border-r-transparent data-[side=bottom]:border-b-transparent",
  "data-[side=left]:right-[calc(-0.3125rem-1px)] data-[side=left]:border-b-transparent data-[side=left]:border-l-transparent",
  "data-[side=right]:left-[calc(-0.3125rem-1px)] data-[side=right]:border-t-transparent data-[side=right]:border-r-transparent",
);

type PositionerProps = ComponentProps<typeof Base.Positioner>;

export interface PopoverContentProps extends Omit<ComponentProps<typeof Base.Popup>, "className"> {
  className?: string;
  /** Lado do gatilho em que o popover aparece. Troca sozinho se não couber. */
  side?: "top" | "bottom" | "left" | "right";
  /** Alinhamento em relação ao gatilho. */
  align?: PositionerProps["align"];
  /** Distância do gatilho, em px. */
  sideOffset?: number;
  /** Mostra a seta apontando para o gatilho. */
  arrow?: boolean;
}

/** Painel flutuante com conteúdo interativo. Fecha com Esc ou clique fora e devolve o foco ao gatilho. */
export function PopoverContent({ side = "bottom", align = "center", sideOffset = 8, arrow = false, className, children, ...props }: PopoverContentProps) {
  return (
    <Base.Portal>
      <Base.Positioner data-slot="popover-positioner" className="z-(--uui-z-popover)" side={side} align={align} sideOffset={sideOffset}>
        <Base.Popup
          data-slot="popover"
          className={cn(
            "relative box-border flex w-72 max-w-[var(--available-width,calc(100vw-1rem))] flex-col gap-2 p-4",
            "rounded-uui-lg border border-uui-border bg-uui-surface-elevated font-uui text-sm leading-normal text-uui-foreground shadow-uui-md",
            "origin-(--transform-origin) transition-[opacity,scale] duration-(--uui-duration-fast) ease-uui",
            "data-starting-style:scale-[0.97] data-starting-style:opacity-0 data-ending-style:scale-[0.97] data-ending-style:opacity-0",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-uui-ring",
            className,
          )}
          {...props}
        >
          {arrow && <Base.Arrow data-slot="popover-arrow" className={arrowClass} />}
          {children}
        </Base.Popup>
      </Base.Positioner>
    </Base.Portal>
  );
}

/** Título opcional. Quando presente, vira o nome acessível do popover; sem ele, passe `aria-label` no `PopoverContent`. */
export function PopoverTitle({ className, ...props }: Omit<ComponentProps<typeof Base.Title>, "className"> & { className?: string }) {
  return <Base.Title data-slot="popover-title" className={cn("m-0 font-uui-display text-base leading-tight font-uui-heading", className)} {...props} />;
}

export function PopoverDescription({ className, ...props }: Omit<ComponentProps<typeof Base.Description>, "className"> & { className?: string }) {
  return <Base.Description data-slot="popover-description" className={cn("m-0 text-uui-muted-foreground", className)} {...props} />;
}
