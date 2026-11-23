import { cn } from "./cn";

describe("cn", () => {
  it("resolve conflito entre classes do tema uui e classes padrão do Tailwind", () => {
    expect(cn("h-uui-control", "h-8")).toBe("h-8");
    expect(cn("rounded-uui-md", "rounded-full")).toBe("rounded-full");
    expect(cn("shadow-uui-md", "shadow-none")).toBe("shadow-none");
    expect(cn("bg-uui-primary", "bg-red-500")).toBe("bg-red-500");
    expect(cn("px-uui-control-x", "px-2")).toBe("px-2");
    expect(cn("font-uui-display", "font-mono")).toBe("font-mono");
    expect(cn("border-uui-input", "border-red-500")).toBe("border-red-500");
  });

  it("não confunde grupos diferentes", () => {
    expect(cn("text-uui-muted-foreground", "text-sm")).toBe("text-uui-muted-foreground text-sm");
    expect(cn("font-uui-display", "font-uui-heading")).toBe("font-uui-display font-uui-heading");
    expect(cn("outline-uui-ring", "outline-2")).toBe("outline-uui-ring outline-2");
    expect(cn("border-uui-input", "border-2")).toBe("border-uui-input border-2");
  });

  it("ignora valores vazios", () => {
    expect(cn("a", false, null, undefined, "", "b")).toBe("a b");
  });
});
