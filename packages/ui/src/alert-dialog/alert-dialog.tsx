"use client";

import { AlertDialog as Base } from "@base-ui/react/alert-dialog";
import type { ComponentProps } from "react";
import { Button, type ButtonProps } from "../button/button";
import { DialogContent, type DialogContentProps, DialogDescription, DialogFooter, DialogTitle } from "../dialog/dialog";

/** Raiz da confirmação. Controle com `open` + `onOpenChange`, ou deixe o `AlertDialogTrigger` abrir. */
export const AlertDialog = Base.Root;

/** Elemento que abre a confirmação. Para usar o Button: `<AlertDialogTrigger render={<Button variant="danger" />}>`. */
export const AlertDialogTrigger = Base.Trigger;

// ponytail: no Base UI as partes do AlertDialog são as mesmas do Dialog, então a janela, o título, a descrição
// e o rodapé reaproveitam o componente dialog (e as classes dele). Não há alert-dialog.css.

/**
 * Janela da confirmação (`role="alertdialog"`). Não fecha clicando fora e não tem botão X:
 * a pessoa responde por `AlertDialogAction` ou `AlertDialogCancel` (Esc equivale a cancelar).
 */
export function AlertDialogContent({ size = "sm", ...props }: Omit<DialogContentProps, "closeLabel">) {
  return <DialogContent size={size} closeLabel={null} {...props} />;
}

/** Título da confirmação. Obrigatório: é o nome acessível da janela. */
export const AlertDialogTitle = DialogTitle;

/** Explica a consequência da ação. Vira a descrição acessível da janela. */
export const AlertDialogDescription = DialogDescription;

/** Rodapé com cancelar e ação. No celular os botões empilham, com a ação em cima. */
export const AlertDialogFooter = DialogFooter;

type CloseButtonProps = Omit<ComponentProps<typeof Base.Close>, "className" | "render"> & Pick<ButtonProps, "size"> & { className?: string };

/** Botão que desiste e fecha. O texto padrão é "Cancelar". */
export function AlertDialogCancel({ size, children = "Cancelar", ...props }: CloseButtonProps) {
  return (
    <Base.Close render={<Button variant="outline" size={size} />} {...props}>
      {children}
    </Base.Close>
  );
}

export interface AlertDialogActionProps extends CloseButtonProps {
  /** `danger` para ação destrutiva (excluir, descartar). */
  variant?: "primary" | "danger";
}

/** Botão que confirma: dispara o `onClick` e fecha. Para manter aberto durante uma chamada assíncrona, controle o `open` na raiz. */
export function AlertDialogAction({ variant = "primary", size, children = "Confirmar", ...props }: AlertDialogActionProps) {
  return (
    <Base.Close render={<Button variant={variant} size={size} />} {...props}>
      {children}
    </Base.Close>
  );
}
