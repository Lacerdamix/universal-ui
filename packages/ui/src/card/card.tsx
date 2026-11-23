"use client";

import { useRender } from "@base-ui/react/use-render";
import type { HTMLAttributes } from "react";
import { cn } from "../utils/cn";

/** Superfície que agrupa um assunto. Monte com CardHeader, CardContent e CardFooter. */
export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="card"
      className={cn(
        "box-border flex flex-col gap-uui-gap p-6 max-[480px]:p-4",
        "rounded-uui-xl border border-solid border-uui-border bg-uui-surface-elevated text-uui-foreground shadow-uui-sm font-uui",
        className,
      )}
      {...props}
    />
  );
}

/** Topo do cartão: título, descrição e, se quiser, uma ação. */
export function CardHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div data-slot="card-header" className={cn("flex flex-col gap-1", className)} {...props} />;
}

/** Título do cartão. É um `<h3>`; ajuste o nível à página com `render`: `<CardTitle render={<h2 />}>`. */
export function CardTitle({ render, className, ...props }: useRender.ComponentProps<"h3">) {
  return useRender({
    defaultTagName: "h3",
    render,
    props: { ...props, "data-slot": "card-title", className: cn("m-0 font-uui-display text-lg leading-tight font-uui-heading", className) },
  });
}

export function CardDescription({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return <p data-slot="card-description" className={cn("m-0 text-sm leading-normal text-uui-muted-foreground", className)} {...props} />;
}

/** Corpo do cartão. */
export function CardContent({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div data-slot="card-content" className={cn("text-sm leading-normal", className)} {...props} />;
}

/** Rodapé com as ações do cartão. */
export function CardFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div data-slot="card-footer" className={cn("flex flex-wrap items-center justify-end gap-3", className)} {...props} />;
}
