"use client";

import { Slider as Base } from "@base-ui/react/slider";
import { type CSSProperties, forwardRef, type HTMLAttributes, type ReactElement, type Ref, useEffect, useState } from "react";
import { useFieldControl } from "../field/field";
import { cn } from "../utils/cn";
import { cx } from "../utils/cx";

const thumbClasses = cn(
  "box-border size-5 rounded-full border-2 border-uui-primary bg-uui-surface-elevated shadow-uui-sm select-none",
  "transition-shadow duration-(--uui-duration-fast) ease-uui hover:not-data-disabled:shadow-uui-md data-dragging:shadow-uui-md",
  // O foco está no <input type="range"> escondido dentro do polegar.
  "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-uui-ring",
  "group-aria-invalid/slider:border-uui-error group-aria-invalid/slider:has-focus-visible:outline-uui-error",
  "group-data-disabled/slider:border-uui-input group-data-disabled/slider:bg-uui-muted group-data-disabled/slider:shadow-none",
);

type SliderValue = number | readonly number[];

export interface SliderProps<Value extends SliderValue = SliderValue>
  extends Omit<HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange" | "children" | "style"> {
  /** Valor (controlado). Um número para valor único; `[início, fim]` para intervalo com dois polegares. */
  value?: Value;
  /** Valor inicial (não controlado). Passe `[início, fim]` para o intervalo. */
  defaultValue?: Value;
  /** Chamado a cada mudança, inclusive durante o arrasto. */
  onValueChange?: (value: Value extends number ? number : Value) => void;
  /** Chamado quando a pessoa solta o polegar ou termina de mexer pelo teclado. Bom para buscar ou salvar. */
  onValueCommitted?: (value: Value extends number ? number : Value) => void;
  min?: number;
  max?: number;
  /** De quanto em quanto o valor anda. */
  step?: number;
  /** No intervalo, quantos passos no mínimo separam os dois polegares. */
  minStepsBetweenValues?: number;
  /** Nome do campo no envio de formulário nativo. */
  name?: string;
  disabled?: boolean;
  /** Marca como inválido fora de um `Field`. Dentro de um `Field` com `error` isso é automático. */
  invalid?: boolean;
  /** Mostra o valor atual acima da barra. */
  showValue?: boolean;
  /** Formatação do valor mostrado e lido pelo leitor de tela (moeda, percentual, unidade). */
  format?: Intl.NumberFormatOptions;
  /** Idioma da formatação. Padrão: o do navegador. */
  locale?: Intl.LocalesArgument;
  /** Nomes dos dois polegares do intervalo para leitor de tela. */
  thumbLabels?: readonly [string, string];
  style?: CSSProperties;
}

/**
 * Controle deslizante. Com um número é um valor único; com `[início, fim]` vira intervalo com dois polegares.
 * A ref aponta para o `<input type="range">` do primeiro polegar. Com React Hook Form use `Controller`
 * (`value`, `onValueChange`, `ref`). Dê um nome com `aria-label` ou use dentro de um `Field`.
 */
export const Slider = forwardRef<HTMLInputElement, SliderProps>(function Slider(
  {
    value,
    defaultValue,
    onValueChange,
    onValueCommitted,
    min = 0,
    max = 100,
    step,
    minStepsBetweenValues,
    name,
    disabled,
    invalid,
    showValue,
    format,
    locale,
    thumbLabels = ["Mínimo", "Máximo"],
    className,
    style,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledBy,
    "aria-describedby": describedByProp,
    ...props
  },
  ref,
) {
  const field = useFieldControl();
  const range = Array.isArray(value ?? defaultValue);
  const describedBy = cx(describedByProp, field["aria-describedby"]) || undefined;
  const isInvalid = invalid || field["aria-invalid"] || undefined;

  // O <input type="range"> fica dentro do polegar e o Base UI não deixa escolher o id dele,
  // então o `htmlFor` do Field não o alcança. O nome vem por aria-labelledby: o label do Field
  // é localizado pelo `for` e recebe um id se ainda não tiver (o Base UI faz o mesmo no OTP Field).
  const [fieldLabelId, setFieldLabelId] = useState<string>();
  useEffect(() => {
    if (!field.id) return;
    const label = document.querySelector<HTMLLabelElement>(`label[for="${CSS.escape(field.id)}"]`);
    if (!label) return;
    if (!label.id) label.id = `${field.id}-label`;
    setFieldLabelId(label.id);
  }, [field.id]);
  const labelledBy = ariaLabelledBy ?? (ariaLabel ? undefined : fieldLabelId);

  return (
    <Base.Root
      data-slot="slider"
      className={cn("group/slider grid w-full gap-1 font-uui text-uui-foreground", className)}
      style={style}
      id={field.id}
      value={value}
      defaultValue={defaultValue}
      onValueChange={onValueChange as (value: number | readonly number[]) => void}
      onValueCommitted={onValueCommitted as (value: number | readonly number[]) => void}
      min={min}
      max={max}
      step={step}
      minStepsBetweenValues={minStepsBetweenValues}
      name={name}
      disabled={disabled ?? field.disabled}
      format={format}
      locale={locale}
      aria-label={range ? ariaLabel : undefined}
      aria-labelledby={range ? labelledBy : undefined}
      aria-invalid={isInvalid}
      {...props}
    >
      {showValue && (
        <Base.Value
          data-slot="slider-value"
          className="justify-self-end text-sm leading-normal tabular-nums group-data-disabled/slider:text-uui-muted-foreground"
        />
      )}
      {/* A área de toque é a altura inteira do controle, não só a barra. Metade do polegar de cada lado, para ele não sair nos extremos. */}
      <Base.Control
        data-slot="slider-control"
        className="box-border flex h-uui-control-sm w-full cursor-pointer touch-none items-center px-2.5 select-none group-data-disabled/slider:cursor-not-allowed"
      >
        {/* inset-ring: contorno com contraste de 3:1 para a parte vazia da barra. */}
        <Base.Track data-slot="slider-track" className="h-1.5 w-full rounded-full bg-uui-secondary inset-ring inset-ring-uui-input select-none">
          <Base.Indicator
            data-slot="slider-indicator"
            className="rounded-full bg-uui-primary select-none group-aria-invalid/slider:bg-uui-error group-data-disabled/slider:bg-uui-input"
          />
          {range ? (
            <>
              <Base.Thumb
                index={0}
                inputRef={ref}
                data-slot="slider-thumb"
                className={thumbClasses}
                aria-label={thumbLabels[0]}
                aria-describedby={describedBy}
              />
              <Base.Thumb index={1} data-slot="slider-thumb" className={thumbClasses} aria-label={thumbLabels[1]} aria-describedby={describedBy} />
            </>
          ) : (
            <Base.Thumb
              inputRef={ref}
              data-slot="slider-thumb"
              className={thumbClasses}
              aria-label={ariaLabel}
              aria-labelledby={labelledBy}
              aria-describedby={describedBy}
            />
          )}
        </Base.Track>
      </Base.Control>
    </Base.Root>
  );
}) as <Value extends SliderValue = number>(props: SliderProps<Value> & { ref?: Ref<HTMLInputElement> }) => ReactElement;
