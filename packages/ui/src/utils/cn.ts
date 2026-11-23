import { type ClassValue, clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Ensina o tailwind-merge os nomes do tema da biblioteca, senão "h-uui-control h-8" ficaria com as duas classes.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      color: [(value: string) => value.startsWith("uui-")],
      font: ["uui", "uui-display", "uui-mono"],
      "font-weight": ["uui-heading"],
      radius: ["uui-sm", "uui-md", "uui-lg", "uui-xl"],
      shadow: ["uui-sm", "uui-md", "uui-lg"],
      ease: ["uui"],
      spacing: ["uui-control", "uui-control-sm", "uui-control-lg", "uui-control-x", "uui-cell-x", "uui-cell-y", "uui-gap"],
    },
  },
});

/** Junta classes e resolve conflitos do Tailwind: a última vence (`cn("px-4", "px-2")` → `"px-2"`). */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
