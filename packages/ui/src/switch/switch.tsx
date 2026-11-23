"use client";

import { forwardRef, type InputHTMLAttributes, type ReactNode, useId } from "react";
import { useFieldControl } from "../field/field";
import { cn } from "../utils/cn";
import { cx } from "../utils/cx";

export interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "children" | "role"> {
  /** Rótulo ao lado da chave. Sem ele, dê um nome com `aria-label` ou use dentro de um `Field`. */
  children?: ReactNode;
  /** Texto de ajuda abaixo do rótulo. */
  description?: ReactNode;
  /** Marca como inválido fora de um `Field`. Dentro de um `Field` com `error` isso é automático. */
  invalid?: boolean;
}

/**
 * Chave liga/desliga: um checkbox nativo com `role="switch"`. Use para efeito imediato; para "aceito os termos" use Checkbox.
 * `className` e `style` vão para o elemento raiz; a ref e os demais atributos vão para o `<input>`,
 * então `<Switch {...register("ativo")}>` funciona.
 */
export const Switch = forwardRef<HTMLInputElement, SwitchProps>(function Switch(
  { children, description, invalid, className, style, id: idProp, "aria-describedby": describedBy, ...props },
  ref,
) {
  const field = useFieldControl();
  const ownId = useId();
  const id = idProp ?? field.id ?? ownId;
  const descriptionId = `${ownId}-description`;

  return (
    <span
      data-slot="switch"
      className={cn("inline-grid min-h-6 grid-cols-[auto_1fr] items-start gap-x-2 font-uui text-sm leading-normal text-uui-foreground", className)}
      style={style}
    >
      <input
        ref={ref}
        type="checkbox"
        // biome-ignore lint/a11y/useAriaPropsForRole: o checkbox nativo já expõe o estado marcado; aria-checked seria redundante
        role="switch"
        {...field}
        id={id}
        aria-invalid={invalid || field["aria-invalid"] || undefined}
        aria-describedby={cx(describedBy, field["aria-describedby"], description != null ? descriptionId : null) || undefined}
        data-slot="switch-input"
        className={cn(
          "peer m-0 box-border flex h-6 w-10 cursor-pointer appearance-none items-center rounded-full border border-uui-input bg-uui-muted px-1 text-uui-input",
          "transition-[background-color,border-color] duration-(--uui-duration) ease-uui",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-uui-ring",
          "hover:not-disabled:border-uui-foreground disabled:cursor-not-allowed disabled:opacity-50",
          // O botão deslizante: a posição (não só a cor) mostra o estado.
          // É desenhado com borda, não com fundo, para continuar visível em alto contraste forçado.
          "before:box-border before:size-4 before:rounded-full before:border-8 before:border-solid before:border-current",
          "before:transition-transform before:duration-(--uui-duration) before:ease-uui",
          "checked:border-uui-primary checked:bg-uui-primary checked:text-uui-primary-foreground checked:before:translate-x-4 rtl:checked:before:-translate-x-4",
          "aria-invalid:border-uui-error aria-invalid:focus-visible:outline-uui-error",
        )}
        {...props}
      />
      {children != null && (
        <label
          data-slot="switch-label"
          className="col-start-2 cursor-pointer peer-disabled:cursor-not-allowed peer-disabled:text-uui-muted-foreground"
          htmlFor={id}
        >
          {children}
        </label>
      )}
      {description != null && (
        <span data-slot="switch-description" className="col-start-2 text-uui-muted-foreground" id={descriptionId}>
          {description}
        </span>
      )}
    </span>
  );
});
