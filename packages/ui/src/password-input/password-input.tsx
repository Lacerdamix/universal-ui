"use client";

import { forwardRef, useState } from "react";
import { useFieldControl } from "../field/field";
import { Input, type InputProps } from "../input/input";
import { cn } from "../utils/cn";

// O texto não passa por baixo do botão.
const rightPadding = { sm: "pr-uui-control-sm", md: "pr-uui-control", lg: "pr-uui-control-lg" } as const;

export interface PasswordInputProps extends Omit<InputProps, "type"> {
  /** Nome do botão enquanto a senha está oculta. */
  showLabel?: string;
  /** Nome do botão enquanto a senha está à mostra. */
  hideLabel?: string;
}

/**
 * Campo de senha com botão de mostrar e ocultar. Não mede força nem valida: informe `autoComplete`
 * ("current-password" ou "new-password") conforme o formulário. `className` e `style` vão para o elemento raiz;
 * a ref e os demais atributos vão para o `<input>`.
 */
export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(function PasswordInput(
  { showLabel = "Mostrar senha", hideLabel = "Ocultar senha", size = "md", className, style, ...props },
  ref,
) {
  const field = useFieldControl();
  const [visible, setVisible] = useState(false);

  return (
    <span data-slot="password-input" className={cn("relative block w-full", className)} style={style} data-size={size}>
      {/* Com a senha à mostra o campo vira texto: sem corretor e sem maiúscula automática. */}
      <Input
        ref={ref}
        type={visible ? "text" : "password"}
        size={size}
        spellCheck={false}
        autoCapitalize="none"
        autoCorrect="off"
        className={rightPadding[size]}
        {...props}
      />
      <button
        type="button"
        data-slot="password-input-toggle"
        className={cn(
          // Quadrado da altura do campo, em qualquer tamanho e densidade.
          "absolute inset-y-0 right-0 inline-flex aspect-square min-w-6 cursor-pointer items-center justify-center rounded-uui-md border-0 bg-transparent p-0",
          "text-uui-muted-foreground hover:not-disabled:text-uui-foreground disabled:cursor-not-allowed disabled:opacity-50 [&_svg]:size-4.5",
          "focus-visible:outline-2 focus-visible:-outline-offset-3 focus-visible:outline-uui-ring",
        )}
        aria-label={visible ? hideLabel : showLabel}
        aria-pressed={visible}
        disabled={props.disabled ?? field.disabled}
        onClick={() => setVisible((v) => !v)}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z" />
          <circle cx="12" cy="12" r="3" />
          {/* O risco sobre o olho indica que clicar vai ocultar. */}
          {visible && <path d="M4 4l16 16" />}
        </svg>
      </button>
    </span>
  );
});
