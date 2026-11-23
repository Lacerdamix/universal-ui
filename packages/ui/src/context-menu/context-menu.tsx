"use client";

import { ContextMenu as Base } from "@base-ui/react/context-menu";
import type { ComponentProps } from "react";
import {
  MenuCheckboxItem,
  MenuGroup,
  MenuItem,
  MenuLabel,
  MenuLinkItem,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuShortcut,
  menuPopupClass,
} from "../menu/menu";
import { cn } from "../utils/cn";

type WithClassName<T> = Omit<T, "className"> & { className?: string };

/** Raiz do menu de contexto. `onOpenChange` avisa quando abre e fecha; `disabled` devolve o menu nativo do navegador. */
export const ContextMenu = Base.Root;

/**
 * Área que abre o menu com clique direito, toque longo ou, pelo teclado, a tecla de menu e Shift+F10.
 * O teclado só alcança a área se houver foco nela: tenha um elemento focável dentro ou passe `tabIndex={0}`.
 */
export function ContextMenuTrigger({ className, ...props }: WithClassName<ComponentProps<typeof Base.Trigger>>) {
  return (
    <Base.Trigger
      data-slot="context-menu-trigger"
      className={cn(
        // iOS: o toque longo abre este menu, não o do sistema.
        "[-webkit-touch-callout:none] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-uui-ring",
        className,
      )}
      {...props}
    />
  );
}

/** Lista do menu, aberta na posição do ponteiro. Setas navegam, Esc fecha e devolve o foco. */
export function ContextMenuContent({ className, ...props }: WithClassName<ComponentProps<typeof Base.Popup>>) {
  return (
    <Base.Portal>
      <Base.Positioner data-slot="context-menu-positioner" className="z-(--uui-z-popover) outline-none">
        <Base.Popup data-slot="context-menu" className={cn(menuPopupClass, "min-w-44 transition-opacity", className)} {...props} />
      </Base.Positioner>
    </Base.Portal>
  );
}

// ponytail: no Base UI os itens do ContextMenu são os mesmos do Menu. Os nomes abaixo são apelidos dos
// componentes de ../menu/menu (e as classes dele); a casca usa menuPopupClass, só sem escala e sem a largura do gatilho.
export const ContextMenuItem = MenuItem;
export const ContextMenuLinkItem = MenuLinkItem;
export const ContextMenuCheckboxItem = MenuCheckboxItem;
export const ContextMenuRadioGroup = MenuRadioGroup;
export const ContextMenuRadioItem = MenuRadioItem;
export const ContextMenuGroup = MenuGroup;
export const ContextMenuLabel = MenuLabel;
export const ContextMenuSeparator = MenuSeparator;
export const ContextMenuShortcut = MenuShortcut;
