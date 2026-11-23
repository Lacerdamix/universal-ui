import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "../button/button";
import { expectNoA11yViolations } from "../test/a11y";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "./alert-dialog";

function Exemplo({ onOpenChange, onConfirm }: { onOpenChange?: (open: boolean) => void; onConfirm?: () => void }) {
  return (
    <AlertDialog onOpenChange={onOpenChange}>
      <AlertDialogTrigger render={<Button variant="danger" />}>Excluir</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogTitle>Excluir registro?</AlertDialogTitle>
        <AlertDialogDescription>Essa ação não pode ser desfeita.</AlertDialogDescription>
        <AlertDialogFooter>
          <AlertDialogCancel />
          <AlertDialogAction variant="danger" onClick={onConfirm}>
            Excluir de vez
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

async function abrir() {
  await userEvent.click(screen.getByRole("button", { name: "Excluir" }));
  return screen.findByRole("alertdialog", { name: "Excluir registro?" });
}

describe("AlertDialog", () => {
  it("abre como alertdialog com nome, descrição, foco dentro e sem botão X", async () => {
    render(<Exemplo />);
    expect(screen.queryByRole("alertdialog")).toBeNull();
    const dialog = await abrir();
    expect(dialog.getAttribute("aria-describedby")).toBeTruthy();
    await waitFor(() => expect(dialog.contains(document.activeElement)).toBe(true));
    expect(screen.queryByRole("button", { name: "Fechar" })).toBeNull();
  });

  it("não fecha ao clicar fora", async () => {
    const onOpenChange = vi.fn();
    render(<Exemplo onOpenChange={onOpenChange} />);
    await abrir();
    const backdrop = document.querySelector('[data-slot="dialog-backdrop"]');
    expect(backdrop).not.toBeNull();
    await userEvent.click(backdrop as Element);
    await userEvent.click(document.body);
    expect(screen.getByRole("alertdialog")).toBeTruthy();
    expect(onOpenChange.mock.calls.map((c) => c[0])).toEqual([true]);
  });

  it("cancelar fecha sem confirmar e devolve o foco ao trigger", async () => {
    const onConfirm = vi.fn();
    render(<Exemplo onConfirm={onConfirm} />);
    const trigger = screen.getByRole("button", { name: "Excluir" });
    await abrir();
    await userEvent.click(screen.getByRole("button", { name: "Cancelar" }));
    await waitFor(() => expect(screen.queryByRole("alertdialog")).toBeNull());
    expect(onConfirm).not.toHaveBeenCalled();
    await waitFor(() => expect(document.activeElement).toBe(trigger));
  });

  it("a ação dispara o onClick e fecha", async () => {
    const onConfirm = vi.fn();
    render(<Exemplo onConfirm={onConfirm} />);
    await abrir();
    const action = screen.getByRole("button", { name: "Excluir de vez" });
    expect(action.dataset.variant).toBe("danger");
    await userEvent.click(action);
    expect(onConfirm).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(screen.queryByRole("alertdialog")).toBeNull());
  });

  it("pelo teclado: Tab percorre os botões, a página atrás fica inerte e Esc cancela", async () => {
    const { container } = render(<Exemplo />);
    const dialog = await abrir();
    await waitFor(() => expect(document.activeElement).toBe(screen.getByRole("button", { name: "Cancelar" })));
    await userEvent.tab();
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Excluir de vez" }));
    // A página atrás fica inerte. A volta do Tab do último para o primeiro depende da sentinela de foco
    // do Base UI e do atributo inert, que o jsdom não implementa; por isso não é testada aqui.
    expect(container.hasAttribute("data-base-ui-inert")).toBe(true);
    expect(container.getAttribute("aria-hidden")).toBe("true");
    expect(dialog.isConnected).toBe(true);
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("alertdialog")).toBeNull());
  });

  it("não tem violação de acessibilidade quando aberto", async () => {
    render(<Exemplo />);
    await expectNoA11yViolations(await abrir());
  });
});
