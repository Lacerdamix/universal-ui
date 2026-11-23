import { cva } from "class-variance-authority";
import type { HTMLAttributes } from "react";
import { cn } from "../utils/cn";

const skeletonVariants = cva("box-border block w-full bg-uui-accent animate-pulse motion-reduce:animate-none", {
  variants: {
    shape: {
      line: "h-[1em] rounded-uui-sm",
      circle: "aspect-square h-auto w-uui-control rounded-full",
      block: "h-16 rounded-uui-md",
    },
  },
});

export interface SkeletonProps extends HTMLAttributes<HTMLSpanElement> {
  /** `line` imita uma linha de texto, `circle` um avatar, `block` uma imagem ou cartão. */
  shape?: "line" | "circle" | "block";
  /** Largura. Número vira px. No círculo define também a altura. */
  width?: number | string;
  /** Altura. Número vira px. */
  height?: number | string;
}

/**
 * Marcador de conteúdo que ainda está carregando. É decorativo (`aria-hidden`): quem avisa o leitor de tela
 * é o contêiner, com `aria-busy`, ou um `LoadingState`.
 */
export function Skeleton({ shape = "line", width, height, className, style, ...props }: SkeletonProps) {
  return (
    <span
      aria-hidden="true"
      data-slot="skeleton"
      className={cn(skeletonVariants({ shape }), className)}
      data-shape={shape}
      style={{ width, height, ...style }}
      {...props}
    />
  );
}
