import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../utils/cn";

export interface StepperStep {
  label: ReactNode;
  /** Texto curto de apoio abaixo do rótulo. */
  description?: ReactNode;
}

export interface StepperLabels {
  /** Nome da lista de etapas para leitor de tela. */
  list: string;
  complete: string;
  current: string;
  upcoming: string;
}

const defaultLabels: StepperLabels = {
  list: "Etapas",
  complete: "Concluída",
  current: "Atual",
  upcoming: "Pendente",
};

export interface StepperProps extends HTMLAttributes<HTMLOListElement> {
  steps: StepperStep[];
  /** Índice da etapa atual, começando em 0. As anteriores ficam concluídas; `steps.length` conclui todas. */
  current: number;
  orientation?: "horizontal" | "vertical";
  /** Se presente, as etapas concluídas viram botões para voltar. Etapas futuras nunca são clicáveis. */
  onStepClick?: (index: number) => void;
  labels?: Partial<StepperLabels>;
}

/**
 * Etapas de um fluxo. O estado de cada etapa aparece por ícone, número, peso e texto para leitor de tela,
 * não só por cor. Na horizontal, em espaço estreito, só a etapa atual mostra o rótulo.
 */
export function Stepper({ steps, current, orientation = "horizontal", onStepClick, labels, className, ...props }: StepperProps) {
  const t = { ...defaultLabels, ...labels };
  const vertical = orientation === "vertical";
  return (
    <ol
      data-slot="stepper"
      className={cn(
        "[--uui-stepper-indicator-size:var(--uui-control-height-sm)]",
        "@container m-0 flex list-none p-0 font-uui text-sm leading-tight text-uui-foreground",
        vertical ? "flex-col" : "gap-2",
        className,
      )}
      aria-label={t.list}
      data-orientation={orientation}
      {...props}
    >
      {steps.map((step, index) => {
        const status = index < current ? "complete" : index === current ? "current" : "upcoming";
        const button = Boolean(onStepClick) && status === "complete";
        const content = (
          <>
            <span
              data-slot="stepper-indicator"
              className={cn(
                "box-border inline-flex size-(--uui-stepper-indicator-size) flex-none items-center justify-center rounded-full border-2",
                "text-xs font-semibold tabular-nums [&_svg]:size-4",
                // Concluída: preenchida com o ícone de certo. Atual: anel em volta do número.
                status === "complete" && "border-uui-primary bg-uui-primary text-uui-primary-foreground",
                status === "current" && "border-uui-primary bg-uui-background text-uui-foreground ring-3 ring-uui-primary/25",
                status === "upcoming" && "border-uui-input bg-uui-background text-uui-muted-foreground",
              )}
              aria-hidden="true"
            >
              {status === "complete" ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
              ) : (
                index + 1
              )}
            </span>
            <span
              data-slot="stepper-text"
              className={cn(
                "flex min-w-0 flex-col gap-0.5",
                // Vertical: alinha a primeira linha do texto com o centro do indicador.
                vertical && "pt-[calc((var(--uui-stepper-indicator-size)-1lh)/2)]",
                // Horizontal em espaço estreito: só a etapa atual mostra o texto; as outras o guardam para leitor de tela.
                !vertical && status !== "current" && "@max-[36rem]:sr-only",
              )}
            >
              <span className="sr-only">{t[status]}:</span>{" "}
              <span
                data-slot="stepper-label"
                className={cn(
                  "font-medium wrap-anywhere",
                  status === "current" && "font-semibold",
                  status === "upcoming" && "text-uui-muted-foreground",
                  button && "group-hover/stepper-button:underline group-hover/stepper-button:underline-offset-[0.2em]",
                )}
              >
                {step.label}
              </span>
              {step.description && (
                <span data-slot="stepper-description" className="text-xs text-uui-muted-foreground">
                  {step.description}
                </span>
              )}
            </span>
          </>
        );
        const contentClass = cn(
          "m-0 flex min-w-0 gap-2 rounded-uui-md border-0 bg-transparent p-0 text-left text-inherit [font:inherit]",
          vertical ? "items-start" : "items-center",
        );
        return (
          <li
            // biome-ignore lint/suspicious/noArrayIndexKey: as etapas são posicionais
            key={index}
            data-slot="stepper-step"
            className={cn(
              "relative flex min-w-0 gap-2",
              // Linha até a próxima etapa: cheia depois de uma etapa concluída, tracejada antes de uma pendente.
              "after:border-dashed after:border-uui-input last:after:hidden",
              status === "complete" && "after:border-solid after:border-uui-primary",
              vertical
                ? cn(
                    "flex-none items-start pb-6 last:pb-0",
                    // A linha desce do indicador até a próxima etapa.
                    "after:absolute after:top-[calc(var(--uui-stepper-indicator-size)+var(--uui-space-1))] after:bottom-1 after:left-[calc(var(--uui-stepper-indicator-size)/2-1px)] after:border-l-2",
                  )
                : // Base no conteúdo: cada etapa ocupa o que precisa e a sobra vira linha, igual entre todas.
                  "flex-auto items-center after:min-w-4 after:flex-1 after:border-t-2 last:flex-[0_1_auto]",
            )}
            data-status={status}
            aria-current={status === "current" ? "step" : undefined}
          >
            {button ? (
              <button
                type="button"
                data-slot="stepper-content"
                className={cn(
                  contentClass,
                  "group/stepper-button cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-uui-ring",
                )}
                onClick={() => onStepClick?.(index)}
              >
                {content}
              </button>
            ) : (
              <span data-slot="stepper-content" className={contentClass}>
                {content}
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}
