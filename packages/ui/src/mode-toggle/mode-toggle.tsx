"use client";

import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../utils/cn";

export interface ModeToggleOption<V extends string = string> {
  /** Valor do modo (ex.: "familia", "ministerio"). */
  value: V;
  /** Nome do modo, sempre usado como nome acessível do botão. */
  label: string;
  /** Ícone do modo. No `compact`, é o que aparece nos modos que não estão ativos. */
  icon?: ReactNode;
}

export interface ModeToggleProps<V extends string = string> extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Modos que a pessoa tem. Com menos de dois, o alternador não aparece. Quem decide os modos é o servidor, não a tela. */
  options: ModeToggleOption<V>[];
  /** Modo ativo (controlado). */
  value: V;
  /** Chamado só quando a pessoa escolhe um modo diferente do ativo. */
  onValueChange: (value: V) => void;
  /** `full`: todos os nomes à vista, ocupando a largura. `compact`: cabe na barra do topo do celular; os modos inativos mostram só o ícone. */
  variant?: "full" | "compact";
  /** Nome acessível do grupo. */
  label?: string;
}

/**
 * Alternador de modo do aplicativo (ex.: Família / Ministério, Voluntário / Gestão).
 * Some quando a pessoa tem um modo só. Não guarda estado nem decide permissão: recebe os modos e devolve a escolha.
 * O modo ativo fica preenchido com a cor principal e com `aria-pressed`, então a marcação não depende só da cor.
 */
export function ModeToggle<V extends string = string>({
  options,
  value,
  onValueChange,
  variant = "full",
  label = "Modo do aplicativo",
  className,
  style,
  ...props
}: ModeToggleProps<V>) {
  if (options.length < 2) return null;
  const compact = variant === "compact";
  const index = Math.max(
    0,
    options.findIndex((o) => o.value === value),
  );

  return (
    // biome-ignore lint/a11y/useSemanticElements: grupo de botões de alternância, não um fieldset de formulário
    <div
      role="group"
      aria-label={label}
      data-slot="mode-toggle"
      data-variant={variant}
      className={cn("relative box-border rounded-full border border-uui-border bg-uui-muted p-1 font-uui", compact ? "inline-flex" : "grid w-full", className)}
      style={compact ? style : { gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))`, ...style }}
      {...props}
    >
      {!compact && (
        <span
          aria-hidden="true"
          data-slot="mode-toggle-indicator"
          className={cn(
            "pointer-events-none absolute top-1 bottom-1 left-1 rounded-full bg-uui-primary shadow-uui-sm",
            "transition-transform duration-(--uui-duration-slow) ease-uui",
          )}
          style={{ width: `calc((100% - 0.5rem) / ${options.length})`, transform: `translateX(${index * 100}%)` }}
        />
      )}
      {options.map((option) => {
        const active = option.value === value;
        const showLabel = !compact || active || option.icon == null;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            aria-label={showLabel ? undefined : option.label}
            data-slot="mode-toggle-option"
            data-active={active || undefined}
            onClick={() => {
              if (!active) onValueChange(option.value);
            }}
            className={cn(
              "relative z-1 m-0 box-border inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-2 rounded-full border-0 bg-transparent",
              "font-[inherit] text-sm font-semibold leading-none",
              "transition-colors duration-(--uui-duration) ease-uui [-webkit-tap-highlight-color:transparent]",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-uui-ring",
              "[&_svg]:size-4.5 [&_svg]:flex-none",
              compact ? "px-3" : "px-4",
              active ? "text-uui-primary-foreground" : "text-uui-muted-foreground hover:text-uui-foreground",
              compact && active && "bg-uui-primary shadow-uui-sm",
            )}
          >
            {option.icon != null && (
              <span aria-hidden="true" className="inline-flex">
                {option.icon}
              </span>
            )}
            {showLabel && <span>{option.label}</span>}
          </button>
        );
      })}
    </div>
  );
}
