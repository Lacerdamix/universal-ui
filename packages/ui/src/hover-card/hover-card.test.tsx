import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expectNoA11yViolations } from "../test/a11y";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "./hover-card";

function Exemplo({ onOpenChange, arrow }: { onOpenChange?: (open: boolean) => void; arrow?: boolean }) {
  return (
    <>
      <HoverCard onOpenChange={onOpenChange}>
        <HoverCardTrigger href="#maria" delay={0} closeDelay={0}>
          Maria Souza
        </HoverCardTrigger>
        <HoverCardContent side="top" arrow={arrow}>
          Gerente comercial
        </HoverCardContent>
      </HoverCard>
      <button type="button">Outro</button>
    </>
  );
}

describe("HoverCard", () => {
  it("o gatilho é um link de verdade", () => {
    render(<Exemplo />);
    const link = screen.getByRole("link", { name: "Maria Souza" });
    expect(link.getAttribute("href")).toBe("#maria");
    expect(link.dataset.slot).toBe("hover-card-trigger");
  });

  it("abre ao passar o mouse e fecha ao sair", async () => {
    const onOpenChange = vi.fn();
    render(<Exemplo onOpenChange={onOpenChange} />);
    const link = screen.getByRole("link", { name: "Maria Souza" });
    expect(screen.queryByText("Gerente comercial")).toBeNull();
    await userEvent.hover(link);
    const card = await screen.findByText("Gerente comercial");
    expect(card.dataset.slot).toBe("hover-card");
    expect(card.dataset.side).toBe("top");
    await userEvent.unhover(link);
    await waitFor(() => expect(screen.queryByText("Gerente comercial")).toBeNull());
    expect(onOpenChange.mock.calls.map((c) => c[0])).toEqual([true, false]);
  });

  it("abre ao focar pelo teclado, fecha com Esc e mantém o foco no link", async () => {
    render(<Exemplo />);
    const link = screen.getByRole("link", { name: "Maria Souza" });
    await userEvent.tab();
    expect(document.activeElement).toBe(link);
    await screen.findByText("Gerente comercial");
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByText("Gerente comercial")).toBeNull());
    expect(document.activeElement).toBe(link);
  });

  it("fecha quando o foco sai do link", async () => {
    render(<Exemplo />);
    await userEvent.tab();
    await screen.findByText("Gerente comercial");
    await userEvent.tab();
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Outro" }));
    await waitFor(() => expect(screen.queryByText("Gerente comercial")).toBeNull());
  });

  it("mostra a seta só quando pedida", async () => {
    const { unmount } = render(<Exemplo />);
    await userEvent.hover(screen.getByRole("link", { name: "Maria Souza" }));
    expect((await screen.findByText("Gerente comercial")).querySelector('[data-slot="hover-card-arrow"]')).toBeNull();
    unmount();
    render(<Exemplo arrow />);
    await userEvent.hover(screen.getByRole("link", { name: "Maria Souza" }));
    expect((await screen.findByText("Gerente comercial")).querySelector('[data-slot="hover-card-arrow"]')).not.toBeNull();
  });

  it("não tem violação de acessibilidade quando aberto", async () => {
    render(<Exemplo />);
    await userEvent.hover(screen.getByRole("link", { name: "Maria Souza" }));
    await screen.findByText("Gerente comercial");
    await expectNoA11yViolations();
  });
});
