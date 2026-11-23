"use client";

import { useRender } from "@base-ui/react/use-render";
import { forwardRef } from "react";
import { cn } from "../utils/cn";

export interface LinkProps extends Omit<useRender.ComponentProps<"a">, "ref"> {
  /** Link para fora do site: abre em nova aba, ganha ícone e avisa o leitor de tela. */
  external?: boolean;
  /** Aviso lido depois do texto de um link externo. */
  externalLabel?: string;
}

/**
 * Link de texto. Para usar o link do roteador, troque o elemento com `render`:
 * `<Link render={<RouterLink to="/pedidos" />}>Pedidos</Link>`.
 */
export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { external = false, externalLabel = "(abre em nova aba)", render, className, children, ...props },
  ref,
) {
  return useRender({
    defaultTagName: "a",
    render,
    ref,
    props: {
      // noopener impede a página aberta de controlar esta; vem antes de ...props para a aplicação poder trocar.
      ...(external ? { target: "_blank", rel: "noopener noreferrer" } : null),
      ...props,
      className: cn(
        "cursor-pointer rounded-uui-sm font-[inherit] font-medium text-uui-link",
        // Sublinhado sempre: um link no meio do texto não pode depender só da cor.
        "underline decoration-1 underline-offset-[0.2em] hover:decoration-2",
        "transition-[text-decoration-thickness] duration-(--uui-duration-fast) ease-uui",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-uui-ring",
        className,
      ),
      "data-slot": "link",
      "data-external": external || undefined,
      children: (
        <>
          {children}
          {external && (
            <>
              <svg
                data-slot="link-icon"
                className="ml-[0.2em] inline-block size-[0.9em] align-[-0.1em]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M14 5h5v5M19 5l-8 8M11 7H6v11h11v-5" />
              </svg>
              <span className="sr-only"> {externalLabel}</span>
            </>
          )}
        </>
      ),
    },
  });
});
