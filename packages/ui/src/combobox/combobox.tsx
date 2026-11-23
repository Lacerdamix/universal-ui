"use client";

import { Combobox as Base } from "@base-ui/react/combobox";
import { type CSSProperties, forwardRef, type InputHTMLAttributes, type ReactNode, useEffect, useMemo, useState } from "react";
import { useFieldControl } from "../field/field";
import { cn } from "../utils/cn";
import { cx } from "../utils/cx";

// A caixa do campo imita o Input, mas é um <div> (casaria com :read-only), então os estados vêm dos data attributes do Base UI.
const boxSizes = { sm: "min-h-uui-control-sm text-sm", md: "min-h-uui-control text-base", lg: "min-h-uui-control-lg text-lg" } as const;

const buttonClasses = cn(
  "m-0 inline-flex flex-none cursor-pointer items-center justify-center rounded-uui-sm border-0 bg-transparent p-0 text-uui-muted-foreground",
  "hover:not-data-disabled:not-disabled:bg-uui-accent hover:not-data-disabled:not-disabled:text-uui-foreground",
  "focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-uui-ring",
  "disabled:cursor-not-allowed data-disabled:cursor-not-allowed",
);

export interface ComboboxOption {
  /** Identificador guardado em `value` e enviado no formulário. */
  value: string;
  /** Texto mostrado na lista e usado na busca. */
  label: string;
  disabled?: boolean;
}

interface ComboboxCommonProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "defaultValue" | "onChange" | "size" | "style" | "multiple"> {
  /** As opções. A busca filtra pelo `label`, sem diferenciar acento nem maiúscula. */
  options: readonly ComboboxOption[];
  size?: "sm" | "md" | "lg";
  /** Marca como inválido fora de um `Field`. Dentro de um `Field` com `error` isso é automático. */
  invalid?: boolean;
  /** Mostrado na lista quando a busca não acha nada. */
  emptyText?: ReactNode;
  /** Nome do botão que limpa a seleção. */
  clearLabel?: string;
  /** Nome do botão que abre e fecha a lista. */
  toggleLabel?: string;
  /** Na seleção múltipla, nome do grupo de itens escolhidos para leitor de tela. */
  selectedLabel?: string;
  /** Na seleção múltipla, nome do botão de remover de cada item escolhido. */
  removeLabel?: (label: string) => string;
  style?: CSSProperties;
}

export interface ComboboxSingleProps extends ComboboxCommonProps {
  multiple?: false;
  /** `value` da opção escolhida (controlado). `null` é nada escolhido. */
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
}

export interface ComboboxMultipleProps extends ComboboxCommonProps {
  /** Permite escolher várias opções; as escolhidas viram chips dentro do campo. */
  multiple: true;
  /** `value` das opções escolhidas (controlado). */
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
}

export type ComboboxProps = ComboboxSingleProps | ComboboxMultipleProps;

const xIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

const checkIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

/**
 * Seleção com busca: digitar filtra a lista, as setas navegam e Enter escolhe. Só aceita valores da lista
 * (não é campo de texto livre). Com `multiple`, as escolhas viram chips removíveis.
 * Guarda o `value` das opções, não os objetos. Com React Hook Form use `Controller` (`value`, `onValueChange`, `ref`).
 * `className` e `style` vão para a caixa do campo; a ref e os demais atributos vão para o `<input>`.
 */
