"use client";

import { Tabs as Base } from "@base-ui/react/tabs";
import type { ComponentProps } from "react";
import { cn } from "../utils/cn";

type WithClassName<T> = Omit<T, "className"> & { className?: string };

/**
 * Raiz das abas. `defaultValue` ou `value` + `onValueChange` dizem a aba ativa.
 * `orientation="vertical"` põe a lista ao lado dos painéis e troca as setas do teclado para cima e baixo.
 */
export function Tabs({ className, ...props }: WithClassName<ComponentProps<typeof Base.Root>>) {
  return (
    <Base.Root
      data-slot="tabs"
      className={cn("flex min-w-0 flex-col gap-4 font-uui text-uui-foreground data-[orientation=vertical]:flex-row", className)}
      {...props}
    />
  );
}

export interface TabsListProps extends WithClassName<ComponentProps<typeof Base.List>> {
  /** Mostra a barra que desliza até a aba ativa. */
  indicator?: boolean;
}

/**
 * Lista de abas. Na horizontal rola de lado quando não cabe (celular). Setas movem o foco e Enter ou Espaço ativam;
 * com `activateOnFocus` a aba já ativa ao receber o foco. Sem texto visível que a nomeie, passe `aria-label`.
 */
export function TabsList({ indicator = true, className, children, ...props }: TabsListProps) {
  return (
    <Base.List
      data-slot="tabs-list"
      className={cn(
        "relative flex flex-none gap-1 shadow-[inset_0_-1px_0_var(--uui-border)]",
        // Celular: as abas não quebram nem encolhem; a lista rola de lado, sem barra visível.
        "data-[orientation=horizontal]:overflow-x-auto data-[orientation=horizontal]:overscroll-x-contain",
        "data-[orientation=horizontal]:[scrollbar-width:none] data-[orientation=horizontal]:[&::-webkit-scrollbar]:hidden",
        "data-[orientation=vertical]:flex-col data-[orientation=vertical]:shadow-[inset_-1px_0_0_var(--uui-border)]",
        className,
      )}
      {...props}
    >
      {children}
      {/* A aba ativa não depende só da cor do texto: a barra marca a posição. */}
      {indicator && (
        <Base.Indicator
          data-slot="tabs-indicator"
          className={cn(
            "absolute bottom-0 left-0 h-0.5 w-(--active-tab-width) translate-x-(--active-tab-left) bg-uui-primary",
            "transition-[translate,width,height] duration-(--uui-duration) ease-uui",
            "data-[orientation=vertical]:top-0 data-[orientation=vertical]:right-0 data-[orientation=vertical]:bottom-auto data-[orientation=vertical]:left-auto",
            "data-[orientation=vertical]:h-(--active-tab-height) data-[orientation=vertical]:w-0.5",
            "data-[orientation=vertical]:translate-x-0 data-[orientation=vertical]:translate-y-(--active-tab-top)",
          )}
        />
      )}
    </Base.List>
  );
}

/** Aba. O `value` liga ao `TabsContent` de mesmo valor. */
export function TabsTrigger({ className, ...props }: WithClassName<ComponentProps<typeof Base.Tab>>) {
  return (
    <Base.Tab
      data-slot="tabs-trigger"
      className={cn(
        "m-0 box-border inline-flex h-uui-control flex-none cursor-pointer items-center justify-center gap-2 px-uui-control-x whitespace-nowrap select-none",
        "rounded-uui-sm border-0 bg-transparent font-[inherit] text-sm leading-none font-medium text-uui-muted-foreground",
        "transition-colors duration-(--uui-duration-fast) ease-uui hover:not-data-disabled:text-uui-foreground data-active:text-uui-foreground",
        "data-disabled:cursor-not-allowed data-disabled:opacity-50",
        "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-uui-ring",
        "data-[orientation=vertical]:justify-start [&_svg]:size-[1.15em] [&_svg]:flex-none",
        className,
      )}
      {...props}
    />
  );
}

/** Painel de uma aba. Só o ativo fica no DOM, a não ser com `keepMounted`. */
export function TabsContent({ className, ...props }: WithClassName<ComponentProps<typeof Base.Panel>>) {
  return (
    <Base.Panel
      data-slot="tabs-content"
      className={cn(
        "min-w-0 flex-1 text-sm leading-normal [&[hidden]]:hidden",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-uui-ring",
        className,
      )}
      {...props}
    />
  );
}
