import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expectNoA11yViolations } from "../test/a11y";
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from "./context-menu";

interface Handlers {
  onAbrir?: () => void;
  onExcluir?: () => void;
  onOpenChange?: (open: boolean) => void;
  disabled?: boolean;
}

function Exemplo({ onAbrir, onExcluir, onOpenChange, disabled }: Handlers) {
  return (
    <ContextMenu onOpenChange={onOpenChange} disabled={disabled}>
      <ContextMenuTrigger tabIndex={0}>relatorio.pdf</ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem onClick={onAbrir}>
          Abrir <ContextMenuShortcut>↵</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuCheckboxItem>Fixar</ContextMenuCheckboxItem>
        <ContextMenuSeparator />
        <ContextMenuItem variant="danger" onClick={onExcluir}>
          Excluir
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}

const area = () => screen.getByText("relatorio.pdf");

describe("ContextMenu", () => {
  it("abre com o clique direito, com os itens do Menu", async () => {
    render(<Exemplo />);
    expect(screen.queryByRole("menu")).toBeNull();
    await userEvent.pointer({ keys: "[MouseRight]", target: area() });
    const menu = await screen.findByRole("menu");
    expect(menu.dataset.slot).toBe("context-menu");
    expect(screen.getByRole("menuitem", { name: /Abrir/ }).dataset.slot).toBe("menu-item");
    expect(screen.getByRole("menuitemcheckbox", { name: "Fixar" })).toBeTruthy();
    expect(screen.getByRole("separator")).toBeTruthy();
    expect(screen.getByRole("menuitem", { name: "Excluir" }).dataset.variant).toBe("danger");
  });

  it("o clique esquerdo não abre", async () => {
    render(<Exemplo />);
    await userEvent.click(area());
    expect(screen.queryByRole("menu")).toBeNull();
  });

  it("escolher um item dispara o onClick e fecha", async () => {
    const onAbrir = vi.fn();
    const onOpenChange = vi.fn();
    render(<Exemplo onAbrir={onAbrir} onOpenChange={onOpenChange} />);
    await userEvent.pointer({ keys: "[MouseRight]", target: area() });
    await userEvent.click(await screen.findByRole("menuitem", { name: /Abrir/ }));
    expect(onAbrir).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
    expect(onOpenChange.mock.calls.map((c) => c[0])).toEqual([true, false]);
  });

  it("pelo teclado: abre na área focada, setas navegam, Enter escolhe", async () => {
    const onExcluir = vi.fn();
    render(<Exemplo onExcluir={onExcluir} />);
    await userEvent.tab();
    expect(document.activeElement).toBe(area());
    // A tecla de menu e o Shift+F10 fazem o navegador disparar `contextmenu` no elemento focado.
    // O jsdom não faz essa tradução, então o evento é disparado direto.
    fireEvent.contextMenu(area());
    const menu = await screen.findByRole("menu");
    await waitFor(() => expect(menu.contains(document.activeElement)).toBe(true));
    await userEvent.keyboard("{ArrowDown}");
    await waitFor(() => expect(document.activeElement).toBe(screen.getByRole("menuitem", { name: /Abrir/ })));
    await userEvent.keyboard("{End}");
    await waitFor(() => expect(document.activeElement).toBe(screen.getByRole("menuitem", { name: "Excluir" })));
    await userEvent.keyboard("{Enter}");
    expect(onExcluir).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
  });

  it("fecha com Esc", async () => {
    render(<Exemplo />);
    await userEvent.pointer({ keys: "[MouseRight]", target: area() });
    await screen.findByRole("menu");
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
  });

  it("desabilitado não abre", async () => {
    render(<Exemplo disabled />);
    await userEvent.pointer({ keys: "[MouseRight]", target: area() });
    expect(screen.queryByRole("menu")).toBeNull();
  });

  it("não tem violação de acessibilidade quando aberto", async () => {
    render(<Exemplo />);
    await userEvent.pointer({ keys: "[MouseRight]", target: area() });
    await expectNoA11yViolations(await screen.findByRole("menu"));
  });
});
