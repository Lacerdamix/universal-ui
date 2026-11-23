import type { HTMLAttributes, ReactNode } from "react";
import { Button } from "../button/button";
import { Spinner } from "../spinner/spinner";
import { cn } from "../utils/cn";

const root = "group/empty box-border flex flex-col items-center gap-2 px-4 py-8 text-center font-uui text-uui-foreground";
const descriptionClass = "m-0 max-w-md text-sm leading-normal text-uui-muted-foreground";

export interface EmptyStateProps extends Omit<HTMLAttributes<HTMLDivElement>, "title" | "children"> {
  /** Ícone ou ilustração decorativa acima do título. */
  icon?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  /** Ação principal, como um `Button` para criar o primeiro item. */
  action?: ReactNode;
}

/** Ocupa o lugar de uma lista ou tela sem conteúdo, dizendo o que falta e o que fazer. */
export function EmptyState({ icon, title, description, action, className, ...props }: EmptyStateProps) {
  return (
    <div data-slot="empty-state" className={cn(root, className)} {...props}>
      {icon && (
        <div
          data-slot="empty-state-icon"
          className="mb-2 inline-flex text-uui-muted-foreground group-data-[slot=error-state]/empty:text-uui-error [&_svg]:size-10"
          aria-hidden="true"
        >
          {icon}
        </div>
      )}
      {/* ponytail: o título é um <p>, não um heading, porque o nível certo depende da página. Se precisar, passe um <h2> em `title`. */}
      <p
        data-slot="empty-state-title"
        className={cn(
          "m-0 font-uui-display text-lg leading-tight font-uui-heading",
          // Um heading passado em `title` herda o estilo em vez de trazer o do navegador.
          "[&_:is(h1,h2,h3,h4,h5,h6)]:m-0 [&_:is(h1,h2,h3,h4,h5,h6)]:[font:inherit]",
        )}
      >
        {title}
      </p>
      {description && (
        <p data-slot="empty-state-description" className={descriptionClass}>
          {description}
        </p>
      )}
      {action && (
        <div data-slot="empty-state-action" className="mt-3 flex flex-wrap justify-center gap-3">
          {action}
        </div>
      )}
    </div>
  );
}

export interface ErrorStateProps extends Omit<EmptyStateProps, "title"> {
  title?: ReactNode;
  /** Com `onRetry` aparece o botão de tentar de novo. A nova tentativa é da aplicação. */
  onRetry?: () => void;
  retryLabel?: string;
}

/** Ocupa o lugar de um conteúdo que falhou ao carregar. É um `role="alert"`: o leitor de tela anuncia ao aparecer. */
export function ErrorState({ title = "Algo deu errado", onRetry, retryLabel = "Tentar de novo", icon, action, className, ...props }: ErrorStateProps) {
  return (
    <EmptyState
      role="alert"
      data-slot="error-state"
      className={className}
      title={title}
      icon={
        icon ?? (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 4l9 16H3z" />
            <path d="M12 10v4M12 17h.01" />
          </svg>
        )
      }
      action={
        (onRetry || action) && (
          <>
            {onRetry && (
              <Button variant="outline" onClick={onRetry}>
                {retryLabel}
              </Button>
            )}
            {action}
          </>
        )
      }
      {...props}
    />
  );
}

export interface LoadingStateProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /** Texto visível, também lido pelo leitor de tela. */
  label?: ReactNode;
}

/** Ocupa o lugar de um conteúdo que está carregando: spinner e texto dentro de um `role="status"`. */
export function LoadingState({ label = "Carregando…", className, ...props }: LoadingStateProps) {
  return (
    <div role="status" data-slot="loading-state" className={cn(root, "gap-3", className)} {...props}>
      {/* O texto visível já é o anúncio: o spinner fica escondido para não repetir. */}
      <Spinner size="lg" aria-hidden="true" />
      <p data-slot="empty-state-description" className={descriptionClass}>
        {label}
      </p>
    </div>
  );
}
