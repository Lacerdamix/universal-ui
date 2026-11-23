"use client";

import { type HTMLAttributes, type ReactNode, useState } from "react";
import { cn } from "../utils/cn";

type AlertVariant = "info" | "success" | "warning" | "error";

/** Um desenho por variante, com silhuetas diferentes: o tom não depende só da cor. */
const ICONS: Record<AlertVariant, ReactNode> = {
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8h.01" />
    </>
  ),
  success: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M8.5 12.5l2.5 2.5 4.5-5" />
    </>
  ),
  warning: (
    <>
      <path d="M12 4l9 16H3z" />
      <path d="M12 10v4M12 17h.01" />
    </>
  ),
  error: (
    <>
      <path d="M8.5 3h7L21 8.5v7L15.5 21h-7L3 15.5v-7z" />
      <path d="M9.5 9.5l5 5M14.5 9.5l-5 5" />
    </>
  ),
};

/** Tom de cada variante: borda (40% do tom), fundo suave e cor do ícone. */
const TONES: Record<AlertVariant, { root: string; icon: string }> = {
  info: { root: "border-uui-info/40 bg-uui-info-subtle", icon: "text-uui-info" },
  success: { root: "border-uui-success/40 bg-uui-success-subtle", icon: "text-uui-success" },
  warning: { root: "border-uui-warning/40 bg-uui-warning-subtle", icon: "text-uui-warning" },
  error: { root: "border-uui-error/40 bg-uui-error-subtle", icon: "text-uui-error" },
};

export interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** Tom do aviso. `warning` e `error` interrompem o leitor de tela (`role="alert"`); os outros esperam a vez (`role="status"`). */
  variant?: AlertVariant;
  title?: ReactNode;
  /** Troca o ícone da variante. `null` esconde. */
  icon?: ReactNode;
  /** Espaço para uma ação, como um `Button` ou `Link`. */
  action?: ReactNode;
  /** Mostra o botão de dispensar. O alerta some sozinho e avisa por `onDismiss`. */
  dismissible?: boolean;
  onDismiss?: () => void;
  /** Nome do botão de dispensar para leitor de tela. */
  dismissLabel?: string;
}

/** Aviso em linha com o conteúdo, com título, descrição (`children`), ação e botão de dispensar. */
export function Alert({
  variant = "info",
  title,
  icon,
  action,
  dismissible = false,
  onDismiss,
  dismissLabel = "Dispensar",
  className,
  children,
  ...props
}: AlertProps) {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;

  return (
    <div
      role={variant === "error" || variant === "warning" ? "alert" : "status"}
      data-slot="alert"
      className={cn(
        "box-border flex items-start gap-3 px-4 py-3",
        "rounded-uui-lg border border-solid text-uui-foreground",
        "font-uui text-sm leading-normal",
        TONES[variant].root,
        className,
      )}
      data-variant={variant}
      {...props}
    >
      {icon !== null && (
        <span
          data-slot="alert-icon"
          // Altura de uma linha de texto: o ícone fica alinhado com a primeira linha.
          className={cn("inline-flex h-[calc(var(--uui-text-sm)*var(--uui-leading))] flex-none items-center [&_svg]:size-5", TONES[variant].icon)}
          aria-hidden="true"
        >
          {icon ?? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {ICONS[variant]}
            </svg>
          )}
        </span>
      )}
      {/* Texto e ação dividem um contêiner que quebra linha: sem espaço, a ação desce e o X continua no canto. */}
      <div data-slot="alert-body" className="flex min-w-0 flex-1 flex-wrap items-center gap-x-3 gap-y-2">
        {/* Abaixo de 12rem a ação quebra para a linha de baixo em vez de espremer o texto. */}
        <div data-slot="alert-content" className="min-w-[min(12rem,100%)] flex-1">
          {title && (
            <div data-slot="alert-title" className="font-semibold">
              {title}
            </div>
          )}
          {children && <div data-slot="alert-description">{children}</div>}
        </div>
        {action && (
          <div data-slot="alert-action" className="flex flex-none items-center gap-2">
            {action}
          </div>
        )}
      </div>
      {dismissible && (
        <button
          type="button"
          data-slot="alert-dismiss"
          className={cn(
            "m-0 inline-flex size-6 flex-none cursor-pointer items-center justify-center p-0",
            "rounded-uui-sm border-0 bg-transparent text-inherit hover:bg-current/12",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-uui-ring [&_svg]:size-4",
          )}
          aria-label={dismissLabel}
          onClick={() => {
            setDismissed(true);
            onDismiss?.();
          }}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      )}
    </div>
  );
}
