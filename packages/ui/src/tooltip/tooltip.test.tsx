import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { IconButton } from "../button/button";
import { expectNoA11yViolations } from "../test/a11y";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./tooltip";

function Exemplo({ onOpenChange, disabled }: { onOpenChange?: (open: boolean) => void; disabled?: boolean }) {
  return (
    <TooltipProvider delay={0}>
      <Tooltip onOpenChange={onOpenChange} disabled={disabled}>
        <TooltipTrigger render={<IconButton aria-label="Copiar">C</IconButton>} />
        <TooltipContent side="bottom">Copiar link</TooltipContent>
      </Tooltip>
      <button type="button">Outro</button>
    </TooltipProvider>
  );
}

describe("Tooltip", () => {
  it("abre ao passar o mouse e fecha ao sair", async () => {
    const onOpenChange = vi.fn();
    render(<Exemplo onOpenChange={onOpenChange} />);
    const trigger = screen.getByRole("button", { name: "Copiar" });
    expect(trigger.textContent).toBe("C");
    expect(screen.queryByText("Copiar link")).toBeNull();
    await userEvent.hover(trigger);
    const tip = await screen.findByText("Copiar link");
    expect(tip.dataset.slot).toBe("tooltip");
    await userEvent.unhover(trigger);
    await waitFor(() => expect(screen.queryByText("Copiar link")).toBeNull());
    expect(onOpenChange.mock.calls.map((c) => c[0])).toEqual([true, false]);
  });

  it("abre ao focar pelo teclado, fecha com Esc e mantém o foco no gatilho", async () => {
    render(<Exemplo />);
    const trigger = screen.getByRole("button", { name: "Copiar" });
    await userEvent.tab();
    expect(document.activeElement).toBe(trigger);
    await screen.findByText("Copiar link");
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByText("Copiar link")).toBeNull());
    expect(document.activeElement).toBe(trigger);
  });

  it("fecha quando o foco sai do gatilho", async () => {
    render(<Exemplo />);
    await userEvent.tab();
    await screen.findByText("Copiar link");
    await userEvent.tab();
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Outro" }));
    await waitFor(() => expect(screen.queryByText("Copiar link")).toBeNull());
  });

  it("não abre quando desabilitado", async () => {
    render(<Exemplo disabled />);
    await userEvent.hover(screen.getByRole("button", { name: "Copiar" }));
    await new Promise((r) => setTimeout(r, 50));
    expect(screen.queryByText("Copiar link")).toBeNull();
  });

  it("aplica o lado pedido e a seta", async () => {
    render(<Exemplo />);
    await userEvent.hover(screen.getByRole("button", { name: "Copiar" }));
    const tip = await screen.findByText("Copiar link");
    expect(tip.dataset.side).toBe("bottom");
    expect(tip.querySelector('[data-slot="tooltip-arrow"]')).not.toBeNull();
  });

  it("não tem violação de acessibilidade quando aberto", async () => {
    render(<Exemplo />);
    await userEvent.hover(screen.getByRole("button", { name: "Copiar" }));
    await screen.findByText("Copiar link");
    await expectNoA11yViolations();
  });
});
