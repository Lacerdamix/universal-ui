"use client";

import { createContext, type HTMLAttributes, type ReactNode, useContext, useId } from "react";
import { cn } from "../utils/cn";

interface FieldControl {
  id: string;
  "aria-describedby"?: string;
  "aria-invalid"?: true;
  required?: boolean;
  disabled?: boolean;
}

const FieldContext = createContext<FieldControl | null>(null);

/**
 * Props que um controle (Input, Select, Textarea...) deve espalhar em si para ficar ligado ao
 * `Field` em volta: id, aria-describedby, aria-invalid, required e disabled. Fora de um Field devolve {}.
 */
export function useFieldControl(): Partial<FieldControl> {
  return useContext(FieldContext) ?? {};
}

export interface FieldProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  label: ReactNode;
  /** Texto de ajuda, sempre visível. */
  description?: ReactNode;
  /** Mensagem de erro. Quando presente, o controle fica inválido. Aceita `errors.campo?.message` do React Hook Form. */
  error?: ReactNode;
  required?: boolean;
  disabled?: boolean;
  /** Esconde o label visualmente, mantendo-o para leitor de tela. */
  hideLabel?: boolean;
  /** O controle: um único Input, Select, Textarea etc. */
  children: ReactNode;
}

/** Liga label, ajuda e erro a um controle. Não valida nada: a validação é da aplicação. */
export function Field({ label, description, error, required, disabled, hideLabel, className, children, ...props }: FieldProps) {
  const id = useId();
  const descriptionId = `${id}-description`;
  const errorId = `${id}-error`;
  const describedBy = [description ? descriptionId : null, error ? errorId : null].filter(Boolean).join(" ");
  const control: FieldControl = {
    id,
    "aria-describedby": describedBy || undefined,
    "aria-invalid": error ? true : undefined,
    required,
    disabled,
  };

  return (
    <div
      data-slot="field"
      className={cn("group/field flex flex-col gap-1 font-uui text-uui-foreground", className)}
      data-invalid={error ? "" : undefined}
      data-disabled={disabled ? "" : undefined}
      {...props}
    >
      <label
        data-slot="field-label"
        className={cn("text-sm font-medium leading-normal group-data-disabled/field:text-uui-muted-foreground", hideLabel && "sr-only")}
        htmlFor={id}
      >
        {label}
        {required && (
          <span className="text-uui-error" aria-hidden="true">
            {" *"}
          </span>
        )}
      </label>
      <FieldContext.Provider value={control}>{children}</FieldContext.Provider>
      {description && (
        <p data-slot="field-description" className="m-0 text-sm leading-normal text-uui-muted-foreground" id={descriptionId}>
          {description}
        </p>
      )}
      {error && (
        <p data-slot="field-error" className="m-0 text-sm leading-normal text-uui-error" id={errorId} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
