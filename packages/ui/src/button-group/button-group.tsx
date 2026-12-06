"use client";

import { forwardRef, type HTMLAttributes } from "react";
import { Button, type ButtonProps } from "../button/button";
import { cn } from "../utils/cn";
import { useControlled } from "../utils/use-controlled";

// Os filhos são os Buttons da biblioteca (data-slot="button"): perdem o raio, menos nas pontas do grupo,
// e o anel de foco fica por cima dos vizinhos.
const child = "*:data-[slot=button]:rounded-none *:data-[slot=button]:focus-visible:relative *:data-[slot=button]:focus-visible:z-1";
// Botão seguido de botão: as bordas vizinhas se sobrepõem em vez de dobrar, e os preenchidos ganham um fio na cor
// do fundo para não virarem um bloco só. Classes escritas por inteiro: o Tailwind só gera o que lê no código.
const orientations = {
  horizontal: [
    "[&>[data-slot=button]+[data-slot=button]]:-ms-px",
    "[&>[data-slot=button]+[data-slot=button]:is([data-variant=primary],[data-variant=secondary],[data-variant=danger])]:border-s-uui-background",
    "*:data-[slot=button]:first:rounded-s-uui-md *:data-[slot=button]:last:rounded-e-uui-md",
  ],
  vertical: [
    "flex-col [&>[data-slot=button]+[data-slot=button]]:-mt-px",
    "[&>[data-slot=button]+[data-slot=button]:is([data-variant=primary],[data-variant=secondary],[data-variant=danger])]:border-t-uui-background",
    "*:data-[slot=button]:first:rounded-t-uui-md *:data-[slot=button]:last:rounded-b-uui-md",
  ],
};

export interface ButtonGroupProps extends HTMLAttributes<HTMLDivElement> {
  orientation?: "horizontal" | "vertical";
}

/** Une botões relacionados numa peça só. É um `role="group"`: dê um nome com `aria-label` ou `aria-labelledby`. */
export function ButtonGroup({ orientation = "horizontal", className, ...props }: ButtonGroupProps) {
  return (
    // biome-ignore lint/a11y/useSemanticElements: grupo de ações, não um fieldset de formulário
    <div
      role="group"
      data-slot="button-group"
      className={cn("inline-flex align-middle", child, orientations[orientation], className)}
      data-orientation={orientation}
      {...props}
    />
  );
}

export interface ToggleButtonProps extends Omit<ButtonProps, "aria-pressed"> {
  /** Estado ligado (controlado). */
  pressed?: boolean;
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
}

/**
 * Botão de liga e desliga (`aria-pressed`), como negrito ou "favorito". Aceita tudo do `Button`.
 * Para escolha única entre vários, controle o `pressed` de cada um na aplicação.
 */
export const ToggleButton = forwardRef<HTMLButtonElement, ToggleButtonProps>(function ToggleButton(
  { pressed, defaultPressed = false, onPressedChange, variant = "outline", className, onClick, ...props },
  ref,
) {
  const [isPressed, setPressed] = useControlled(pressed, defaultPressed, onPressedChange);
  return (
    <Button
      ref={ref}
      variant={variant}
      aria-pressed={isPressed}
      // Ligado: preenchido, contra o contorno do desligado. Mais específico que o hover das variantes do Button.
      className={cn(
        "aria-pressed:border-uui-primary aria-pressed:bg-uui-primary aria-pressed:text-uui-primary-foreground",
        "aria-pressed:hover:not-data-disabled:bg-uui-primary-hover",
        className,
      )}
      // O Button não chama onClick quando está desabilitado ou em loading, então o estado também não muda.
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) setPressed(!isPressed);
      }}
      {...props}
    />
  );
});
