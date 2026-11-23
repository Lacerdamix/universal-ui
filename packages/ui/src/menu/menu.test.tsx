import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "../button/button";
import { expectNoA11yViolations } from "../test/a11y";
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuItem,
  MenuLabel,
  MenuLinkItem,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuShortcut,
  MenuTrigger,
} from "./menu";

interface Handlers {
  onEditar?: () => void;
  onArquivar?: () => void;
  onExcluir?: () => void;
  onChecked?: (checked: boolean) => void;
  onOrdem?: (value: string) => void;
  onOpenChange?: (open: boolean) => void;
}

function Exemplo({ onEditar, onArquivar, onExcluir, onChecked, onOrdem, onOpenChange }: Handlers) {
  return (
    <Menu onOpenChange={onOpenChange}>
      <MenuTrigger render={<Button variant="outline" />}>Ações</MenuTrigger>
      <MenuContent>
        <MenuGroup>
          <MenuLabel>Registro</MenuLabel>
          <MenuItem onClick={onEditar}>
            Editar <MenuShortcut>⌘E</MenuShortcut>
          </MenuItem>
          <MenuItem disabled onClick={onArquivar}>
            Arquivar
          </MenuItem>
          <MenuLinkItem href="#historico">Histórico</MenuLinkItem>
        </MenuGroup>
        <MenuSeparator />
        <MenuCheckboxItem onCheckedChange={onChecked}>Fixar no topo</MenuCheckboxItem>
        <MenuRadioGroup defaultValue="data" onValueChange={onOrdem}>
          <MenuLabel>Ordenar por</MenuLabel>
          <MenuRadioItem value="data">Data</MenuRadioItem>
          <MenuRadioItem value="valor">Valor</MenuRadioItem>
        </MenuRadioGroup>
        <MenuSeparator />
        <MenuItem variant="danger" onClick={onExcluir}>
          Excluir
        </MenuItem>
      </MenuContent>
    </Menu>
  );
}

async function abrir() {
  await userEvent.click(screen.getByRole("button", { name: "Ações" }));
  return screen.findByRole("menu");
}

describe("Menu", () => {
  it("abre pelo gatilho com itens, grupo rotulado, link e separadores", async () => {
    render(<Exemplo />);
    const trigger = screen.getByRole("button", { name: "Ações" });
    expect(trigger.getAttribute("aria-haspopup")).toBe("menu");
    expect(screen.queryByRole("menu")).toBeNull();
    await abrir();
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByRole("menuitem", { name: /Editar/ })).toBeTruthy();
    expect(screen.getByRole("group", { name: "Registro" })).toBeTruthy();
    expect(screen.getByRole("menuitem", { name: "Histórico" }).getAttribute("href")).toBe("#historico");
    expect(screen.getAllByRole("separator")).toHaveLength(2);
    expect(screen.getByText("⌘E").dataset.slot).toBe("menu-shortcut");
    expect(screen.getByRole("menuitem", { name: "Excluir" }).dataset.variant).toBe("danger");
  });

  it("escolher um item dispara o onClick, fecha e devolve o foco ao gatilho", async () => {
    const onEditar = vi.fn();
    const onOpenChange = vi.fn();
    render(<Exemplo onEditar={onEditar} onOpenChange={onOpenChange} />);
    await abrir();
    await userEvent.click(screen.getByRole("menuitem", { name: /Editar/ }));
    expect(onEditar).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
    expect(onOpenChange.mock.calls.map((c) => c[0])).toEqual([true, false]);
    await waitFor(() => expect(document.activeElement).toBe(screen.getByRole("button", { name: "Ações" })));
  });

  it("pelo teclado: Enter abre, setas navegam e dão a volta, item desabilitado não ativa, Enter escolhe", async () => {
    const onArquivar = vi.fn();
    const onExcluir = vi.fn();
    render(<Exemplo onArquivar={onArquivar} onExcluir={onExcluir} />);
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    await screen.findByRole("menu");
    await waitFor(() => expect(document.activeElement).toBe(screen.getByRole("menuitem", { name: /Editar/ })));
    await userEvent.keyboard("{ArrowDown}");
    await waitFor(() => expect(document.activeElement).toBe(screen.getByRole("menuitem", { name: "Arquivar" })));
    await userEvent.keyboard("{Enter}");
    expect(onArquivar).not.toHaveBeenCalled();
    expect(screen.getByRole("menu")).toBeTruthy();
    await userEvent.keyboard("{End}");
    await waitFor(() => expect(document.activeElement).toBe(screen.getByRole("menuitem", { name: "Excluir" })));
    await userEvent.keyboard("{ArrowDown}");
    await waitFor(() => expect(document.activeElement).toBe(screen.getByRole("menuitem", { name: /Editar/ })));
    await userEvent.keyboard("{ArrowUp}");
    await waitFor(() => expect(document.activeElement).toBe(screen.getByRole("menuitem", { name: "Excluir" })));
    await userEvent.keyboard("{Enter}");
    expect(onExcluir).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
  });

  it("fecha com Esc e devolve o foco", async () => {
    render(<Exemplo />);
    await abrir();
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
    await waitFor(() => expect(document.activeElement).toBe(screen.getByRole("button", { name: "Ações" })));
  });

  it("item de checkbox alterna sem fechar o menu", async () => {
    const onChecked = vi.fn();
    render(<Exemplo onChecked={onChecked} />);
    await abrir();
    const item = screen.getByRole("menuitemcheckbox", { name: "Fixar no topo" });
    expect(item.getAttribute("aria-checked")).toBe("false");
    await userEvent.click(item);
    expect(item.getAttribute("aria-checked")).toBe("true");
    expect(onChecked.mock.calls[0]?.[0]).toBe(true);
    await userEvent.click(item);
    expect(item.getAttribute("aria-checked")).toBe("false");
    expect(screen.getByRole("menu")).toBeTruthy();
  });

  it("itens de radio trocam a escolha do grupo", async () => {
    const onOrdem = vi.fn();
    render(<Exemplo onOrdem={onOrdem} />);
    await abrir();
    const data = screen.getByRole("menuitemradio", { name: "Data" });
    const valor = screen.getByRole("menuitemradio", { name: "Valor" });
    expect(data.getAttribute("aria-checked")).toBe("true");
    await userEvent.click(valor);
    expect(onOrdem.mock.calls[0]?.[0]).toBe("valor");
    expect(valor.getAttribute("aria-checked")).toBe("true");
    expect(data.getAttribute("aria-checked")).toBe("false");
    expect(screen.getByRole("menu")).toBeTruthy();
  });

  it("não tem violação de acessibilidade quando aberto", async () => {
    render(<Exemplo />);
    await expectNoA11yViolations(await abrir());
  });
});
