import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../utils/cn";

export interface ActionBarProps extends HTMLAttributes<HTMLDivElement> {
  /** Borda da área em que a barra fica presa ao rolar. */
  position?: "bottom" | "top";
  /** Mantém a barra visível ao rolar a área. Desligue para deixá-la no fluxo. */
  sticky?: boolean;
  /** Texto de contexto ao lado das ações: "3 alterações não salvas", "2 selecionados". */
  info?: ReactNode;
  /** Nome do grupo de ações para leitor de tela. */
  label?: string;
  /** As ações (botões). A principal vai por último. */
  children: ReactNode;
}

/**
 * Barra de ações presa na base ou no topo de uma área que rola: salvar e cancelar de um formulário longo,
 * ações sobre itens selecionados. Fica presa ao contêiner que rola (`position: sticky`), não à tela.
 */
export function ActionBar({ position = "bottom", sticky = true, info, label = "Ações", className, children, ...props }: ActionBarProps) {
  return (
    // biome-ignore lint/a11y/useSemanticElements: grupo nomeado de ações, não um fieldset de formulário
    <div
      data-slot="action-bar"
      className={cn(
        "@container box-border flex flex-wrap items-center justify-between gap-x-uui-gap gap-y-2 px-4 py-3",
        "bg-uui-surface-elevated font-uui text-sm text-uui-foreground",
        sticky && "sticky z-(--uui-z-sticky)",
        position === "bottom"
          ? // Na base da tela do celular, não fica embaixo do indicador de início.
            "bottom-0 border-t border-uui-border pb-[max(var(--uui-space-3),env(safe-area-inset-bottom))]"
          : "top-0 border-b border-uui-border",
        className,
      )}
      role="group"
      aria-label={label}
      data-position={position}
      data-sticky={sticky ? "" : undefined}
      {...props}
    >
      {info && (
        <div data-slot="action-bar-info" className="min-w-0 flex-auto leading-normal text-uui-muted-foreground">
          {info}
        </div>
      )}
      {/* Espaço estreito: as ações ocupam a largura toda, lado a lado, com alvo de toque largo. */}
      <div
        data-slot="action-bar-actions"
        className="ml-auto flex flex-wrap items-center justify-end gap-2 @max-[30rem]:flex-[1_1_100%] @max-[30rem]:*:flex-auto"
      >
        {children}
      </div>
    </div>
  );
}
