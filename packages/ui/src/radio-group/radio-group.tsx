"use client";

import { createContext, type FieldsetHTMLAttributes, forwardRef, type InputHTMLAttributes, type ReactNode, useContext, useId } from "react";
import { useFieldControl } from "../field/field";
import { cn } from "../utils/cn";
import { cx } from "../utils/cx";

interface RadioGroupState {
  name: string;
  value?: string;
  defaultValue?: string;
  required?: boolean;
  invalid?: boolean;
  onValueChange?: (value: string) => void;
}

const RadioGroupContext = createContext<RadioGroupState | null>(null);

export interface RadioGroupProps extends Omit<FieldsetHTMLAttributes<HTMLFieldSetElement>, "defaultValue" | "onChange"> {
  /** A pergunta do grupo. É o nome acessível (vira o `<legend>`). */
  legend: ReactNode;
  /** Esconde o legend visualmente, mantendo-o para leitor de tela. */
  hideLegend?: boolean;
  /** Texto de ajuda, sempre visível. */
  description?: ReactNode;
  /** Mensagem de erro. Quando presente, o grupo fica inválido. */
  error?: ReactNode;
  orientation?: "vertical" | "horizontal";
  /** `name` compartilhado pelos Radio. Gerado sozinho se omitido. */
  name?: string;
  /** Opção marcada (controlado). Com React Hook Form prefira `register` em cada Radio. */
  value?: string;
  /** Opção marcada no início (não controlado). */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  required?: boolean;
}

/**
 * Grupo de opções exclusivas: um `<fieldset role="radiogroup">` com legend, ajuda e erro próprios.
 * Dentro de um `Field`, herda também descrição, erro, obrigatório e desabilitado dele.
 */
export const RadioGroup = forwardRef<HTMLFieldSetElement, RadioGroupProps>(function RadioGroup(
  {
    legend,
    hideLegend,
    description,
    error,
    orientation = "vertical",
    name,
    value,
    defaultValue,
    onValueChange,
    required,
    className,
    children,
    "aria-describedby": describedBy,
    ...props
  },
  ref,
) {
  const { required: fieldRequired, ...field } = useFieldControl();
  const ownId = useId();
  const descriptionId = `${ownId}-description`;
  const errorId = `${ownId}-error`;
  const isRequired = required ?? fieldRequired;
  const invalid = Boolean(error) || field["aria-invalid"];

  return (
    <fieldset
      ref={ref}
      // biome-ignore lint/a11y/noNoninteractiveElementToInteractiveRole: radiogroup é o papel específico permitido para fieldset (ARIA in HTML)
      role="radiogroup"
      {...field}
      aria-invalid={invalid || undefined}
      aria-required={isRequired || undefined}
      aria-describedby={cx(describedBy, field["aria-describedby"], description ? descriptionId : null, error ? errorId : null) || undefined}
      data-slot="radio-group"
      className={cn("group/radio-group m-0 flex min-w-0 flex-col gap-2 border-0 p-0 font-uui text-uui-foreground", className)}
      data-orientation={orientation}
      {...props}
    >
      <legend
        data-slot="radio-group-legend"
        className={cn(
          "p-0 text-sm font-medium leading-normal group-disabled/radio-group:text-uui-muted-foreground",
          // O legend não entra no fluxo flex do fieldset: o respiro vem por margem.
          hideLegend ? "sr-only" : "mb-2",
        )}
      >
        {legend}
        {isRequired && (
          <span className="text-uui-error" aria-hidden="true">
            {" *"}
          </span>
        )}
      </legend>
      {description && (
        <p data-slot="radio-group-description" className="m-0 text-sm leading-normal text-uui-muted-foreground" id={descriptionId}>
          {description}
        </p>
      )}
      <div
        data-slot="radio-group-options"
        className="flex flex-col gap-2 group-data-[orientation=horizontal]/radio-group:flex-row group-data-[orientation=horizontal]/radio-group:flex-wrap group-data-[orientation=horizontal]/radio-group:gap-x-6"
      >
        <RadioGroupContext.Provider value={{ name: name ?? ownId, value, defaultValue, required: isRequired, invalid, onValueChange }}>
          {children}
        </RadioGroupContext.Provider>
      </div>
      {error && (
        <p data-slot="radio-group-error" className="m-0 text-sm leading-normal text-uui-error" id={errorId} role="alert">
          {error}
        </p>
      )}
    </fieldset>
  );
});

export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "children" | "value"> {
  /** Valor enviado quando esta opção está marcada. */
  value: string;
  /** Rótulo da opção. */
  children?: ReactNode;
  /** Texto de ajuda abaixo do rótulo. */
  description?: ReactNode;
}

/**
 * Uma opção do `RadioGroup` (radio nativo). `className` e `style` vão para o elemento raiz;
 * a ref e os demais atributos vão para o `<input>`: `<Radio {...register("plano")} value="pro">`.
 */
export const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio(
  { value, children, description, className, style, id: idProp, onChange, "aria-describedby": describedBy, ...props },
  ref,
) {
  const group = useContext(RadioGroupContext);
  const ownId = useId();
  const id = idProp ?? ownId;
  const descriptionId = `${ownId}-description`;
  const checked =
    group?.value !== undefined
      ? { checked: group.value === value }
      : group?.defaultValue !== undefined
        ? { defaultChecked: group.defaultValue === value }
        : null;

  return (
    <span
      data-slot="radio"
      className={cn("inline-grid min-h-6 grid-cols-[auto_1fr] items-start gap-x-2 font-uui text-sm leading-normal text-uui-foreground", className)}
      style={style}
    >
      <input
        ref={ref}
        type="radio"
        id={id}
        name={group?.name}
        required={group?.required}
        value={value}
        {...checked}
        aria-describedby={cx(describedBy, description != null ? descriptionId : null) || undefined}
        data-slot="radio-input"
        className={cn(
          "peer m-0 box-border grid size-5 flex-none cursor-pointer appearance-none place-content-center border border-uui-input bg-uui-surface-elevated",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-uui-ring",
          "hover:not-disabled:border-uui-foreground disabled:cursor-not-allowed disabled:opacity-50",
          "before:scale-0 before:bg-current before:transition-transform before:duration-(--uui-duration-fast) before:ease-uui",
          // Em alto contraste forçado o fundo some: devolve o desenho nativo.
          "forced-colors:appearance-auto forced-colors:before:hidden",
          "rounded-full text-uui-primary transition-[border-color] duration-(--uui-duration-fast) ease-uui",
          "before:size-2.5 before:rounded-full checked:border-uui-primary checked:before:scale-100",
          group?.invalid && "border-uui-error checked:border-uui-error hover:not-disabled:border-uui-error focus-visible:outline-uui-error",
        )}
        {...props}
        onChange={(event) => {
          onChange?.(event);
          group?.onValueChange?.(event.target.value);
        }}
      />
      {children != null && (
        <label
          data-slot="radio-label"
          className="col-start-2 cursor-pointer peer-disabled:cursor-not-allowed peer-disabled:text-uui-muted-foreground"
          htmlFor={id}
        >
          {children}
        </label>
      )}
      {description != null && (
        <span data-slot="radio-description" className="col-start-2 text-uui-muted-foreground" id={descriptionId}>
          {description}
        </span>
      )}
    </span>
  );
});
