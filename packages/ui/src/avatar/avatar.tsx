"use client";

import { cva } from "class-variance-authority";
import { Children, createContext, type HTMLAttributes, type ReactNode, useContext, useState } from "react";
import { cn } from "../utils/cn";

type AvatarSize = "sm" | "md" | "lg";

const avatarVariants = cva(
  [
    "box-border inline-flex flex-none items-center justify-center overflow-hidden align-middle select-none",
    "rounded-full bg-uui-muted text-uui-foreground font-uui leading-none font-medium",
    "[&_svg]:size-[55%]",
  ],
  {
    variants: {
      size: {
        sm: "size-uui-control-sm text-xs",
        md: "size-uui-control text-sm",
        lg: "size-uui-control-lg text-base",
      },
    },
  },
);

const AvatarGroupContext = createContext<AvatarSize | undefined>(undefined);

/** Primeira letra do primeiro e do último nome: "Ana Maria Souza" vira "AS". */
function initials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  const first = words[0]?.[0] ?? "";
  const last = words.length > 1 ? (words[words.length - 1]?.[0] ?? "") : "";
  return (first + last).toUpperCase();
}

export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
  /** Nome da pessoa ou entidade. Vira o nome acessível e a origem das iniciais. */
  name: string;
  /** Endereço da imagem. Se faltar ou falhar ao carregar, aparecem as iniciais. */
  src?: string;
  /** Substitui as iniciais calculadas (um ícone, por exemplo). */
  fallback?: ReactNode;
  /** Dentro de um `AvatarGroup` herda o tamanho do grupo. */
  size?: AvatarSize;
}

/** Foto de perfil com iniciais de reserva. */
export function Avatar({ name, src, fallback, size, className, ...props }: AvatarProps) {
  const groupSize = useContext(AvatarGroupContext);
  // Guardar o src que falhou (e não um booleano) faz uma imagem nova ser tentada de novo.
  const [failedSrc, setFailedSrc] = useState<string>();
  const showImage = src !== undefined && src !== "" && failedSrc !== src;
  const resolvedSize = size ?? groupSize ?? "md";

  return (
    <span role="img" aria-label={name} data-slot="avatar" className={cn(avatarVariants({ size: resolvedSize }), className)} data-size={resolvedSize} {...props}>
      {showImage ? (
        <img data-slot="avatar-image" className="size-full object-cover" src={src} alt="" onError={() => setFailedSrc(src)} />
      ) : (
        <span data-slot="avatar-fallback" aria-hidden="true">
          {fallback ?? initials(name)}
        </span>
      )}
    </span>
  );
}

export interface AvatarGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** Quantos avatares mostrar. O resto vira um "+N". */
  max?: number;
  /** Tamanho de todos os avatares do grupo. */
  size?: AvatarSize;
  /** Nome acessível do "+N". */
  overflowLabel?: (hidden: number) => string;
  children: ReactNode;
}

/** Avatares sobrepostos, com limite e contador do que ficou de fora. Dê um nome ao grupo com `aria-label`. */
export function AvatarGroup({ max, size = "md", overflowLabel = (hidden) => `mais ${hidden}`, className, children, ...props }: AvatarGroupProps) {
  const items = Children.toArray(children);
  const visible = max === undefined ? items : items.slice(0, Math.max(0, max));
  const hidden = items.length - visible.length;

  return (
    // biome-ignore lint/a11y/useSemanticElements: grupo de imagens, não um fieldset de formulário
    <div
      role="group"
      data-slot="avatar-group"
      className={cn(
        "inline-flex items-center",
        // Anel na cor do fundo separa os avatares sobrepostos.
        "*:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-uui-background [&>[data-slot=avatar]+[data-slot=avatar]]:-ml-2",
        className,
      )}
      {...props}
    >
      <AvatarGroupContext.Provider value={size}>
        {visible}
        {hidden > 0 && (
          <span
            role="img"
            aria-label={overflowLabel(hidden)}
            data-slot="avatar"
            className={cn(avatarVariants({ size }), "bg-uui-secondary text-uui-secondary-foreground")}
            data-size={size}
          >
            <span data-slot="avatar-fallback" aria-hidden="true">
              +{hidden}
            </span>
          </span>
        )}
      </AvatarGroupContext.Provider>
    </div>
  );
}
