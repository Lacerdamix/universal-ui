"use client";

import { forwardRef, type InputHTMLAttributes, type ReactNode, useId } from "react";
import { cn } from "../utils/cn";
import { cx } from "../utils/cx";

export interface SelectCardProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "title" | "children"> {
  /** `checkbox`: várias escolhas. `radio`: uma só; dê o mesmo `name` aos cartões e ponha-os num grupo com nome (`fieldset` com `legend`). */
  type?: "checkbox" | "radio";
  /** Texto principal. É o nome acessível da escolha. */
  title: ReactNode;
  /** Linha de apoio abaixo do título. */
  description?: ReactNode;
  /** Foto, avatar ou ícone à esquerda. */
  media?: ReactNode;
  /** Conteúdo à direita, antes da marcação (ex.: uma etiqueta de alergia). Não ponha botões aqui: o cartão inteiro já é a escolha. */
  trailing?: ReactNode;
}

/**
 * Cartão inteiro tocável para escolher (ex.: as crianças no check-in, quem está buscando).
 * Por baixo é um checkbox ou radio nativo, então teclado, formulário e `register` funcionam como de costume.
 * Marcado ganha borda, fundo de realce e o sinal na caixa: o estado nunca depende só da cor.
 * `className` e `style` vão para o cartão; a ref e os demais atributos vão para o `<input>`.
 */
export const SelectCard = forwardRef<HTMLInputElement, SelectCardProps>(function SelectCard(
  {
    type = "checkbox",
    title,
    description,
    media,
    trailing,
    className,
    style,
    id: idProp,
    "aria-describedby": describedBy,
    "aria-labelledby": labelledBy,
    ...props
  },
  ref,
) {
  const ownId = useId();
  const id = idProp ?? ownId;
  const titleId = `${ownId}-title`;
  const descriptionId = `${ownId}-description`;
  const radio = type === "radio";

  return (
    <label
      htmlFor={id}
      data-slot="select-card"
      data-type={type}
      className={cn(
        "box-border flex min-h-16 w-full cursor-pointer items-center gap-3 p-3 font-uui text-uui-foreground",
        "rounded-uui-lg border border-uui-border bg-uui-surface shadow-uui-sm [-webkit-tap-highlight-color:transparent]",
        "transition-[background-color,border-color,box-shadow] duration-(--uui-duration-fast) ease-uui",
        "hover:has-[input:not(:disabled)]:border-uui-border-strong",
        "has-checked:border-uui-primary has-checked:bg-uui-accent has-checked:text-uui-accent-foreground has-checked:ring-1 has-checked:ring-uui-primary",
        "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-uui-ring",
        "has-disabled:cursor-not-allowed has-disabled:opacity-60 has-disabled:shadow-none",
        className,
      )}
      style={style}
    >
      {media != null && (
        <span data-slot="select-card-media" className="inline-flex flex-none">
          {media}
        </span>
      )}
      <span className="grid min-w-0 flex-1 gap-0.5">
        <span data-slot="select-card-title" id={titleId} className="text-base font-semibold leading-tight">
          {title}
        </span>
        {description != null && (
          <span data-slot="select-card-description" id={descriptionId} className="text-sm leading-normal text-uui-muted-foreground">
            {description}
          </span>
        )}
      </span>
      {trailing != null && (
        <span data-slot="select-card-trailing" className="inline-flex flex-none">
          {trailing}
        </span>
      )}
      <input
        ref={ref}
        type={type}
        id={id}
        // O cartão inteiro é o <label> (toque em qualquer parte), mas o nome é só o título: descrição vira ajuda.
        aria-labelledby={labelledBy ?? titleId}
        aria-describedby={cx(describedBy, description != null ? descriptionId : null) || undefined}
        data-slot="select-card-input"
        className={cn(
          "m-0 box-border grid size-6 flex-none cursor-pointer appearance-none place-content-center border-2 border-uui-input bg-uui-surface-elevated",
          // O foco aparece no cartão inteiro (has-focus-visible acima); aqui só se tira o anel duplicado.
          "outline-none disabled:cursor-not-allowed",
          "before:scale-0 before:bg-current before:transition-transform before:duration-(--uui-duration-fast) before:ease-uui",
          // Em alto contraste forçado o fundo some: devolve o desenho nativo e o anel de foco do sistema.
          "forced-colors:appearance-auto forced-colors:before:hidden forced-colors:focus-visible:outline-2",
          "text-uui-primary-foreground transition-[background-color,border-color] duration-(--uui-duration-fast) ease-uui",
          "checked:border-uui-primary checked:bg-uui-primary checked:before:scale-100",
          radio
            ? "rounded-full before:size-2.5 before:rounded-full"
            : "rounded-uui-sm before:size-3.5 before:[clip-path:polygon(14%_44%,0_65%,43%_100%,100%_22%,84%_8%,40%_68%)]",
        )}
        {...props}
      />
    </label>
  );
});
