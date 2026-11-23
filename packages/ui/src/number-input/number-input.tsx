"use client";

import { NumberField } from "@base-ui/react/number-field";
import { type CSSProperties, forwardRef, type InputHTMLAttributes } from "react";
import { useFieldControl } from "../field/field";
import { Input } from "../input/input";
import { cn } from "../utils/cn";
import { cx } from "../utils/cx";

const stepClasses = cn(
  "m-0 box-border inline-flex flex-none cursor-pointer items-center justify-center p-0 select-none [&_svg]:size-4",
  "border border-uui-input bg-uui-surface-elevated text-uui-foreground transition-[background-color] duration-(--uui-duration-fast) ease-uui",
  "hover:not-data-disabled:not-data-readonly:bg-uui-accent",
  "focus-visible:z-2 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-uui-ring",
  // Desabilitado, somente leitura ou no limite (mínimo ou máximo).
  "disabled:cursor-not-allowed disabled:bg-uui-muted disabled:text-uui-muted-foreground",
  "data-disabled:cursor-not-allowed data-disabled:bg-uui-muted data-disabled:text-uui-muted-foreground",
  "data-readonly:cursor-not-allowed data-readonly:bg-uui-muted data-readonly:text-uui-muted-foreground",
);
const stepSizes = { sm: "size-uui-control-sm", md: "size-uui-control", lg: "size-uui-control-lg" } as const;

export interface NumberInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "defaultValue" | "onChange" | "type" | "size" | "min" | "max" | "step" | "style"> {
  /** Valor numérico (controlado). `null` é o campo vazio. */
  value?: number | null;
  /** Valor inicial (não controlado). */
  defaultValue?: number;
  /** Chamado a cada mudança, com o número já interpretado (ou `null` se o campo ficou vazio). */
  onValueChange?: (value: number | null) => void;
  /** Menor valor aceito. Os botões e as setas param nele; o que for digitado fora é ajustado ao sair do campo. */
  min?: number;
  /** Maior valor aceito. */
  max?: number;
  /** Quanto os botões e as setas somam ou subtraem. */
  step?: number;
  /** Formatação do valor mostrado, no padrão do `Intl.NumberFormat` (casas decimais, moeda, percentual). */
  format?: Intl.NumberFormatOptions;
  /** Idioma da formatação e da digitação (ex.: "pt-BR" usa vírgula decimal). Padrão: o do navegador. */
  locale?: Intl.LocalesArgument;
  size?: "sm" | "md" | "lg";
  /** Marca como inválido fora de um `Field`. Dentro de um `Field` com `error` isso é automático. */
  invalid?: boolean;
  /** Nome do botão de mais para leitor de tela. */
  incrementLabel?: string;
  /** Nome do botão de menos para leitor de tela. */
  decrementLabel?: string;
  style?: CSSProperties;
}

/**
 * Campo numérico com botões de mais e menos, setas do teclado, mínimo, máximo e passo.
 * O valor é um `number` (não texto): com React Hook Form use `Controller`, ligando `value`, `onValueChange`, `onBlur` e `ref`.
 * `className` e `style` vão para o elemento raiz; a ref e os demais atributos vão para o `<input>` visível.
 */
export const NumberInput = forwardRef<HTMLInputElement, NumberInputProps>(function NumberInput(
  {
    value,
    defaultValue,
    onValueChange,
    min,
    max,
    step,
    format,
    locale,
    size = "md",
    invalid,
    incrementLabel = "Aumentar",
    decrementLabel = "Diminuir",
    name,
    id,
    disabled,
    readOnly,
    required,
    className,
    style,
    "aria-describedby": describedBy,
    "aria-roledescription": roleDescription = "Campo numérico",
    ...props
  },
  ref,
) {
  const field = useFieldControl();
  return (
    <NumberField.Root
      data-slot="number-input"
      className={cn("block w-full", className)}
      style={style}
      data-size={size}
      id={id ?? field.id}
      name={name}
      value={value}
      defaultValue={defaultValue}
      onValueChange={onValueChange}
      min={min}
      max={max}
      step={step}
      format={format}
      locale={locale}
      disabled={disabled ?? field.disabled}
      readOnly={readOnly}
      required={required ?? field.required}
    >
      <NumberField.Group data-slot="number-input-group" className="flex">
        <NumberField.Decrement
          data-slot="number-input-decrement"
          // -mr-px: divide a borda com o campo.
          className={cn(stepClasses, stepSizes[size], "-mr-px rounded-l-uui-md")}
          aria-label={decrementLabel}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M5 12h14" />
          </svg>
        </NumberField.Decrement>
        <NumberField.Input
          ref={ref}
          render={
            <Input
              size={size}
              // O campo fica no meio, colado nos botões; contorno de foco e borda de erro ficam por cima deles.
              className="relative min-w-0 flex-1 rounded-none text-center tabular-nums hover:z-1 focus-visible:z-1 aria-invalid:z-1"
            />
          }
          aria-invalid={invalid || field["aria-invalid"] || undefined}
          aria-describedby={cx(describedBy, field["aria-describedby"]) || undefined}
          aria-roledescription={roleDescription}
          {...props}
        />
        <NumberField.Increment
          data-slot="number-input-increment"
          className={cn(stepClasses, stepSizes[size], "-ml-px rounded-r-uui-md")}
          aria-label={incrementLabel}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M12 5v14M5 12h14" />
          </svg>
        </NumberField.Increment>
      </NumberField.Group>
    </NumberField.Root>
  );
});
