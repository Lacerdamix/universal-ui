"use client";

import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef, type MouseEvent, type ReactNode } from "react";
import { cn } from "../utils/cn";

/** Classes do botão. Exportado para estilizar outro elemento como botão (um Link do roteador, por exemplo). */
export const buttonVariants = cva(
  [
    "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-uui-md border border-transparent font-uui",
    "text-sm font-medium leading-none no-underline select-none cursor-pointer",
    "transition-colors duration-(--uui-duration-fast) ease-uui",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-uui-ring",
    "data-disabled:cursor-not-allowed data-disabled:opacity-50 data-loading:cursor-progress data-loading:opacity-80",
    "[&_svg]:size-[1.15em] [&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        primary: "bg-uui-primary text-uui-primary-foreground hover:not-data-disabled:bg-uui-primary-hover",
        secondary: "bg-uui-secondary text-uui-secondary-foreground hover:not-data-disabled:bg-uui-accent",
        outline: "border-uui-input bg-transparent text-uui-foreground hover:not-data-disabled:bg-uui-accent",
        ghost: "bg-transparent text-uui-foreground hover:not-data-disabled:bg-uui-accent",
        danger: "bg-uui-error text-uui-error-foreground hover:not-data-disabled:bg-uui-error-hover",
        link: "h-auto! px-0! bg-transparent text-uui-link underline underline-offset-[0.2em] hover:not-data-disabled:decoration-2",
      },
      size: {
        sm: "h-uui-control-sm px-uui-control-x text-xs",
        md: "h-uui-control px-[calc(var(--uui-control-padding)+0.25rem)]",
        lg: "h-uui-control-lg px-[calc(var(--uui-control-padding)+0.75rem)] text-base",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export interface ButtonProps extends Omit<useRender.ComponentProps<"button">, "ref">, VariantProps<typeof buttonVariants> {
  /** Mostra o indicador de carregamento e bloqueia o clique, mantendo o foco. */
  loading?: boolean;
}

/**
 * Botão de ação. Para virar link ou componente de rota, troque o elemento com `render`:
 * `<Button render={<a href="/x" />}>Abrir</Button>`. O link continua sendo um link para leitor de tela.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant, size, loading = false, disabled = false, render, className, children, onClick, ...props },
  ref,
) {
  const blocked = disabled || loading;
  return useRender({
    defaultTagName: "button",
    render,
    ref,
    props: {
      type: render ? undefined : "button",
      ...props,
      className: cn(buttonVariants({ variant, size }), className),
      "data-slot": "button",
      "data-variant": variant ?? "primary",
      "data-size": size ?? "md",
      "data-loading": loading || undefined,
      "data-disabled": blocked || undefined,
      "aria-busy": loading || undefined,
      // O disabled nativo tira o elemento da ordem de foco. Em loading e em links usamos aria-disabled.
      disabled: disabled && !render ? true : undefined,
      "aria-disabled": blocked && (loading || render) ? true : undefined,
      onClick: blocked ? (event: MouseEvent) => event.preventDefault() : onClick,
      children: (
        <>
          {loading && (
            <span
              className="size-[1em] shrink-0 animate-spin rounded-full border-2 border-current border-r-transparent motion-reduce:animate-none"
              aria-hidden="true"
            />
          )}
          {children}
        </>
      ),
    },
  });
});

export interface IconButtonProps extends Omit<ButtonProps, "children"> {
  /** Obrigatório: um botão só com ícone precisa de nome para leitor de tela. */
  "aria-label": string;
  children: ReactNode;
}

const iconSize = { sm: "w-uui-control-sm", md: "w-uui-control", lg: "w-uui-control-lg" } as const;

/** Botão quadrado só com ícone. */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton({ variant = "ghost", size, className, ...props }, ref) {
  return <Button ref={ref} variant={variant} size={size} className={cn("px-0", iconSize[size ?? "md"], className)} {...props} />;
});
