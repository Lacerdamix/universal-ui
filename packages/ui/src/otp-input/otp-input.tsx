"use client";

import { OTPField } from "@base-ui/react/otp-field";
import { forwardRef, type HTMLAttributes, useId, useMemo } from "react";
import { useFieldControl } from "../field/field";
import { inputClasses } from "../input/input";
import { cn } from "../utils/cn";
import { cx } from "../utils/cx";

// Cada casa é um quadrado da altura do controle; encolhe em telas estreitas em vez de estourar a largura.
const slotSizes = {
  md: "h-uui-control w-uui-control basis-uui-control text-lg",
  lg: "h-uui-control-lg w-uui-control-lg basis-uui-control-lg text-xl",
} as const;

export interface OtpInputProps extends Omit<HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange" | "children"> {
  /** Quantidade de casas do código. */
  length?: number;
  /** Código digitado até agora (controlado). */
  value?: string;
  /** Código inicial (não controlado). */
  defaultValue?: string;
  /** Chamado a cada mudança, com o código parcial. */
  onValueChange?: (value: string) => void;
  /** Chamado quando todas as casas ficam preenchidas (digitando ou colando). Bom lugar para enviar a verificação. */
  onValueComplete?: (value: string) => void;
  /** O que cada casa aceita. O que não se encaixa é descartado, inclusive ao colar. */
  validationType?: "numeric" | "alpha" | "alphanumeric" | "none";
  /** Esconde os caracteres, como em um campo de senha. */
  mask?: boolean;
  /** Envia o formulário em volta assim que o código fica completo. */
  autoSubmit?: boolean;
  /** Nome do campo no envio de formulário nativo (o código inteiro vai em um input oculto). */
  name?: string;
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  /** Marca como inválido fora de um `Field`. Dentro de um `Field` com `error` isso é automático. */
  invalid?: boolean;
  size?: "md" | "lg";
  /** Nome das casas a partir da segunda para leitor de tela (a primeira leva o nome do campo). */
  slotLabel?: (position: number, length: number) => string;
}

const defaultSlotLabel = (position: number, length: number) => `Caractere ${position} de ${length}`;

/**
 * Código de verificação em casas separadas: avança sozinho ao digitar, aceita colar o código inteiro
 * e pede o preenchimento automático do SMS (`autocomplete="one-time-code"`). Não confere o código: devolve o texto.
 * A ref aponta para a primeira casa. Com React Hook Form use `Controller` (`value`, `onValueChange`, `ref`).
 */
export const OtpInput = forwardRef<HTMLInputElement, OtpInputProps>(function OtpInput(
  {
    length = 6,
    value,
    defaultValue,
    onValueChange,
    onValueComplete,
    validationType = "numeric",
    mask,
    autoSubmit,
    name,
    id: idProp,
    disabled,
    readOnly,
    required,
    invalid,
    size = "md",
    slotLabel = defaultSlotLabel,
    className,
    "aria-describedby": describedBy,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledBy,
    ...props
  },
  ref,
) {
  const field = useFieldControl();
  const id = idProp ?? field.id;
  const isInvalid = invalid || field["aria-invalid"] || undefined;
  // O Base UI só nomeia o grupo e a primeira casa por <label> ou aria-labelledby. Para o `aria-label`
  // continuar funcionando fora de um Field, o texto vai para um elemento oculto referenciado pelos dois.
  const labelId = useId();
  const labelledBy = ariaLabel ? labelId : ariaLabelledBy;
  const positions = useMemo(() => Array.from({ length }, (_, index) => index + 1), [length]);

  return (
    <OTPField.Root
      data-slot="otp-input"
      className={cn("flex max-w-full gap-2", className)}
      data-size={size}
      id={id}
      length={length}
      name={name}
      value={value}
      defaultValue={defaultValue}
      onValueChange={onValueChange}
      onValueComplete={onValueComplete}
      validationType={validationType}
      mask={mask}
      autoSubmit={autoSubmit}
      disabled={disabled ?? field.disabled}
      readOnly={readOnly}
      required={required ?? field.required}
      aria-invalid={isInvalid}
      aria-describedby={cx(describedBy, field["aria-describedby"]) || undefined}
      aria-labelledby={labelledBy}
      {...props}
    >
      {ariaLabel && (
        <span id={labelId} hidden>
          {ariaLabel}
        </span>
      )}
      {positions.map((position) => (
        <OTPField.Input
          key={position}
          ref={position === 1 ? ref : undefined}
          data-slot="otp-input-slot"
          className={cn(inputClasses, "min-w-0 grow-0 shrink p-0 text-center font-uui-mono leading-none", slotSizes[size])}
          aria-invalid={isInvalid}
          // A primeira casa leva o nome do campo (label do Field ou aria-label); as outras dizem a posição.
          aria-labelledby={position === 1 ? labelledBy : undefined}
          aria-label={position === 1 ? undefined : slotLabel(position, length)}
        />
      ))}
    </OTPField.Root>
  );
});
