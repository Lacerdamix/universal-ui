"use client";

import { Menu as Base } from "@base-ui/react/menu";
import type { ComponentProps, HTMLAttributes } from "react";
import { cn } from "../utils/cn";

type WithClassName<T> = Omit<T, "className"> & { className?: string };

/** Raiz do menu suspenso. Controle com `open` + `onOpenChange`, ou deixe o `MenuTrigger` abrir. */
export const Menu = Base.Root;

/** Elemento que abre o menu. Para usar o Button da biblioteca: `<MenuTrigger render={<Button variant="outline" />}>`. */
export const MenuTrigger = Base.Trigger;

/** Agrupa itens relacionados. O `MenuLabel` dentro dele vira o nome do grupo. */
export const MenuGroup = Base.Group;

/** Grupo de `MenuRadioItem` com escolha única: `value` + `onValueChange` ou `defaultValue`. Aceita `MenuLabel` dentro. */
export const MenuRadioGroup = Base.RadioGroup;

// Casca flutuante, também usada pelo context-menu. O foco fica no item destacado, por isso o outline some aqui.
export const menuPopupClass = cn(
  "box-border max-h-[var(--available-height,calc(100dvh-1rem))] max-w-[var(--available-width,calc(100vw-1rem))] overflow-y-auto p-1 outline-none",
  "rounded-uui-lg border border-uui-border bg-uui-surface-elevated font-uui text-sm leading-tight text-uui-foreground shadow-uui-md",
  "origin-(--transform-origin) transition-[opacity,scale] duration-(--uui-duration-fast) ease-uui",
  "data-ending-style:opacity-0 data-starting-style:opacity-0",
);

// O outline é substituído pelo destaque, que acompanha foco do teclado e ponteiro.
const itemClass = cn(
  "box-border flex min-h-uui-control-sm cursor-default items-center gap-2 px-2 py-1 text-inherit no-underline outline-none select-none",
  "rounded-uui-sm data-inset:pl-8 [&_svg]:size-4 [&_svg]:flex-none",
  "data-highlighted:bg-uui-accent data-highlighted:text-uui-accent-foreground",
  "data-[variant=danger]:text-uui-error data-[variant=danger]:data-highlighted:bg-uui-error-subtle data-[variant=danger]:data-highlighted:text-uui-error",
  "data-disabled:cursor-not-allowed data-disabled:opacity-50",
);

// Coluna fixa do indicador: o texto não anda quando o item é marcado.
const indicatorClass = "inline-flex size-4 flex-none *:inline-flex";

type PositionerProps = ComponentProps<typeof Base.Positioner>;

export interface MenuContentProps extends WithClassName<ComponentProps<typeof Base.Popup>> {
  /** Lado do gatilho em que o menu aparece. Troca sozinho se não couber. */
  side?: "top" | "bottom" | "left" | "right";
  /** Alinhamento em relação ao gatilho. */
  align?: PositionerProps["align"];
  /** Distância do gatilho, em px. */
  sideOffset?: number;
}

/** Lista flutuante do menu: setas navegam, letras pulam para o item, Esc fecha e devolve o foco. */
export function MenuContent({ side = "bottom", align = "start", sideOffset = 4, className, ...props }: MenuContentProps) {
  return (
    <Base.Portal>
      <Base.Positioner data-slot="menu-positioner" className="z-(--uui-z-popover) outline-none" side={side} align={align} sideOffset={sideOffset}>
        <Base.Popup
          data-slot="menu"
          className={cn(
            menuPopupClass,
            "min-w-[max(11rem,var(--anchor-width,0px))] data-ending-style:scale-[0.97] data-starting-style:scale-[0.97]",
            className,
          )}
          {...props}
        />
      </Base.Positioner>
    </Base.Portal>
  );
}

export interface MenuItemProps extends WithClassName<ComponentProps<typeof Base.Item>> {
  /** `danger` para ação destrutiva (excluir, sair). */
  variant?: "default" | "danger";
  /** Recua o texto para alinhar com itens de checkbox e radio do mesmo menu. */
  inset?: boolean;
}

/** Item de ação. Fecha o menu ao ser escolhido (`closeOnClick={false}` mantém aberto). */
export function MenuItem({ variant = "default", inset = false, className, ...props }: MenuItemProps) {
  return <Base.Item data-slot="menu-item" className={cn(itemClass, className)} data-variant={variant} data-inset={inset || undefined} {...props} />;
}

export interface MenuLinkItemProps extends WithClassName<ComponentProps<typeof Base.LinkItem>> {
  /** Recua o texto para alinhar com itens de checkbox e radio do mesmo menu. */
  inset?: boolean;
}

/** Item que navega: renderiza um `<a>`. Passe `href`, ou troque por um link de rota com `render`. */
export function MenuLinkItem({ inset = false, className, ...props }: MenuLinkItemProps) {
  return <Base.LinkItem data-slot="menu-item" className={cn(itemClass, className)} data-inset={inset || undefined} {...props} />;
}

/** Item de liga e desliga: `checked` + `onCheckedChange` ou `defaultChecked`. Não fecha o menu ao clicar. */
export function MenuCheckboxItem({ className, children, ...props }: WithClassName<ComponentProps<typeof Base.CheckboxItem>>) {
  return (
    <Base.CheckboxItem data-slot="menu-item" className={cn(itemClass, className)} {...props}>
      <span data-slot="menu-item-indicator" className={indicatorClass}>
        <Base.CheckboxItemIndicator>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12.5l4.5 4.5L19 7" />
          </svg>
        </Base.CheckboxItemIndicator>
      </span>
      {children}
    </Base.CheckboxItem>
  );
}

/** Opção de um `MenuRadioGroup`. `value` é obrigatório. Não fecha o menu ao clicar. */
export function MenuRadioItem({ className, children, ...props }: WithClassName<ComponentProps<typeof Base.RadioItem>>) {
  return (
    <Base.RadioItem data-slot="menu-item" className={cn(itemClass, className)} {...props}>
      <span data-slot="menu-item-indicator" className={indicatorClass}>
        <Base.RadioItemIndicator>
          <svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="12" cy="12" r="4" />
          </svg>
        </Base.RadioItemIndicator>
      </span>
      {children}
    </Base.RadioItem>
  );
}

export interface MenuLabelProps extends WithClassName<ComponentProps<typeof Base.GroupLabel>> {
  /** Recua o texto para alinhar com itens de checkbox e radio do mesmo menu. */
  inset?: boolean;
}

/** Rótulo de um grupo. Precisa estar dentro de `MenuGroup` ou `MenuRadioGroup`. */
export function MenuLabel({ inset = false, className, ...props }: MenuLabelProps) {
  return (
    <Base.GroupLabel
      data-slot="menu-label"
      className={cn("px-2 pt-2 pb-1 text-xs leading-tight font-medium text-uui-muted-foreground data-inset:pl-8", className)}
      data-inset={inset || undefined}
      {...props}
    />
  );
}

export function MenuSeparator({ className, ...props }: WithClassName<ComponentProps<typeof Base.Separator>>) {
  return <Base.Separator data-slot="menu-separator" className={cn("-mx-1 my-1 h-px bg-uui-border", className)} {...props} />;
}

/** Atalho de teclado mostrado à direita do item. É só o texto: quem registra o atalho é a aplicação. */
export function MenuShortcut({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return <span data-slot="menu-shortcut" className={cn("ml-auto pl-4 text-xs leading-tight tracking-wider text-uui-muted-foreground", className)} {...props} />;
}
