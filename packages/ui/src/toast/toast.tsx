"use client";

import { Toast as Base } from "@base-ui/react/toast";
import type { ReactNode } from "react";
import { Button } from "../button/button";
import { cn } from "../utils/cn";

// ponytail: um gerenciador único por aplicação, para `toast()` funcionar fora do React (handlers, chamadas de API).
// Se um dia precisar de duas pilhas independentes na mesma página, aceite um `manager` por prop no ToastProvider.
const manager = Base.createToastManager();

export type ToastType = "default" | "success" | "error" | "warning" | "info";

export interface ToastOptions {
  /** Texto de apoio abaixo do título. */
  description?: ReactNode;
  /** Botão dentro do toast (desfazer, ver). Clicar dispara `onClick` e fecha o toast. */
  action?: { label: string; onClick: () => void };
  /** Tempo até sumir, em ms. `0` mantém até a pessoa fechar. O padrão vem do `ToastProvider`. */
  duration?: number;
  /** Disparar de novo com o mesmo id atualiza o toast existente em vez de empilhar outro. */
  id?: string;
  /** Chamado quando o toast fecha, por tempo, pelo X, pela ação ou por arrasto. */
  onClose?: () => void;
}

function show(type: ToastType, title: ReactNode, { action, duration, ...rest }: ToastOptions = {}): string {
  const id: string = manager.add({
    ...rest,
    title,
    type,
    // Erro interrompe o leitor de tela (assertivo); o resto espera a vez (polido).
    priority: type === "error" ? "high" : "low",
    ...(duration !== undefined && { timeout: duration }),
    ...(action && {
      actionProps: {
        children: action.label,
        onClick: () => {
          action.onClick();
          manager.close(id);
        },
      },
    }),
  });
  return id;
}

export interface ToastPromiseMessages<Value> {
  loading: string;
  success: string | ((value: Value) => string);
  error: string | ((error: unknown) => string);
}

/**
 * Dispara um toast de qualquer lugar: `toast("Salvo")`, `toast.success(...)`, `toast.error(...)`, `toast.warning(...)`,
 * `toast.info(...)`. Devolve o id. `toast.dismiss(id)` fecha um; sem id, fecha todos.
 * `toast.promise(promessa, { loading, success, error })` acompanha uma chamada assíncrona num toast só.
 * Precisa de um `ToastProvider` montado na aplicação.
 */
export const toast = Object.assign((title: ReactNode, options?: ToastOptions) => show("default", title, options), {
  success: (title: ReactNode, options?: ToastOptions) => show("success", title, options),
  error: (title: ReactNode, options?: ToastOptions) => show("error", title, options),
  warning: (title: ReactNode, options?: ToastOptions) => show("warning", title, options),
  info: (title: ReactNode, options?: ToastOptions) => show("info", title, options),
  dismiss: (id?: string) => manager.close(id),
  promise: <Value,>(promise: Promise<Value>, messages: ToastPromiseMessages<Value>) =>
    manager.promise(promise, {
      loading: { title: messages.loading },
      success: (value: Value) => ({ title: typeof messages.success === "function" ? messages.success(value) : messages.success }),
      error: (error: unknown) => ({ title: typeof messages.error === "function" ? messages.error(error) : messages.error, priority: "high" }),
    }),
});

const ICONS: Record<string, ReactNode> = {
  success: <path d="M12 21a9 9 0 100-18 9 9 0 000 18zM8 12.5l2.5 2.5L16 9.5" />,
  error: <path d="M12 21a9 9 0 100-18 9 9 0 000 18zM9 9l6 6M15 9l-6 6" />,
  warning: <path d="M12 4L2.5 20h19L12 4zM12 10v4M12 17h.01" />,
  info: <path d="M12 21a9 9 0 100-18 9 9 0 000 18zM12 11v5M12 8h.01" />,
  loading: <path d="M21 12a9 9 0 11-9-9" />,
};

// O tipo não depende só da cor: cada um tem um ícone de forma diferente.
const ICON_COLORS: Record<string, string> = {
  success: "text-uui-success",
  error: "text-uui-error",
  warning: "text-uui-warning",
  info: "text-uui-info",
  loading: "animate-[uui-spin_0.7s_linear_infinite] text-uui-muted-foreground motion-reduce:animate-none",
};

