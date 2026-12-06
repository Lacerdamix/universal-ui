"use client";

import { Drawer as Base } from "@base-ui/react/drawer";
import type { ComponentProps, HTMLAttributes, ReactNode } from "react";
import { cn } from "../utils/cn";

export interface DrawerProps extends Omit<ComponentProps<typeof Base.Root>, "swipeDirection"> {
  /** Borda de onde o painel sai. `bottom` é a folha inferior, indicada para o celular. Arrastar de volta para a borda fecha. */
  side?: "right" | "left" | "bottom";
}

/** Raiz do painel. Controle com `open` + `onOpenChange`, ou deixe o `DrawerTrigger` abrir. */
export function Drawer({ side = "right", ...props }: DrawerProps) {
  return <Base.Root swipeDirection={side === "bottom" ? "down" : side} {...props} />;
}

/** Elemento que abre o painel. Para usar o Button da biblioteca: `<DrawerTrigger render={<Button />}>`. */
export const DrawerTrigger = Base.Trigger;

/** Fecha o painel. Para usar o Button da biblioteca: `<DrawerClose render={<Button variant="outline" />}>`. */
export const DrawerClose = Base.Close;

export interface DrawerContentProps extends Omit<ComponentProps<typeof Base.Popup>, "className"> {
  className?: string;
  /** Largura dos painéis laterais. A folha inferior ocupa a largura toda. */
  size?: "sm" | "md" | "lg";
  /** Nome do botão X para leitor de tela. Passe `null` para esconder o X. */
  closeLabel?: string | null;
  children: ReactNode;
}

// Largura dos painéis laterais (tudo que não é a folha inferior).
const sideWidths = {
  sm: "not-data-[swipe-direction=down]:w-[calc(20rem+var(--bleed))]",
  md: "not-data-[swipe-direction=down]:w-[calc(24rem+var(--bleed))]",
  lg: "not-data-[swipe-direction=down]:w-[calc(36rem+var(--bleed))]",
} as const;

