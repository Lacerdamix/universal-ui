"use client";

import { forwardRef, useImperativeHandle, useRef } from "react";
import { useFieldControl } from "../field/field";
import { Input, type InputProps } from "../input/input";
import { cn } from "../utils/cn";

// Lupa à esquerda, botão de limpar à direita: o texto não passa por baixo deles.
const inlinePadding = { sm: "px-uui-control-sm", md: "px-uui-control", lg: "px-uui-control-lg" } as const;

export interface SearchInputProps extends Omit<InputProps, "type"> {
  /** Nome do botão de limpar para leitor de tela. */
  clearLabel?: string;
  /** Chamado depois que o botão de limpar esvazia o campo (o `onChange` também dispara, com valor vazio). */
  onClear?: () => void;
}

/**
 * Campo de busca: `<input type="search">` com lupa e botão de limpar, que só aparece quando há texto.
 * Não busca nem filtra nada: devolve o texto pelo `onChange`. `className` e `style` vão para o elemento raiz;
 * a ref e os demais atributos vão para o `<input>`.
 */
export const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(function SearchInput(
  { clearLabel = "Limpar busca", onClear, size = "md", className, style, placeholder, ...props },
  ref,
) {
  const field = useFieldControl();
  const inner = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => inner.current as HTMLInputElement, []);
  const locked = (props.disabled ?? field.disabled) || props.readOnly;

  function clear() {
    const input = inner.current;
    if (!input) return;
    // Setter nativo + evento "input": o React enxerga a mudança e chama o onChange,
    // seja o campo controlado, não controlado ou registrado no React Hook Form.
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set?.call(input, "");
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.focus();
    onClear?.();
  }

  return (
    <span data-slot="search-input" className={cn("relative block w-full text-uui-muted-foreground", className)} style={style} data-size={size}>
      <svg
        data-slot="search-input-icon"
        className="pointer-events-none absolute top-1/2 left-uui-control-x size-4 -translate-y-1/2"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="M20 20l-3.5-3.5" />
      </svg>
      {/* O botão some com peer-placeholder-shown, por isso sempre existe um placeholder (nem que seja um espaço). */}
      <Input
        ref={inner}
        type="search"
        size={size}
        placeholder={placeholder || " "}
        className={cn(
          // appearance-none tira o desenho arredondado do Safari; o X nativo do WebKit sai porque o botão próprio tem nome.
          "peer appearance-none [&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-decoration]:appearance-none",
          inlinePadding[size],
        )}
        {...props}
      />
      <button
        type="button"
        data-slot="search-input-clear"
        className={cn(
          // Quadrado da altura do campo, em qualquer tamanho e densidade.
          "absolute inset-y-0 right-0 inline-flex aspect-square min-w-6 cursor-pointer items-center justify-center rounded-uui-md border-0 bg-transparent p-0",
          "text-uui-muted-foreground hover:text-uui-foreground [&_svg]:size-4",
          "focus-visible:outline-2 focus-visible:-outline-offset-3 focus-visible:outline-uui-ring",
          // Bloqueado (nada a limpar) ou campo vazio: o botão some da tela, do foco e do leitor de tela.
          "disabled:hidden peer-placeholder-shown:hidden",
        )}
        aria-label={clearLabel}
        disabled={locked}
        onClick={clear}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
    </span>
  );
});