export interface ToastProviderProps {
  /** A aplicação. Opcional: o provider também funciona como irmão, montado uma vez na raiz. */
  children?: ReactNode;
  /** Canto da tela onde a pilha aparece. */
  position?: "top-left" | "top-center" | "top-right" | "bottom-left" | "bottom-center" | "bottom-right";
  /** Quantos toasts ficam visíveis; os mais antigos além disso somem da pilha. */
  limit?: number;
  /** Tempo padrão até um toast sumir, em ms. */
  duration?: number;
  /** Nome da região de notificações para leitor de tela. */
  label?: string;
  /** Nome do botão X de cada toast para leitor de tela. */
  closeLabel?: string;
}

/**
 * Monte uma vez na raiz. Renderiza a região `aria-live` com a pilha de toasts: recolhida, só o mais novo aparece inteiro;
 * passar o mouse ou focar (F6) abre a pilha e pausa o tempo. Cada toast fecha pelo X, por arrasto ou sozinho.
 */
export function ToastProvider({
  children,
  position = "bottom-right",
  limit = 3,
  duration = 5000,
  label = "Notificações",
  closeLabel = "Fechar",
}: ToastProviderProps) {
  const [vertical, horizontal] = position.split("-") as ["top" | "bottom", "left" | "center" | "right"];
  return (
    <Base.Provider toastManager={manager} limit={limit} timeout={duration}>
      {children}
      <Base.Portal>
        <Base.Viewport
          data-slot="toast-viewport"
          data-position={position}
          aria-label={label}
          className={cn(
            "fixed right-4 bottom-4 z-(--uui-z-toast) w-[calc(100vw-2rem)] max-w-90 font-uui",
            "data-[position^=top]:top-4 data-[position^=top]:bottom-auto data-[position$=left]:right-auto data-[position$=left]:left-4",
            "data-[position$=center]:right-auto data-[position$=center]:left-1/2 data-[position$=center]:-translate-x-1/2",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-uui-ring",
          )}
        >
          <ToastList
            closeLabel={closeLabel}
            swipeDirection={[vertical === "top" ? "up" : "down", ...(horizontal === "center" ? (["left", "right"] as const) : [horizontal])]}
          />
        </Base.Viewport>
      </Base.Portal>
    </Base.Provider>
  );
}

function ToastList({ closeLabel, swipeDirection }: { closeLabel: string; swipeDirection: Array<"up" | "down" | "left" | "right"> }) {
  const { toasts } = Base.useToastManager();
  return toasts.map((item) => (
    // Posição, altura, transform e transição da pilha ficam no toast.css.
    <Base.Root
      key={item.id}
      toast={item}
      swipeDirection={swipeDirection}
      data-slot="toast"
      className={cn(
        "box-border cursor-default rounded-uui-lg border border-uui-border bg-uui-surface-elevated text-uui-foreground shadow-uui-lg select-none",
        // data-limited: passou do limite, continua montado (inerte), mas some da pilha.
        "data-ending-style:opacity-0 data-limited:opacity-0",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-uui-ring",
      )}
    >
      <Base.Content
        data-slot="toast-content"
        className={cn(
          "box-border flex h-full items-center gap-3 overflow-hidden py-3 pr-3 pl-4 transition-opacity duration-(--uui-duration) ease-uui",
          // Recolhida, só o toast da frente mostra o conteúdo.
          "data-behind:not-data-expanded:opacity-0",
        )}
      >
        {item.type && ICONS[item.type] && (
          <svg
            data-slot="toast-icon"
            className={cn("size-5 flex-none", ICON_COLORS[item.type])}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            {ICONS[item.type]}
          </svg>
        )}
        <div data-slot="toast-text" className="flex min-w-0 flex-1 flex-col gap-1 text-sm leading-tight">
          <Base.Title data-slot="toast-title" className="m-0 font-medium wrap-anywhere" render={<div />} />
          <Base.Description data-slot="toast-description" className="m-0 wrap-anywhere text-uui-muted-foreground" />
        </div>
        <Base.Action data-slot="toast-action" className="flex-none" render={<Button variant="outline" size="sm" />} />
        <Base.Close
          data-slot="toast-close"
          className={cn(
            "-my-1.5 -mr-1.5 inline-flex size-11 flex-none cursor-pointer items-center justify-center rounded-uui-md border-0 bg-transparent p-0 text-uui-muted-foreground",
            "hover:bg-uui-accent hover:text-uui-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-uui-ring [&_svg]:size-4",
          )}
          aria-label={closeLabel}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </Base.Close>
      </Base.Content>
    </Base.Root>
  ));
}
