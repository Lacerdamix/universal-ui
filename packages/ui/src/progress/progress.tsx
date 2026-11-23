"use client";

import { type HTMLAttributes, type ReactNode, useId } from "react";
import { cn } from "../utils/cn";

/** Padrão: porcentagem inteira, "40%". */
function percent(value: number, max: number): string {
  return `${Math.round((value / max) * 100)}%`;
}

interface ProgressValueProps {
  /** Valor atual, de 0 a `max`. Sem valor (ou `null`) o progresso é indeterminado. */
  value?: number | null;
  max?: number;
  /** Mostra o valor em texto. */
  showValue?: boolean;
  /** Formata o valor mostrado e lido. Padrão: porcentagem. */
  formatValue?: (value: number, max: number) => string;
}

function resolve({ value, max = 100, formatValue = percent }: ProgressValueProps) {
  if (value === undefined || value === null) return { max, current: undefined, text: undefined };
  const current = Math.min(Math.max(value, 0), max);
  return { max, current, text: formatValue(current, max) };
}

export interface ProgressProps extends ProgressValueProps, Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /** Rótulo visível, ligado à barra. Sem ele, dê um nome com `aria-label`. */
  label?: ReactNode;
}

/** Barra de progresso sobre o `<progress>` nativo. `aria-label` e `aria-labelledby` vão para a barra; o resto, para a raiz. */
export function Progress({
  value,
  max,
  showValue = false,
  formatValue,
  label,
  className,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledby,
  ...props
}: ProgressProps) {
  const id = useId();
  const state = resolve({ value, max, formatValue });
  const valueVisible = showValue && state.text !== undefined;

  return (
    <div data-slot="progress" className={cn("flex flex-col gap-1 font-uui text-sm leading-normal text-uui-foreground", className)} {...props}>
      {(label || valueVisible) && (
        <div data-slot="progress-header" className="flex justify-between gap-3">
          {label && (
            <label data-slot="progress-label" className="font-medium" htmlFor={id}>
              {label}
            </label>
          )}
          {/* A barra já anuncia o valor: o texto visível não precisa ser lido de novo. */}
          {valueVisible && (
            <span data-slot="progress-value" className="ml-auto text-uui-muted-foreground tabular-nums" aria-hidden="true">
              {state.text}
            </span>
          )}
        </div>
      )}
      <progress
        id={id}
        data-slot="progress-bar"
        className={cn(
          // O trilho é o fundo do próprio <progress>; as partes internas de cada motor ficam transparentes ou viram o preenchimento.
          "box-border block h-2 w-full appearance-none overflow-hidden rounded-full border-0 bg-uui-accent",
          "[&::-webkit-progress-bar]:bg-transparent",
          "[&::-webkit-progress-value]:rounded-full [&::-webkit-progress-value]:bg-uui-primary",
          "[&::-webkit-progress-value]:transition-[width] [&::-webkit-progress-value]:duration-(--uui-duration) [&::-webkit-progress-value]:ease-uui",
          "[&::-moz-progress-bar]:rounded-full [&::-moz-progress-bar]:bg-uui-primary",
          // Indeterminado: uma faixa de 40% percorre o trilho (keyframes em progress.css). Com movimento reduzido o token de duração zera e a faixa fica parada.
          "indeterminate:bg-linear-to-r indeterminate:from-uui-primary indeterminate:to-uui-primary indeterminate:bg-size-[40%_100%] indeterminate:bg-no-repeat",
          "indeterminate:animate-[uui-progress-slide_calc(var(--uui-duration-slow)*5)_var(--uui-ease)_infinite]",
          "indeterminate:[&::-moz-progress-bar]:bg-transparent",
        )}
        value={state.current}
        max={state.max}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledby}
        aria-valuetext={state.text}
      />
    </div>
  );
}

const circularSizes = { sm: "size-6 text-xs", md: "size-10 text-xs", lg: "size-16 text-sm" } as const;

export interface CircularProgressProps extends ProgressValueProps, Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
  /** Em `sm` o valor em texto não cabe e fica escondido. */
  size?: "sm" | "md" | "lg";
}

/** Progresso em anel (SVG). Dê um nome com `aria-label` ou `aria-labelledby`. */
export function CircularProgress({ value, max, showValue = false, formatValue, size = "md", className, ...props }: CircularProgressProps) {
  const state = resolve({ value, max, formatValue });
  const indeterminate = state.current === undefined;
  // pathLength=100 faz o traço ser medido em porcentagem, qualquer que seja o raio.
  const offset = indeterminate ? 75 : 100 - (state.current / state.max) * 100;

  return (
    <span
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={state.max}
      aria-valuenow={state.current}
      aria-valuetext={state.text}
      data-slot="circular-progress"
      className={cn(
        "relative inline-flex flex-none items-center justify-center align-middle",
        "font-uui leading-none font-medium text-uui-foreground tabular-nums",
        circularSizes[size],
        className,
      )}
      data-size={size}
      data-indeterminate={indeterminate ? "" : undefined}
      {...props}
    >
      {/* -rotate-90: o traço começa no topo, não à direita. */}
      <svg
        className={cn("absolute inset-0 size-full -rotate-90", indeterminate && "animate-spin motion-reduce:animate-none")}
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
      >
        <circle data-slot="circular-progress-track" className="stroke-uui-accent" cx="18" cy="18" r="16" strokeWidth="4" />
        <circle
          data-slot="circular-progress-indicator"
          className="stroke-uui-primary transition-[stroke-dashoffset] duration-(--uui-duration) ease-uui"
          cx="18"
          cy="18"
          r="16"
          strokeWidth="4"
          pathLength={100}
          strokeDasharray="100"
          strokeDashoffset={offset}
        />
      </svg>
      {showValue && state.text !== undefined && (
        <span data-slot="circular-progress-value" className={cn(size === "sm" && "hidden")} aria-hidden="true">
          {state.text}
        </span>
      )}
    </span>
  );
}
