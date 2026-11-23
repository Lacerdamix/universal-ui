"use client";

import { forwardRef, type SelectHTMLAttributes } from "react";
import { useFieldControl } from "../field/field";
import { inputClasses, inputSizes } from "../input/input";
import { cn } from "../utils/cn";

export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "size" | "multiple"> {
  size?: "sm" | "md" | "lg";
  /** Marca como inválido fora de um `Field`. Dentro de um `Field` com `error` isso é automático. */
  invalid?: boolean;
  /** Texto mostrado enquanto nada foi escolhido. Vira uma opção vazia que não pode ser selecionada de volta. */
  placeholder?: string;
}

/**
 * Select nativo estilizado: as opções são `<option>` e `<optgroup>` comuns, e no celular abre o seletor do sistema.
 * `className` e `style` vão para o elemento raiz; a ref e os demais atributos vão para o `<select>`,
 * então `<Select {...register("uf")}>` funciona. Para lista com busca use o Combobox.
 */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { size = "md", invalid, placeholder, className, style, children, defaultValue, ...props },
  ref,
) {
  const field = useFieldControl();
  return (
    <span data-slot="select" className={cn("relative block w-full text-uui-foreground", className)} style={style} data-size={size}>
      <select
        ref={ref}
        {...field}
        aria-invalid={invalid || field["aria-invalid"] || undefined}
        data-slot="select-control"
        className={cn(
          inputClasses,
          inputSizes[size],
          // À direita sobra espaço para a seta.
          "cursor-pointer appearance-none text-ellipsis pr-[calc(var(--uui-control-padding)+1.5rem)]",
          // O <select> casa com :read-only; anula o fundo de somente leitura do Input e devolve o hover.
          "read-only:bg-uui-surface-elevated hover:not-disabled:border-uui-foreground",
          // Placeholder à mostra: mesma cor do placeholder do Input. A lista aberta não herda esse tom.
          "has-[option[data-placeholder]:checked]:text-uui-muted-foreground",
          "[&_optgroup]:bg-uui-surface-elevated [&_optgroup]:text-uui-foreground [&_option]:bg-uui-surface-elevated [&_option]:text-uui-foreground",
        )}
        // Sem valor inicial, o navegador escolheria a primeira opção habilitada em vez do placeholder.
        defaultValue={defaultValue ?? (placeholder !== undefined && props.value === undefined ? "" : undefined)}
        {...props}
      >
        {placeholder !== undefined && (
          <option value="" disabled hidden data-placeholder="">
            {placeholder}
          </option>
        )}
        {children}
      </select>
      <svg
        data-slot="select-arrow"
        className="pointer-events-none absolute top-1/2 right-uui-control-x size-4 -translate-y-1/2 text-uui-muted-foreground"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M6 9l6 6 6-6" />
      </svg>
    </span>
  );
});
