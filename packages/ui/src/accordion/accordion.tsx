"use client";

import { Accordion as Base } from "@base-ui/react/accordion";
import type { ComponentProps } from "react";
import { cn } from "../utils/cn";

type WithClassName<T> = Omit<T, "className"> & { className?: string };

/**
 * Lista de seções que abrem e fecham. Por padrão só uma fica aberta; com `multiple`, várias.
 * `defaultValue` ou `value` + `onValueChange` recebem a lista de `value` dos itens abertos.
 */
export function Accordion({ className, ...props }: WithClassName<ComponentProps<typeof Base.Root>>) {
  return <Base.Root data-slot="accordion" className={cn("flex flex-col font-uui text-uui-foreground", className)} {...props} />;
}

/** Uma seção. `value` identifica o item no `value` da raiz; `disabled` bloqueia. */
export function AccordionItem({ className, ...props }: WithClassName<ComponentProps<typeof Base.Item>>) {
  return <Base.Item data-slot="accordion-item" className={cn("border-b border-uui-border", className)} {...props} />;
}

export interface AccordionTriggerProps extends WithClassName<ComponentProps<typeof Base.Trigger>> {
  /** Nível do título que embrulha o botão, para encaixar na hierarquia da página. */
  level?: 2 | 3 | 4 | 5 | 6;
}

/** Cabeçalho clicável da seção: um botão dentro de um título, com a seta que gira ao abrir. */
export function AccordionTrigger({ level = 3, className, children, ...props }: AccordionTriggerProps) {
  const Heading = `h${level}` as const;
  return (
    <Base.Header data-slot="accordion-header" className="m-0 [font:inherit]" render={<Heading />}>
      <Base.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "m-0 box-border flex min-h-uui-control-lg w-full cursor-pointer items-center justify-between gap-4 px-0 py-3 text-left",
          "rounded-uui-sm border-0 bg-transparent font-[inherit] text-sm leading-tight font-medium text-inherit",
          "hover:not-data-disabled:underline hover:not-data-disabled:underline-offset-[0.2em]",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-uui-ring",
          "data-disabled:cursor-not-allowed data-disabled:opacity-50",
          className,
        )}
        {...props}
      >
        {children}
        <svg
          data-slot="accordion-chevron"
          className="size-4 flex-none text-uui-muted-foreground transition-[rotate] duration-(--uui-duration) ease-uui [[data-panel-open]>&]:rotate-180"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </Base.Trigger>
    </Base.Header>
  );
}

/** Conteúdo da seção, com animação de altura. Fora do DOM quando fechado, a não ser com `keepMounted`. */
export function AccordionContent({ className, children, ...props }: WithClassName<ComponentProps<typeof Base.Panel>>) {
  return (
    // O Base UI mede o conteúdo e publica a altura; a transição vai de 0 até ela e volta.
    <Base.Panel
      data-slot="accordion-panel"
      className={cn(
        "box-border h-(--accordion-panel-height) overflow-hidden transition-[height] duration-(--uui-duration) ease-uui",
        "data-ending-style:h-0 data-starting-style:h-0",
      )}
      {...props}
    >
      <div data-slot="accordion-content" className={cn("pb-4 text-sm leading-normal text-uui-muted-foreground", className)}>
        {children}
      </div>
    </Base.Panel>
  );
}
