import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expectNoA11yViolations } from "../test/a11y";
import { ActionBar } from "./action-bar";

describe("ActionBar", () => {
  it("é um grupo nomeado com o texto de contexto e as ações, que continuam clicáveis", async () => {
    const onSave = vi.fn();
    render(
      <ActionBar info="3 alterações não salvas">
        <button type="button">Cancelar</button>
        <button type="button" onClick={onSave}>
          Salvar
        </button>
      </ActionBar>,
    );
    const bar = screen.getByRole("group", { name: "Ações" });
    expect(within(bar).getByText("3 alterações não salvas")).toBeTruthy();
    expect(within(bar).getAllByRole("button")).toHaveLength(2);
    await userEvent.click(within(bar).getByRole("button", { name: "Salvar" }));
    expect(onSave).toHaveBeenCalledTimes(1);
  });

  it("fica presa na base por padrão e aceita topo, fluxo normal e outro nome", () => {
    const { rerender } = render(
      <ActionBar>
        <button type="button">Salvar</button>
      </ActionBar>,
    );
    const bar = screen.getByRole("group");
    expect(bar.dataset.position).toBe("bottom");
    expect(bar.hasAttribute("data-sticky")).toBe(true);
    rerender(
      <ActionBar position="top" sticky={false} label="Ações em lote" className="minha">
        <button type="button">Excluir</button>
      </ActionBar>,
    );
    const top = screen.getByRole("group", { name: "Ações em lote" });
    expect(top.dataset.position).toBe("top");
    expect(top.hasAttribute("data-sticky")).toBe(false);
    expect(top.getAttribute("data-slot")).toBe("action-bar");
    expect(top.className).toMatch(/ minha$/);
    expect(top.querySelector('[data-slot="action-bar-info"]')).toBeNull();
  });

  it("não tem violação de acessibilidade", async () => {
    const { container } = render(
      <ActionBar info="2 selecionados">
        <button type="button">Excluir</button>
      </ActionBar>,
    );
    await expectNoA11yViolations(container);
  });
});
