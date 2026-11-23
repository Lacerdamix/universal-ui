import { forwardRef, type InputHTMLAttributes } from "react";
import { useFieldControl } from "../field/field";
import { cn } from "../utils/cn";

/** Aparência de campo de texto. Exportado para outros controles (select, textarea) usarem a mesma base. */
export const inputClasses = cn(
  "box-border m-0 w-full rounded-uui-md border border-uui-input bg-uui-surface-elevated px-uui-control-x font-uui leading-normal text-uui-foreground",
  "transition-[border-color,box-shadow] duration-(--uui-duration-fast) ease-uui",
  "placeholder:text-uui-muted-foreground placeholder:opacity-100",
  "hover:not-disabled:not-read-only:border-uui-foreground",
  "focus-visible:border-uui-ring focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-uui-ring",
  "read-only:bg-uui-muted disabled:cursor-not-allowed disabled:bg-uui-muted disabled:text-uui-muted-foreground",
  "aria-invalid:border-uui-error aria-invalid:focus-visible:outline-uui-error",
);

// text-base no tamanho médio: 16px evita o zoom automático do iOS ao focar.
export const inputSizes = { sm: "h-uui-control-sm text-sm", md: "h-uui-control text-base", lg: "h-uui-control-lg text-lg" } as const;

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  size?: "sm" | "md" | "lg";
  /** Marca como inválido fora de um `Field`. Dentro de um `Field` com `error` isso é automático. */
  invalid?: boolean;
}

/**
 * Campo de texto nativo. Dentro de um `Field` recebe id, descrição e erro sozinho.
 * Funciona direto com React Hook Form: `<Input {...register("email")} />`.
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input({ size = "md", invalid, className, ...props }, ref) {
  const field = useFieldControl();
  return (
    <input
      ref={ref}
      {...field}
      aria-invalid={invalid || field["aria-invalid"] || undefined}
      data-slot="input"
      data-size={size}
      className={cn(inputClasses, inputSizes[size], className)}
      {...props}
    />
  );
});
