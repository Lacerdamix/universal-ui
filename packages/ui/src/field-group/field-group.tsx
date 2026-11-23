"use client";

import { type FieldsetHTMLAttributes, forwardRef, type ReactNode, useId } from "react";
import { cn } from "../utils/cn";
import { cx } from "../utils/cx";

// Mobile primeiro: uma coluna. As colunas entram conforme o grupo (não a tela) ganha largura.
const gridColumns = {
  1: "",
  2: "@min-[30rem]:grid-cols-2",
  3: "@min-[30rem]:grid-cols-2 @min-[45rem]:grid-cols-3",
  4: "@min-[30rem]:grid-cols-2 @min-[45rem]:grid-cols-3 @min-[60rem]:grid-cols-4",
} as const;

export interface FieldGroupProps extends FieldsetHTMLAttributes<HTMLFieldSetElement> {
  /** Título do grupo. É o nome acessível (vira o `<legend>`). */
  legend: ReactNode;
  /** Esconde o legend visualmente, mantendo-o para leitor de tela. */
  hideLegend?: boolean;
  /** Texto de apoio abaixo do título. */
  description?: ReactNode;
  /** Máximo de colunas quando há largura. Em espaço estreito os campos empilham sozinhos. */
  columns?: 1 | 2 | 3 | 4;
  /** Os campos (`Field`) do grupo. Para um campo ocupar a linha inteira: `style={{ gridColumn: "1 / -1" }}`. */
  children: ReactNode;
}

/**
 * Agrupa campos relacionados (endereço, dados pessoais) em um `<fieldset>` com legend, descrição e grade responsiva.
 * A grade responde à largura do próprio grupo, não da tela, então funciona igual dentro de um modal ou de uma coluna.
 * `disabled` desabilita todos os campos de dentro.
 */
export const FieldGroup = forwardRef<HTMLFieldSetElement, FieldGroupProps>(function FieldGroup(
  { legend, hideLegend, description, columns = 2, className, children, "aria-describedby": describedBy, ...props },
  ref,
) {
  const descriptionId = `${useId()}-description`;
  return (
    <fieldset
      ref={ref}
      data-slot="field-group"
      className={cn("group/field-group m-0 min-w-0 border-0 p-0 font-uui text-uui-foreground", className)}
      aria-describedby={cx(describedBy, description ? descriptionId : null) || undefined}
      {...props}
    >
      <legend
        data-slot="field-group-legend"
        className={cn(
          "p-0 font-uui-display text-base font-uui-heading leading-tight group-disabled/field-group:text-uui-muted-foreground",
          hideLegend && "sr-only",
        )}
      >
        {legend}
      </legend>
      {description && (
        <p data-slot="field-group-description" className="mt-1 mb-0 text-sm leading-normal text-uui-muted-foreground" id={descriptionId}>
          {description}
        </p>
      )}
      {/* O contêiner é uma div porque <fieldset> tem caixa interna própria e nem todo navegador o aceita como contêiner.
          Só há respiro acima da grade quando existe algo visível antes dela. */}
      <div data-slot="field-group-body" className={cn("@container", (!hideLegend || description) && "mt-4")}>
        <div data-slot="field-group-fields" className={cn("grid grid-cols-1 items-start gap-uui-gap", gridColumns[columns])} data-columns={columns}>
          {children}
        </div>
      </div>
    </fieldset>
  );
});
