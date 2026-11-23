import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "../button/button";
import { expectNoA11yViolations } from "../test/a11y";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogTitle, DialogTrigger } from "./dialog";

function Exemplo({ onOpenChange }: { onOpenChange?: (open: boolean) => void }) {
  return (
    <Dialog onOpenChange={onOpenChange}>
      <DialogTrigger render={<Button />}>Abrir</DialogTrigger>
      <DialogContent>
        <DialogTitle>Excluir registro</DialogTitle>
        <DialogDescription>Essa ação não pode ser desfeita.</DialogDescription>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>Cancelar</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

describe("Dialog", () => {
  it("abre pelo trigger com título e descrição como nome e descrição acessíveis", async () => {
    render(<Exemplo />);
    expect(screen.queryByRole("dialog")).toBeNull();
    await userEvent.click(screen.getByRole("button", { name: "Abrir" }));
    const dialog = await screen.findByRole("dialog", { name: "Excluir registro" });
    expect(dialog.getAttribute("aria-describedby")).toBeTruthy();
    expect(dialog.contains(document.activeElement)).toBe(true);
  });

  it("fecha com Esc e devolve o foco ao trigger", async () => {
    const onOpenChange = vi.fn();
    render(<Exemplo onOpenChange={onOpenChange} />);
    const trigger = screen.getByRole("button", { name: "Abrir" });
    await userEvent.click(trigger);
    await screen.findByRole("dialog");
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    expect(onOpenChange.mock.calls.map((c) => c[0])).toEqual([true, false]);
    await waitFor(() => expect(document.activeElement).toBe(trigger));
  });

  it("fecha pelo botão X e pelo DialogClose", async () => {
    render(<Exemplo />);
    await userEvent.click(screen.getByRole("button", { name: "Abrir" }));
    await userEvent.click(await screen.findByRole("button", { name: "Fechar" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());

    await userEvent.click(screen.getByRole("button", { name: "Abrir" }));
    await userEvent.click(await screen.findByRole("button", { name: "Cancelar" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });

  it("não tem violação de acessibilidade quando aberto", async () => {
    render(<Exemplo />);
    await userEvent.click(screen.getByRole("button", { name: "Abrir" }));
    await expectNoA11yViolations(await screen.findByRole("dialog"));
  });
});
