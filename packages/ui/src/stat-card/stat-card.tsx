"use client";

import { type HTMLAttributes, type ReactNode, useId } from "react";
import { cn } from "../utils/cn";

export interface TrendLabels {
  up: string;
  down: string;
  flat: string;
}

const defaultTrendLabels: TrendLabels = { up: "Aumento:", down: "Queda:", flat: "Sem variação:" };

const percent = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1, signDisplay: "exceptZero" });
const arrows = { up: "M7 17L17 7M9 7h8v8", down: "M7 7l10 10M17 9v8H9", flat: "M5 12h14" };

export interface TrendIndicatorProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
  /** Variação em pontos percentuais: `12.5` aparece como "+12,5%". */
  value: number;
  /** Quando cair é bom (cancelamentos, custo, tempo de espera). Inverte só a cor; a seta segue o número. */
  invert?: boolean;
  /** Formata o número. O padrão é pt-BR com sinal e "%". */
  format?: (value: number) => string;
  /** Texto lido por leitor de tela antes do número. */
  labels?: Partial<TrendLabels>;
}

/** Variação com seta, sinal e cor: sobe, cai ou fica igual. O sentido não depende só de cor. */
export function TrendIndicator({ value, invert = false, format, labels, className, ...props }: TrendIndicatorProps) {
  const direction = value > 0 ? "up" : value < 0 ? "down" : "flat";
  const good = invert ? "down" : "up";
  const sentiment = direction === "flat" ? "neutral" : direction === good ? "positive" : "negative";
  const t = { ...defaultTrendLabels, ...labels };
  return (
    <span
      data-slot="trend-indicator"
      className={cn(
        "inline-flex items-center gap-0.5 text-xs font-semibold whitespace-nowrap text-uui-muted-foreground tabular-nums",
        "data-[sentiment=negative]:text-uui-error data-[sentiment=positive]:text-uui-success [&_svg]:size-[1em] [&_svg]:flex-none",
        className,
      )}
      data-direction={direction}
      data-sentiment={sentiment}
      {...props}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={arrows[direction]} />
      </svg>
      <span className="sr-only">{t[direction]}</span> {format ? format(value) : `${percent.format(value)}%`}
    </span>
  );
}

// O pulso (keyframes em stat-card.css) dura calc(duração lenta × 5): com movimento reduzido a duração vira 0 nos tokens e o bloco fica parado.
const skeleton = cn(
  "block rounded-uui-sm bg-uui-muted",
  "animate-[uui-stat-card-pulse_calc(var(--uui-duration-slow)*5)_ease-in-out_infinite_alternate] motion-reduce:animate-none",
);

export interface StatCardProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /** Nome do indicador: "Receita do mês". */
  label: ReactNode;
  /** Valor já formatado pela aplicação: "R$ 12.400", "1.284". */
  value: ReactNode;
  /** Variação. Em geral um `<TrendIndicator value={12.5} />`. */
  trend?: ReactNode;
  /** Com o que a variação compara: "em relação ao mês anterior". */
  comparison?: ReactNode;
  /** Gráfico pequeno no rodapé. Em geral um `<Sparkline />`. */
  chart?: ReactNode;
  /** Ícone decorativo no canto. */
  icon?: ReactNode;
  /** Mostra o esqueleto no lugar do valor enquanto os dados chegam. */
  loading?: boolean;
  loadingLabel?: string;
}

/** Cartão de indicador: rótulo, valor, variação, comparação e gráfico pequeno. Não busca nem calcula nada. */
export function StatCard({ label, value, trend, comparison, chart, icon, loading = false, loadingLabel = "Carregando", className, ...props }: StatCardProps) {
  const labelId = useId();
  return (
    // biome-ignore lint/a11y/useSemanticElements: grupo nomeado pelo rótulo do indicador
    <div
      data-slot="stat-card"
      className={cn(
        "box-border flex min-w-0 flex-col gap-2 rounded-uui-lg border border-uui-border bg-uui-surface-elevated p-4 font-uui text-uui-foreground",
        className,
      )}
      role="group"
      aria-labelledby={labelId}
      aria-busy={loading || undefined}
      {...props}
    >
      <div data-slot="stat-card-header" className="flex items-start justify-between gap-2">
        <p data-slot="stat-card-label" className="m-0 text-sm leading-tight font-medium text-uui-muted-foreground" id={labelId}>
          {label}
        </p>
        {icon && (
          <span data-slot="stat-card-icon" className="inline-flex flex-none text-uui-muted-foreground [&_svg]:size-5" aria-hidden="true">
            {icon}
          </span>
        )}
      </div>
      {loading ? (
        <>
          <span className="sr-only" role="status">
            {loadingLabel}
          </span>
          <span
            data-slot="stat-card-skeleton"
            className={cn(skeleton, "h-[calc(var(--uui-text-2xl)*var(--uui-leading-tight))] w-3/5")}
            data-part="value"
            aria-hidden="true"
          />
          <span
            data-slot="stat-card-skeleton"
            className={cn(skeleton, "h-[calc(var(--uui-text-xs)*var(--uui-leading))] w-4/5")}
            data-part="footer"
            aria-hidden="true"
          />
        </>
      ) : (
        <>
          <div data-slot="stat-card-value" className="font-uui-display text-2xl leading-tight font-uui-heading tabular-nums wrap-anywhere">
            {value}
          </div>
          {(trend || comparison) && (
            <p data-slot="stat-card-footer" className="m-0 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs leading-normal">
              {trend}{" "}
              {comparison && (
                <span data-slot="stat-card-comparison" className="text-uui-muted-foreground">
                  {comparison}
                </span>
              )}
            </p>
          )}
          {chart && (
            <div data-slot="stat-card-chart" className="mt-1">
              {chart}
            </div>
          )}
        </>
      )}
    </div>
  );
}
