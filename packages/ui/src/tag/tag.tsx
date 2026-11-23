"use client";

import type { HTMLAttributes } from "react";
import { cn } from "../utils/cn";
import { useControlled } from "../utils/use-controlled";

export interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  size?: "sm" | "md";
}

/** Rótulo estático para classificar um item (categoria, marcador). Para remover ou selecionar use `Chip`. */
export function Tag({ size = "md", className, ...props }: TagProps) {
  return (
    <span
      data-slot="tag"
      className={cn(
        "box-border inline-flex min-h-6 items-center gap-1 px-2 whitespace-nowrap",
        "rounded-uui-sm border border-uui-border bg-uui-secondary text-uui-secondary-foreground",
        "font-uui text-sm leading-tight font-medium data-[size=sm]:min-h-5 data-[size=sm]:text-xs",
        "[&_svg]:size-[1em] [&_svg]:flex-none",
        className,
      )}
      data-size={size}
      {...props}
    />
  );
}

// Parte de texto ou botão de alternar: o lado que encosta no X fica com menos respiro.
const chipPart = "inline-flex items-center gap-1 px-3 not-last:pr-1";

// Botões internos (alternar e remover): sem o estilo do navegador, com foco visível e hover translúcido.
const chipButton = cn(
  "m-0 cursor-pointer rounded-full border-0 bg-transparent py-0 text-inherit [font:inherit]",
  "hover:not-disabled:bg-current/12 disabled:cursor-not-allowed",
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-uui-ring",
  "[&_svg]:size-[1em] [&_svg]:flex-none",
);

export interface ChipProps extends HTMLAttributes<HTMLSpanElement> {
  /** Com `onRemove` o chip ganha o botão de remover. Quem tira o chip da lista é a aplicação. */
  onRemove?: () => void;
  /** Nome do botão de remover para leitor de tela. Padrão: "Remover" seguido do texto do chip. */
  removeLabel?: string;
  /** Estado selecionado (controlado). Passar `selected`, `defaultSelected` ou `onSelectedChange` torna o chip um botão de alternar. */
  selected?: boolean;
  defaultSelected?: boolean;
  onSelectedChange?: (selected: boolean) => void;
  disabled?: boolean;
}

/** Rótulo interativo: removível (`onRemove`), selecionável (`aria-pressed`) ou os dois. */
export function Chip({ onRemove, removeLabel, selected, defaultSelected, onSelectedChange, disabled = false, className, children, ...props }: ChipProps) {
  const selectable = selected !== undefined || defaultSelected !== undefined || onSelectedChange !== undefined;
  const [isSelected, setSelected] = useControlled(selected, defaultSelected ?? false, onSelectedChange);
  const pressed = selectable && isSelected;

  return (
    <span
      data-slot="chip"
      className={cn(
        "box-border inline-flex min-h-uui-control-sm items-stretch whitespace-nowrap",
        "rounded-full border border-uui-input bg-uui-surface-elevated text-uui-foreground",
        "font-uui text-sm leading-tight font-medium",
        "transition-[background-color,border-color] duration-(--uui-duration-fast) ease-uui",
        "data-selected:border-uui-primary data-selected:bg-uui-primary data-selected:text-uui-primary-foreground data-disabled:opacity-50",
        className,
      )}
      data-selected={pressed ? "" : undefined}
      data-disabled={disabled ? "" : undefined}
      {...props}
    >
      {selectable ? (
        <button
          type="button"
          data-slot="chip-action"
          className={cn(chipPart, chipButton)}
          aria-pressed={isSelected}
          disabled={disabled}
          onClick={() => setSelected(!isSelected)}
        >
          {/* A seleção não depende só da cor: o visto acompanha o fundo. */}
          {isSelected && (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12l5 5 9-10" />
            </svg>
          )}
          {children}
        </button>
      ) : (
        <span data-slot="chip-label" className={chipPart}>
          {children}
        </span>
      )}
      {onRemove && (
        <button
          type="button"
          data-slot="chip-remove"
          // Alvo de toque de pelo menos 24px.
          className={cn(chipButton, "inline-flex min-w-6 items-center justify-center pr-2 pl-1")}
          aria-label={removeLabel ?? (typeof children === "string" ? `Remover ${children}` : "Remover")}
          disabled={disabled}
          onClick={onRemove}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      )}
    </span>
  );
}
