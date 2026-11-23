"use client";

import { forwardRef, type InputHTMLAttributes, type ReactNode, useEffect, useId, useImperativeHandle, useRef } from "react";
import { useFieldControl } from "../field/field";
import { cn } from "../utils/cn";
import { cx } from "../utils/cx";

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "children"> {
  /** Rótulo ao lado da caixa. Sem ele, dê um nome com `aria-label` ou use dentro de um `Field`. */
  children?: ReactNode;
  /** Texto de ajuda abaixo do rótulo. */
  description?: ReactNode;
  /** Estado misto ("alguns marcados"). É só visual: quem decide o valor continua sendo `checked`. */
  indeterminate?: boolean;
  /** Marca como inválido fora de um `Field`. Dentro de um `Field` com `error` isso é automático. */
  invalid?: boolean;
}

/**
 * Checkbox nativo com rótulo e descrição. `className` e `style` vão para o elemento raiz;
 * a ref e os demais atributos vão para o `<input>`, então `<Checkbox {...register("aceite")}>` funciona.
 */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { children, description, indeterminate = false, invalid, className, style, id: idProp, "aria-describedby": describedBy, onChange, ...props },
  ref,
) {
  const field = useFieldControl();
  const ownId = useId();
  const id = idProp ?? field.id ?? ownId;
  const descriptionId = `${ownId}-description`;
  const inner = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => inner.current as HTMLInputElement, []);

  // O navegador zera `indeterminate` a cada clique; a prop é que manda, então é reaplicada
  // a cada render e também no onChange (um checkbox não controlado não renderiza de novo ao clicar).
  useEffect(() => {
    if (inner.current) inner.current.indeterminate = indeterminate;
  });

  return (
    <span
      data-slot="checkbox"
      className={cn("inline-grid min-h-6 grid-cols-[auto_1fr] items-start gap-x-2 font-uui text-sm leading-normal text-uui-foreground", className)}
      style={style}
    >
      <input
        ref={inner}
        type="checkbox"
        {...field}
        id={id}
        aria-invalid={invalid || field["aria-invalid"] || undefined}
        aria-describedby={cx(describedBy, field["aria-describedby"], description ? descriptionId : null) || undefined}
        data-slot="checkbox-input"
        className={cn(
          "peer m-0 box-border grid size-5 flex-none cursor-pointer appearance-none place-content-center border border-uui-input bg-uui-surface-elevated",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-uui-ring",
          "hover:not-disabled:border-uui-foreground disabled:cursor-not-allowed disabled:opacity-50",
          "before:scale-0 before:bg-current before:transition-transform before:duration-(--uui-duration-fast) before:ease-uui",
          // Em alto contraste forçado o fundo some: devolve o desenho nativo.
          "forced-colors:appearance-auto forced-colors:before:hidden",
          "rounded-uui-sm text-uui-primary-foreground transition-[background-color,border-color] duration-(--uui-duration-fast) ease-uui",
          // O sinal: um "V" recortado; no estado misto vira um traço.
          "before:size-3 before:[clip-path:polygon(14%_44%,0_65%,43%_100%,100%_22%,84%_8%,40%_68%)]",
          "checked:border-uui-primary checked:bg-uui-primary checked:before:scale-100",
          "indeterminate:border-uui-primary indeterminate:bg-uui-primary indeterminate:before:scale-100 indeterminate:before:[clip-path:inset(40%_8%)]",
          "aria-invalid:border-uui-error aria-invalid:focus-visible:outline-uui-error",
        )}
        {...props}
        onChange={(event) => {
          onChange?.(event);
          event.target.indeterminate = indeterminate;
        }}
      />
      {children != null && (
        <label
          data-slot="checkbox-label"
          className="col-start-2 cursor-pointer peer-disabled:cursor-not-allowed peer-disabled:text-uui-muted-foreground"
          htmlFor={id}
        >
          {children}
        </label>
      )}
      {description != null && (
        <span data-slot="checkbox-description" className="col-start-2 text-uui-muted-foreground" id={descriptionId}>
          {description}
        </span>
      )}
    </span>
  );
});
