import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../utils/cn";

// Cor do marcador por tom: o ponto usa a borda; o marcador com ícone usa o fundo suave e a cor do ícone.
const tones = {
  neutral: { dot: "before:border-uui-muted-foreground", icon: "bg-uui-muted text-uui-muted-foreground" },
  success: { dot: "before:border-uui-success", icon: "bg-uui-success-subtle text-uui-success" },
  warning: { dot: "before:border-uui-warning", icon: "bg-uui-warning-subtle text-uui-warning" },
  error: { dot: "before:border-uui-error", icon: "bg-uui-error-subtle text-uui-error" },
  info: { dot: "before:border-uui-info", icon: "bg-uui-info-subtle text-uui-info" },
} as const;

export interface TimelineProps extends HTMLAttributes<HTMLOListElement> {
  /** Os `TimelineItem`, na ordem em que devem ser lidos. */
  children: ReactNode;
}

/** Linha do tempo vertical: histórico de um registro, andamento de um pedido, feed de atividades. */
export function Timeline({ className, ...props }: TimelineProps) {
  return (
    <ol
      data-slot="timeline"
      className={cn("[--uui-timeline-marker-size:2rem]", "m-0 flex list-none flex-col p-0 font-uui text-sm leading-normal text-uui-foreground", className)}
      {...props}
    />
  );
}

export interface TimelineItemProps extends Omit<HTMLAttributes<HTMLLIElement>, "title"> {
  /** O que aconteceu: "Pedido aprovado", ou "Maria comentou na tarefa". */
  title: ReactNode;
  /** Horário como a pessoa lê: "10:32", "há 2 horas", "12 de nov.". */
  time?: ReactNode;
  /** O mesmo horário em formato de máquina (ISO 8601). Com ele o horário vira um `<time>`. */
  dateTime?: string;
  /** Ícone ou avatar no marcador. Sem ele o marcador é um ponto. */
  icon?: ReactNode;
  /** Cor do marcador. É só reforço: o significado tem de estar no título e no ícone. */
  tone?: "neutral" | "success" | "warning" | "error" | "info";
  /** Descrição ou conteúdo do evento. */
  children?: ReactNode;
}

const timeClass = "text-xs whitespace-nowrap text-uui-muted-foreground tabular-nums";

/** Um evento da linha do tempo. */
export function TimelineItem({ title, time, dateTime, icon, tone = "neutral", className, children, ...props }: TimelineItemProps) {
  return (
    <li
      data-slot="timeline-item"
      className={cn(
        "relative flex gap-3 pb-6 last:pb-0",
        // A linha liga o marcador ao próximo evento.
        "before:absolute before:top-[calc(var(--uui-timeline-marker-size)+var(--uui-space-1))] before:bottom-1 before:left-[calc(var(--uui-timeline-marker-size)/2-1px)] before:w-0.5 before:bg-uui-border last:before:hidden",
        className,
      )}
      data-tone={tone}
      {...props}
    >
      <span
        data-slot="timeline-marker"
        className={cn(
          "inline-flex size-(--uui-timeline-marker-size) flex-none items-center justify-center",
          icon
            ? cn("overflow-hidden rounded-full [&_img]:size-full [&_img]:object-cover [&_svg]:size-4", tones[tone].icon)
            : // Sem ícone: um ponto.
              cn("before:size-2.5 before:rounded-full before:border-2 before:bg-uui-background", tones[tone].dot),
        )}
        data-icon={icon ? "" : undefined}
        aria-hidden="true"
      >
        {icon}
      </span>
      {/* pt: alinha a primeira linha do texto com o centro do marcador. */}
      <div data-slot="timeline-content" className="flex min-w-0 flex-1 flex-col gap-1 pt-[calc((var(--uui-timeline-marker-size)-1lh)/2)]">
        {/* O horário fica ao lado do título e desce para a linha de baixo quando não cabe. */}
        <div data-slot="timeline-header" className="flex flex-wrap items-baseline justify-between gap-x-3">
          <p data-slot="timeline-title" className="m-0 font-medium wrap-anywhere">
            {title}
          </p>
          {time &&
            (dateTime ? (
              <time data-slot="timeline-time" className={timeClass} dateTime={dateTime}>
                {time}
              </time>
            ) : (
              <span data-slot="timeline-time" className={timeClass}>
                {time}
              </span>
            ))}
        </div>
        {children && (
          <div data-slot="timeline-description" className="text-uui-muted-foreground wrap-anywhere *:first:mt-0 *:last:mb-0">
            {children}
          </div>
        )}
      </div>
    </li>
  );
}
