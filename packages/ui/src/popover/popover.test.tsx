import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "../button/button";
import { expectNoA11yViolations } from "../test/a11y";
import { Popover, PopoverClose, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger } from "./popover";

function Exemplo({ onOpenChange, arrow }: { onOpenChange?: (open: boolean) => void; arrow?: boolean }) {
  return (
    <>
      <Popover onOpenChange={onOpenChange}>
        <PopoverTrigger render={<Button variant="outline" />}>Filtros</PopoverTrigger>
        <PopoverContent arrow={arrow} side="top" align="start">
          <PopoverTitle>Filtrar pedidos</PopoverTitle>
          <PopoverDescription>Escolha o período.</PopoverDescription>
          <input aria-label="De" />
          <PopoverClose render={<Button size="sm" />}>Aplicar</PopoverClose>
        </PopoverContent>
      </Popover>
      <p>Texto fora</p>
    </>
  );
}

async function abrir() {
  await userEvent.click(screen.getByRole("button", { name: "Filtros" }));
  return screen.findByRole("dialog", { name: "Filtrar pedidos" });
}

describe("Popover", () => {
  it("abre pelo gatilho com título e descrição acessíveis e leva o foco para dentro", async () => {
    render(<Exemplo />);
    const trigger = screen.getByRole("button", { name: "Filtros" });
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    expect(screen.queryByRole("dialog")).toBeNull();
    const popup = await abrir();
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    expect(popup.getAttribute("aria-describedby")).toBeTruthy();
    await waitFor(() => expect(popup.contains(document.activeElement)).toBe(true));
  });

  it("fecha com Esc e devolve o foco ao gatilho", async () => {
    const onOpenChange = vi.fn();
    render(<Exemplo onOpenChange={onOpenChange} />);
    const trigger = screen.getByRole("button", { name: "Filtros" });
    await abrir();
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    expect(onOpenChange.mock.calls.map((c) => c[0])).toEqual([true, false]);
    await waitFor(() => expect(document.activeElement).toBe(trigger));
  });

  it("fecha ao clicar fora, pelo PopoverClose e clicando de novo no gatilho", async () => {
    render(<Exemplo />);
    await abrir();
    await userEvent.click(screen.getByText("Texto fora"));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());

    await abrir();
    await userEvent.click(screen.getByRole("button", { name: "Aplicar" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());

    await abrir();
    await userEvent.click(screen.getByRole("button", { name: "Filtros" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });

  it("abre pelo teclado com Enter", async () => {
    render(<Exemplo />);
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    expect(await screen.findByRole("dialog", { name: "Filtrar pedidos" })).toBeTruthy();
  });

  it("aplica lado, alinhamento e seta opcional", async () => {
    const { unmount } = render(<Exemplo />);
    let popup = await abrir();
    expect(popup.dataset.side).toBe("top");
    expect(popup.dataset.align).toBe("start");
    expect(popup.querySelector('[data-slot="popover-arrow"]')).toBeNull();
    unmount();

    render(<Exemplo arrow />);
    popup = await abrir();
    expect(popup.querySelector('[data-slot="popover-arrow"]')).not.toBeNull();
  });

  it("não tem violação de acessibilidade quando aberto", async () => {
    render(<Exemplo />);
    await abrir();
    await expectNoA11yViolations();
  });
});