export const Combobox = forwardRef<HTMLInputElement, ComboboxProps>(function Combobox(
  {
    options,
    multiple = false,
    value,
    defaultValue,
    onValueChange,
    size = "md",
    invalid,
    emptyText = "Nenhum resultado.",
    clearLabel = "Limpar seleção",
    toggleLabel = "Abrir lista",
    selectedLabel = "Selecionados",
    removeLabel = (label) => `Remover ${label}`,
    name,
    id,
    disabled,
    readOnly,
    required,
    placeholder,
    className,
    style,
    "aria-describedby": describedBy,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledBy,
    ...props
  },
  ref,
) {
  const field = useFieldControl();
  const isInvalid = invalid || field["aria-invalid"] || undefined;
  const inputId = id ?? field.id;

  // Com a lista aberta o Base UI põe aria-hidden em tudo que está fora dela, inclusive no <label>.
  // Uma referência direta por aria-labelledby continua valendo, então o label ligado pelo `for`
  // é localizado e recebe um id se ainda não tiver (o Base UI faz o mesmo no OTP Field).
  const [labelId, setLabelId] = useState<string>();
  useEffect(() => {
    if (!inputId) return;
    const label = document.querySelector<HTMLLabelElement>(`label[for="${CSS.escape(inputId)}"]`);
    if (!label) return;
    if (!label.id) label.id = `${inputId}-label`;
    setLabelId(label.id);
  }, [inputId]);
  // A coleção faz a seleção trabalhar com o `value` (id) e a busca com o `label`.
  const items = useMemo(() => Base.createItems([...options], { getValue: (option) => option.value, getLabel: (option) => option.label }), [options]);
  const labels = useMemo(() => new Map(options.map((option) => [option.value, option.label])), [options]);

  const input = (hasSelection: boolean) => (
    <Base.Input
      ref={ref}
      data-slot="combobox-input"
      // outline-none: o substituto é o contorno na caixa inteira.
      className={cn(
        "m-0 box-border min-h-6 min-w-16 flex-1 border-0 bg-transparent p-0 text-inherit [font:inherit] text-ellipsis outline-none",
        "placeholder:text-uui-muted-foreground placeholder:opacity-100 disabled:cursor-not-allowed",
      )}
      id={inputId}
      // Com chips à mostra o placeholder só atrapalha.
      placeholder={hasSelection ? undefined : placeholder}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy ?? (ariaLabel ? undefined : labelId)}
      aria-invalid={isInvalid}
      aria-describedby={cx(describedBy, field["aria-describedby"]) || undefined}
      {...props}
    />
  );

  return (
    <Base.Root
      items={items}
      multiple={multiple}
      value={value as never}
      defaultValue={defaultValue as never}
      onValueChange={onValueChange as never}
      name={name}
      disabled={disabled ?? field.disabled}
      readOnly={readOnly}
      required={required ?? field.required}
    >
      <Base.InputGroup
        data-slot="combobox"
        className={cn(
          "box-border flex w-full cursor-text items-center gap-1 rounded-uui-md border border-uui-input bg-uui-surface-elevated pr-1 pl-uui-control-x",
          "font-uui leading-normal text-uui-foreground transition-[border-color] duration-(--uui-duration-fast) ease-uui",
          "hover:not-data-disabled:not-data-readonly:border-uui-foreground",
          // O contorno de foco do input aparece na caixa inteira.
          "has-[[data-slot=combobox-input]:focus-visible]:border-uui-ring has-[[data-slot=combobox-input]:focus-visible]:outline-2",
          "has-[[data-slot=combobox-input]:focus-visible]:outline-offset-1 has-[[data-slot=combobox-input]:focus-visible]:outline-uui-ring",
          "data-readonly:bg-uui-muted data-disabled:cursor-not-allowed data-disabled:bg-uui-muted data-disabled:text-uui-muted-foreground",
          "data-invalid:border-uui-error data-invalid:has-[[data-slot=combobox-input]:focus-visible]:outline-uui-error",
          boxSizes[size],
          className,
        )}
        style={style}
        data-size={size}
        data-invalid={isInvalid ? "" : undefined}
      >
        {multiple ? (
          <Base.Value>
            {(selected: string[]) => (
              <Base.Chips
                data-slot="combobox-chips"
                className="flex min-w-0 flex-1 flex-wrap items-center gap-1 py-1"
                aria-label={selected.length > 0 ? selectedLabel : undefined}
              >
                {selected.map((item) => {
                  const label = labels.get(item) ?? item;
                  return (
                    <Base.Chip
                      key={item}
                      data-slot="combobox-chip"
                      className={cn(
                        "inline-flex min-h-6 max-w-full cursor-default items-center gap-1 rounded-uui-sm bg-uui-secondary pl-2 text-sm leading-tight text-uui-secondary-foreground",
                        // Chip alcançado pelas setas a partir do input.
                        "focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-uui-ring",
                        "data-highlighted:outline-2 data-highlighted:outline-offset-1 data-highlighted:outline-uui-ring",
                      )}
                      aria-label={label}
                    >
                      <span data-slot="combobox-chip-text" className="truncate">
                        {label}
                      </span>
                      <Base.ChipRemove data-slot="combobox-chip-remove" className={cn(buttonClasses, "size-6 [&_svg]:size-3")} aria-label={removeLabel(label)}>
                        {xIcon}
                      </Base.ChipRemove>
                    </Base.Chip>
                  );
                })}
                {input(selected.length > 0)}
              </Base.Chips>
            )}
          </Base.Value>
        ) : (
          input(false)
        )}
        <Base.Clear data-slot="combobox-clear" className={cn(buttonClasses, "size-7 [&_svg]:size-4")} aria-label={clearLabel}>
          {xIcon}
        </Base.Clear>
        <Base.Trigger data-slot="combobox-trigger" className={cn(buttonClasses, "size-7 [&_svg]:size-4")} aria-label={toggleLabel}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </Base.Trigger>
      </Base.InputGroup>
      <Base.Portal>
        <Base.Positioner data-slot="combobox-positioner" className="z-(--uui-z-popover) outline-0" sideOffset={4} align="start">
          <Base.Popup
            data-slot="combobox-popup"
            className={cn(
              "box-border w-(--anchor-width) max-w-(--available-width) origin-(--transform-origin) rounded-uui-md border border-uui-border bg-uui-surface-elevated",
              "font-uui text-sm leading-normal text-uui-foreground shadow-uui-md",
              "transition-[opacity,scale] duration-(--uui-duration-fast) ease-uui",
              "data-starting-style:scale-[0.98] data-starting-style:opacity-0 data-ending-style:scale-[0.98] data-ending-style:opacity-0",
            )}
          >
            {/* O elemento precisa ficar sempre montado (é uma região viva); o respiro só existe quando há texto. */}
            <Base.Empty data-slot="combobox-empty" className="not-empty:p-3 not-empty:text-uui-muted-foreground">
              {emptyText}
            </Base.Empty>
            <Base.List
              data-slot="combobox-list"
              className="box-border max-h-[min(20rem,var(--available-height))] scroll-py-1 overflow-y-auto overscroll-contain p-1 outline-0 data-empty:p-0"
            >
              {(option: ComboboxOption) => (
                <Base.Item
                  key={option.value}
                  value={option.value}
                  disabled={option.disabled}
                  data-slot="combobox-item"
                  className={cn(
                    "grid min-h-uui-control-sm cursor-default grid-cols-[1rem_1fr] items-center gap-2 rounded-uui-sm px-2 py-1 outline-0 select-none",
                    // Realce do teclado e do mouse.
                    "data-highlighted:bg-uui-accent data-highlighted:text-uui-accent-foreground data-selected:font-medium",
                    "data-disabled:cursor-not-allowed data-disabled:text-uui-muted-foreground",
                  )}
                >
                  <Base.ItemIndicator data-slot="combobox-item-check" className="col-start-1 inline-flex [&_svg]:size-4">
                    {checkIcon}
                  </Base.ItemIndicator>
                  <span data-slot="combobox-item-text" className="col-start-2 min-w-0 wrap-anywhere">
                    {option.label}
                  </span>
                </Base.Item>
              )}
            </Base.List>
          </Base.Popup>
        </Base.Positioner>
      </Base.Portal>
    </Base.Root>
  );
});
