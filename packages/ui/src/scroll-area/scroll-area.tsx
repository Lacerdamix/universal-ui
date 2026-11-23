"use client";

import { ScrollArea as Base } from "@base-ui/react/scroll-area";
import type { ComponentProps, Ref } from "react";
import { cn } from "../utils/cn";

// A barra só aparece com o ponteiro sobre a área ou durante a rolagem; a posição e o tamanho do polegar vêm do Base UI.
// O ::before é uma área de toque maior que a barra visível.
const scrollbarClass = cn(
  "pointer-events-none box-border flex p-0.5 opacity-0 transition-opacity duration-(--uui-duration) ease-uui",
  "data-[orientation=horizontal]:h-2.5 data-[orientation=vertical]:w-2.5",
  "data-hovering:pointer-events-auto data-hovering:opacity-100 data-scrolling:pointer-events-auto data-scrolling:opacity-100 data-scrolling:duration-0",
  "before:absolute before:inset-0 before:content-[''] data-[orientation=horizontal]:before:-top-2 data-[orientation=vertical]:before:-left-2",
);

const thumbClass = cn(
  "relative rounded-full bg-uui-input transition-colors duration-(--uui-duration-fast) ease-uui",
  "data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full hover:bg-uui-muted-foreground active:bg-uui-muted-foreground",
);

export interface ScrollAreaProps extends Omit<ComponentProps<typeof Base.Root>, "className"> {
  className?: string;
  /** Quais barras aparecem quando o conteúdo passa do tamanho da área. */
  orientation?: "vertical" | "horizontal" | "both";
  /** Nome da área para leitor de tela. Com ele, a parte que rola vira uma região nomeada (`role="region"`). */
  label?: string;
  /** Ref do elemento que rola, para ler ou mudar a posição (`scrollTo`, `scrollTop`). */
  viewportRef?: Ref<HTMLDivElement>;
}

/**
 * Área de rolagem com a rolagem nativa (roda, toque, teclado) e barra estilizada, que aparece ao passar o mouse ou rolar.
 * Quando há o que rolar, a área entra na ordem do Tab para as setas do teclado funcionarem.
 * Defina a altura (ou `max-height`) na raiz, por `className` ou `style`; para rolar de lado, o conteúdo precisa ser mais largo.
 */
export function ScrollArea({ orientation = "vertical", label, viewportRef, className, children, ...props }: ScrollAreaProps) {
  return (
    <Base.Root data-slot="scroll-area" className={cn("relative box-border min-w-0", className)} {...props}>
      {/* max-h-[inherit]: a raiz pode limitar por max-height em vez de height. */}
      <Base.Viewport
        ref={viewportRef}
        data-slot="scroll-area-viewport"
        className={cn(
          "box-border h-full max-h-[inherit] overscroll-contain rounded-[inherit]",
          "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-uui-ring",
        )}
        role={label ? "region" : undefined}
        aria-label={label}
      >
        <Base.Content>{children}</Base.Content>
      </Base.Viewport>
      {orientation !== "horizontal" && (
        <Base.Scrollbar orientation="vertical" data-slot="scroll-area-scrollbar" className={scrollbarClass}>
          <Base.Thumb data-slot="scroll-area-thumb" className={thumbClass} />
        </Base.Scrollbar>
      )}
      {orientation !== "vertical" && (
        <Base.Scrollbar orientation="horizontal" data-slot="scroll-area-scrollbar" className={scrollbarClass}>
          <Base.Thumb data-slot="scroll-area-thumb" className={thumbClass} />
        </Base.Scrollbar>
      )}
      {orientation === "both" && <Base.Corner />}
    </Base.Root>
  );
}
