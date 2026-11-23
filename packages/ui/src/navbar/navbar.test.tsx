import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expectNoA11yViolations } from "../test/a11y";
import { Navbar, NavbarLink } from "./navbar";

function Exemplo({ onSobre }: { onSobre?: () => void }) {
  return (
    <Navbar logo={<a href="#inicio">Boas Novas</a>} action={<a href="#contato">Fale conosco</a>}>
      <NavbarLink href="#inicio" current>
        Início
      </NavbarLink>
      <NavbarLink href="#sobre" onClick={onSobre}>
        Sobre
      </NavbarLink>
      <NavbarLink render={<a href="#agenda" data-router="" />}>Agenda</NavbarLink>
    </Navbar>
  );
}

describe("Navbar", () => {
  it("é um cabeçalho com logo, navegação nomeada, links e ação", () => {
    render(<Exemplo />);
    const header = screen.getByRole("banner");
    expect(within(header).getByRole("link", { name: "Boas Novas" })).toBeTruthy();
    const nav = within(header).getByRole("navigation", { name: "Navegação principal" });
    expect(
      within(nav)
        .getAllByRole("link")
        .map((a) => a.textContent),
    ).toEqual(["Início", "Sobre", "Agenda"]);
    expect(within(header).getByRole("link", { name: "Fale conosco" })).toBeTruthy();
  });

  it("marca a página atual e aceita o link do roteador por render", () => {
    render(<Exemplo />);
    expect(screen.getByRole("link", { name: "Início" }).getAttribute("aria-current")).toBe("page");
    expect(screen.getByRole("link", { name: "Sobre" }).hasAttribute("aria-current")).toBe(false);
    expect(screen.getByRole("link", { name: "Agenda" }).hasAttribute("data-router")).toBe(true);
  });

  it("o botão de menu abre e fecha, ligado ao menu por aria-expanded e aria-controls", async () => {
    render(<Exemplo />);
    const toggle = screen.getByRole("button", { name: "Menu" });
    const header = screen.getByRole("banner");
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
    const menu = document.getElementById(toggle.getAttribute("aria-controls") ?? "");
    expect(menu?.contains(screen.getByRole("link", { name: "Sobre" }))).toBe(true);
    expect(menu?.contains(screen.getByRole("link", { name: "Fale conosco" }))).toBe(true);
    await userEvent.click(toggle);
    expect(toggle.getAttribute("aria-expanded")).toBe("true");
    expect(header.hasAttribute("data-open")).toBe(true);
    await userEvent.click(toggle);
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
    expect(header.hasAttribute("data-open")).toBe(false);
  });

  it("Esc fecha o menu e devolve o foco ao botão; depois do botão, Tab entra nos links", async () => {
    render(<Exemplo />);
    const toggle = screen.getByRole("button", { name: "Menu" });
    await userEvent.click(toggle);
    await userEvent.tab();
    expect(document.activeElement).toBe(screen.getByRole("link", { name: "Início" }));
    await userEvent.keyboard("{Escape}");
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
    expect(document.activeElement).toBe(toggle);
  });

  it("escolher um link fecha o menu e mantém o onClick do link", async () => {
    const onSobre = vi.fn();
    render(<Exemplo onSobre={onSobre} />);
    const toggle = screen.getByRole("button", { name: "Menu" });
    await userEvent.click(toggle);
    await userEvent.click(screen.getByRole("link", { name: "Sobre" }));
    expect(onSobre).toHaveBeenCalledTimes(1);
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
  });

  it("não tem violação de acessibilidade, fechado e aberto", async () => {
    const { container } = render(<Exemplo />);
    await expectNoA11yViolations(container);
    await userEvent.click(screen.getByRole("button", { name: "Menu" }));
    await expectNoA11yViolations(container);
  });
});
