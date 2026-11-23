"use client";

import { forwardRef, type TextareaHTMLAttributes, useEffect, useImperativeHandle, useRef } from "react";
import { useFieldControl } from "../field/field";
import { inputClasses } from "../input/input";
import { cn } from "../utils/cn";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Marca como inválido fora de um `Field`. Dentro de um `Field` com `error` isso é automático. */
  invalid?: boolean;
  /** Cresce com o conteúdo em vez de rolar. Para limitar, passe `style={{ maxHeight }}`. */
  autoResize?: boolean;
}

// Onde o navegador tem `field-sizing: content`, o CSS resolve sozinho e o JS não mexe na altura.
const nativeAutoSize = () => typeof CSS !== "undefined" && typeof CSS.supports === "function" && CSS.supports("field-sizing", "content");

function fitHeight(el: HTMLTextAreaElement | null) {
  if (!el || nativeAutoSize()) return;
  el.style.height = "auto";
  // scrollHeight não inclui a borda; com box-sizing: border-box a altura precisa incluir.
  el.style.height = `${el.scrollHeight + el.offsetHeight - el.clientHeight}px`;
}

/**
 * Campo de texto longo nativo. Dentro de um `Field` recebe id, descrição e erro sozinho.
 * Funciona direto com React Hook Form: `<Textarea {...register("obs")} />`.
 */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { invalid, autoResize = false, className, rows = 3, onInput, ...props },
  ref,
) {
  const field = useFieldControl();
  const inner = useRef<HTMLTextAreaElement>(null);
  useImperativeHandle(ref, () => inner.current as HTMLTextAreaElement, []);

  // Sem dependências de propósito: cobre o valor inicial e a troca de `value` controlado.
  useEffect(() => {
    if (autoResize) fitHeight(inner.current);
  });

  return (
    <textarea
      ref={inner}
      rows={rows}
      {...field}
      aria-invalid={invalid || field["aria-invalid"] || undefined}
      data-slot="textarea"
      className={cn(
        inputClasses,
        "block min-h-uui-control py-2 text-base resize-y disabled:resize-none",
        // Com field-sizing o atributo rows deixa de valer: o min-height garante umas três linhas.
        "data-auto-resize:resize-none data-auto-resize:field-sizing-content data-auto-resize:min-h-[calc(5.5rem+2px)]",
        className,
      )}
      data-auto-resize={autoResize ? "" : undefined}
      onInput={(event) => {
        onInput?.(event);
        if (autoResize) fitHeight(event.currentTarget);
      }}
      {...props}
    />
  );
});
