import type { SVGAttributes } from "react";
import { cn } from "../utils/cn";

const WIDTH = 100;
const HEIGHT = 32;
const PAD = 2; // folga para a espessura da linha não ser cortada nas bordas

/** Converte a série em pontos [x, y] dentro de uma caixa `width` × `height`. Valores não finitos são ignorados. */
export function sparklinePoints(data: number[], width = WIDTH, height = HEIGHT, pad = PAD): Array<[number, number]> {
  const values = data.filter(Number.isFinite);
  if (values.length === 0) return [];
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min;
  const round = (n: number) => Math.round(n * 100) / 100;
  // Um ponto só, ou todos iguais, viram uma linha reta no meio.
  const y = (v: number) => round(range === 0 ? height / 2 : pad + (1 - (v - min) / range) * (height - pad * 2));
  if (values.length === 1)
    return [
      [0, y(values[0] as number)],
      [width, y(values[0] as number)],
    ];
  return values.map((v, i) => [round((i / (values.length - 1)) * width), y(v)]);
}

export interface SparklineProps extends Omit<SVGAttributes<SVGSVGElement>, "children"> {
  /** A série, em ordem cronológica. */
  data: number[];
  /** Descrição para quem não vê o gráfico: o que ele mostra e a tendência. Ex.: "Receita dos últimos 7 dias, em alta". */
  label: string;
  /** Preenche a área abaixo da linha. */
  area?: boolean;
}

/**
 * Mini gráfico de linha em SVG puro, para caber num cartão ou numa célula de tabela. Ocupa a largura do
 * contêiner; a cor vem de `color` (currentColor) e a altura de `--uui-sparkline-height`.
 */
export function Sparkline({ data, label, area = false, className, ...props }: SparklineProps) {
  const points = sparklinePoints(data);
  const line = points.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x} ${y}`).join(" ");
  return (
    <svg
      data-slot="sparkline"
      className={cn("block h-[var(--uui-sparkline-height,2rem)] w-full overflow-visible text-uui-primary", className)}
      role="img"
      aria-label={label}
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="none"
      {...props}
    >
      {points.length > 0 && (
        <>
          {area && (
            <path data-slot="sparkline-area" className="opacity-12" d={`${line} L${WIDTH} ${HEIGHT} L0 ${HEIGHT} Z`} fill="currentColor" stroke="none" />
          )}
          {/* Com non-scaling-stroke a espessura é em pixels de tela, mesmo com o gráfico esticado. */}
          <path
            data-slot="sparkline-line"
            className="stroke-2 [stroke-linecap:round] [stroke-linejoin:round]"
            d={line}
            fill="none"
            stroke="currentColor"
            vectorEffect="non-scaling-stroke"
          />
        </>
      )}
    </svg>
  );
}