/** Painel com fundo escurecido, foco preso, Esc ou clique fora para fechar e devolução do foco. */
export function DrawerContent({ size = "md", closeLabel = "Fechar", className, children, ...props }: DrawerContentProps) {
  return (
    <Base.Portal>
      <Base.Backdrop
        data-slot="drawer-backdrop"
        className={cn(
          "fixed inset-0 z-(--uui-z-overlay) min-h-dvh bg-uui-overlay",
          // Clareia junto com o arrasto de fechar.
          "opacity-[calc(1-var(--drawer-swipe-progress,0))] transition-opacity duration-(--uui-duration-slow) ease-uui",
          "data-starting-style:opacity-0 data-ending-style:opacity-0 data-swiping:duration-0",
          "data-ending-style:duration-[calc(var(--drawer-swipe-strength,1)*var(--uui-duration-slow))]",
          // iOS: garante que o fundo cubra a área visível inteira.
          "supports-[-webkit-touch-callout:none]:absolute",
        )}
      />
      <Base.Viewport data-slot="drawer-viewport" className="fixed inset-0 z-(--uui-z-modal) flex">
        {/* O lado vem de data-swipe-direction (right, left ou down), que o Base UI põe no painel.
            --bleed estende o painel para fora da tela, para não abrir vão quando o arrasto passa do ponto. */}
        <Base.Popup
          data-slot="drawer"
          data-size={size}
          className={cn(
            "group/drawer relative box-border flex flex-col overscroll-contain [--bleed:3rem]",
            "bg-uui-surface-elevated font-uui text-uui-foreground shadow-uui-lg",
            "transition-transform duration-(--uui-duration-slow) ease-uui will-change-transform data-swiping:select-none",
            "data-ending-style:duration-[calc(var(--drawer-swipe-strength,1)*var(--uui-duration-slow))]",
            "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-uui-ring",
            // Laterais. iOS: sem a sobra, que lá aparece por baixo das barras do navegador.
            "not-data-[swipe-direction=down]:h-full not-data-[swipe-direction=down]:max-w-[calc(100vw-3rem+var(--bleed))]",
            "not-data-[swipe-direction=down]:translate-x-(--drawer-swipe-movement-x)",
            "not-data-[swipe-direction=down]:supports-[-webkit-touch-callout:none]:[--bleed:0px]",
            sideWidths[size],
            // Direita
            "data-[swipe-direction=right]:-mr-(--bleed) data-[swipe-direction=right]:ml-auto data-[swipe-direction=right]:pr-(--bleed)",
            "data-[swipe-direction=right]:border-l data-[swipe-direction=right]:border-uui-border",
            "data-[swipe-direction=right]:data-starting-style:translate-x-[calc(100%-var(--bleed)+2px)]",
            "data-[swipe-direction=right]:data-ending-style:translate-x-[calc(100%-var(--bleed)+2px)]",
            // Esquerda
            "data-[swipe-direction=left]:mr-auto data-[swipe-direction=left]:-ml-(--bleed) data-[swipe-direction=left]:pl-(--bleed)",
            "data-[swipe-direction=left]:border-r data-[swipe-direction=left]:border-uui-border",
            "data-[swipe-direction=left]:data-starting-style:translate-x-[calc(-100%+var(--bleed)-2px)]",
            "data-[swipe-direction=left]:data-ending-style:translate-x-[calc(-100%+var(--bleed)-2px)]",
            // Folha inferior
            "data-[swipe-direction=down]:w-full data-[swipe-direction=down]:max-h-[calc(85dvh+var(--bleed))] data-[swipe-direction=down]:self-end",
            "data-[swipe-direction=down]:-mb-(--bleed) data-[swipe-direction=down]:pb-[calc(env(safe-area-inset-bottom,0px)+var(--bleed))]",
            "data-[swipe-direction=down]:rounded-t-uui-xl data-[swipe-direction=down]:border-t data-[swipe-direction=down]:border-uui-border",
            "data-[swipe-direction=down]:translate-y-(--drawer-swipe-movement-y)",
            "data-[swipe-direction=down]:data-starting-style:translate-y-[calc(100%-var(--bleed)+2px)]",
            "data-[swipe-direction=down]:data-ending-style:translate-y-[calc(100%-var(--bleed)+2px)]",
            className,
          )}
          {...props}
        >
          {/* Só aparece na folha inferior: indica que dá para arrastar. */}
          <div
            data-slot="drawer-handle"
            className="mx-auto mt-3 hidden h-1 w-12 flex-none rounded-full bg-uui-input group-data-[swipe-direction=down]/drawer:block"
            aria-hidden="true"
          />
          <Base.Content
            data-slot="drawer-content"
            className={cn(
              "box-border flex min-h-0 flex-1 flex-col gap-4 p-6",
              "group-data-[swipe-direction=down]/drawer:mx-auto group-data-[swipe-direction=down]/drawer:w-full",
              "group-data-[swipe-direction=down]/drawer:max-w-160 group-data-[swipe-direction=down]/drawer:pt-4",
            )}
          >
            {children}
          </Base.Content>
          {closeLabel !== null && (
            <Base.Close
              data-slot="drawer-close-x"
              className={cn(
                "absolute top-2.5 right-2.5 inline-flex size-11 cursor-pointer items-center justify-center rounded-uui-md border-0 bg-transparent p-0 text-uui-muted-foreground",
                "group-data-[swipe-direction=right]/drawer:right-[calc(0.625rem+var(--bleed))]",
                "hover:bg-uui-accent hover:text-uui-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-uui-ring [&_svg]:size-4",
              )}
              aria-label={closeLabel}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </Base.Close>
          )}
        </Base.Popup>
      </Base.Viewport>
    </Base.Portal>
  );
}

/** Título do painel. Obrigatório: é o nome acessível. */
export function DrawerTitle({ className, ...props }: Omit<ComponentProps<typeof Base.Title>, "className"> & { className?: string }) {
  return <Base.Title data-slot="drawer-title" className={cn("m-0 pr-8 font-uui-display text-lg leading-tight font-uui-heading", className)} {...props} />;
}

export function DrawerDescription({ className, ...props }: Omit<ComponentProps<typeof Base.Description>, "className"> & { className?: string }) {
  return <Base.Description data-slot="drawer-description" className={cn("m-0 text-sm leading-normal text-uui-muted-foreground", className)} {...props} />;
}

/** Corpo que ocupa o espaço livre e rola quando o conteúdo passa da altura do painel. */
export function DrawerBody({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div data-slot="drawer-body" className={cn("min-h-0 flex-1 overflow-y-auto overscroll-contain text-sm leading-normal", className)} {...props} />;
}

/** Rodapé fixo com as ações. No celular os botões empilham e ocupam a largura toda. */
export function DrawerFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div data-slot="drawer-footer" className={cn("flex flex-none justify-end gap-3 max-[480px]:flex-col-reverse max-[480px]:*:w-full", className)} {...props} />
  );
}
