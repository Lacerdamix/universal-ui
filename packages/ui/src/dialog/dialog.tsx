"use client";

import { Dialog as Base } from "@base-ui/react/dialog";
import type { ComponentProps, HTMLAttributes, ReactNode } from "react";
import { cn } from "../utils/cn";

/** Raiz do modal. Controle com `open` + `onOpenChange`, ou deixe o `DialogTrigger` abrir. */
export const Dialog = Base.Root;

/** Elemento que abre o modal. Para usar o Button da biblioteca: `<DialogTrigger render={<Button />}>`. */
export const DialogTrigger = Base.Trigger;

/** Fecha o modal. Para usar o Button da biblioteca: `<DialogClose render={<Button variant="outline" />}>`. */
export const DialogClose = Base.Close;

export interface DialogContentProps extends Omit<ComponentProps<typeof Base.Popup>, "className"> {
  className?: string;
  size?: "sm" | "md" | "lg";
  /** Nome do botão X para leitor de tela. Passe `null` para esconder o X. */
  closeLabel?: string | null;
  children: ReactNode;
}

const dialogSizes = { sm: "w-96", md: "w-lg", lg: "w-3xl" } as const;

/** Janela do modal, com fundo escurecido, foco preso, Esc para fechar e devolução do foco. */
export function DialogContent({ size = "md", closeLabel = "Fechar", className, children, ...props }: DialogContentProps) {
  return (
    <Base.Portal>
      <Base.Backdrop
        data-slot="dialog-backdrop"
        className={cn(
          "fixed inset-0 z-(--uui-z-overlay) min-h-dvh bg-uui-overlay transition-opacity duration-(--uui-duration) ease-uui",
          "data-starting-style:opacity-0 data-ending-style:opacity-0",
          // iOS: garante que o fundo cubra a área visível inteira.
          "supports-[-webkit-touch-callout:none]:absolute",
        )}
      />
      <Base.Popup
        data-slot="dialog"
        data-size={size}
        className={cn(
          "fixed top-1/2 left-1/2 z-(--uui-z-modal) box-border flex max-h-[calc(100dvh-2rem)] max-w-[calc(100vw-2rem)] -translate-x-1/2 -translate-y-1/2 flex-col gap-4",
          "rounded-uui-xl border border-uui-border bg-uui-surface-elevated p-6 font-uui text-uui-foreground shadow-uui-lg",
          "transition-[opacity,scale] duration-(--uui-duration) ease-uui data-starting-style:scale-[0.97] data-starting-style:opacity-0 data-ending-style:scale-[0.97] data-ending-style:opacity-0",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-uui-ring",
          dialogSizes[size],
          className,
        )}
        {...props}
      >
        {children}
        {closeLabel !== null && (
          <Base.Close
            data-slot="dialog-close-x"
            className={cn(
              "absolute top-2.5 right-2.5 inline-flex size-11 cursor-pointer items-center justify-center rounded-uui-md border-0 bg-transparent p-0 text-uui-muted-foreground",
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
    </Base.Portal>
  );
}

/** Título do modal. Obrigatório: é o nome acessível da janela. */
export function DialogTitle({ className, ...props }: Omit<ComponentProps<typeof Base.Title>, "className"> & { className?: string }) {
  return <Base.Title data-slot="dialog-title" className={cn("m-0 pr-8 font-uui-display text-lg leading-tight font-uui-heading", className)} {...props} />;
}

export function DialogDescription({ className, ...props }: Omit<ComponentProps<typeof Base.Description>, "className"> & { className?: string }) {
  return <Base.Description data-slot="dialog-description" className={cn("m-0 text-sm leading-normal text-uui-muted-foreground", className)} {...props} />;
}

/** Corpo com rolagem própria quando o conteúdo passa da altura da janela. */
export function DialogBody({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div data-slot="dialog-body" className={cn("min-h-0 overflow-y-auto text-sm leading-normal", className)} {...props} />;
}

/** Rodapé com as ações. No celular os botões empilham e ocupam a largura toda. */
export function DialogFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div data-slot="dialog-footer" className={cn("flex justify-end gap-3 max-[480px]:flex-col-reverse max-[480px]:*:w-full", className)} {...props} />;
}
