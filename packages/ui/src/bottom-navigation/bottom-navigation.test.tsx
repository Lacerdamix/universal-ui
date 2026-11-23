import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expectNoA11yViolations } from "../test/a11y";
import { BottomNavigation, BottomNavigationItem } from "./bottom-navigation";

const icone = <svg aria-hidden="true" />;

function Exemplo({ onAgenda }: { onAgenda?: () => void }) {
  return (
    <BottomNavigation>
      <BottomNavigationItem href="#inicio" icon={icone} current>
        Início
      </BottomNavigationItem>
      <BottomNavigationItem href="#agenda" icon={icone} onClick={onAgenda}>
        Agenda
      </BottomNavigationItem>
      <BottomNavigationItem render={<a href="#avisos" data-router="" />} icon={icone} badge={3}>
        Avisos
      </BottomNavigationItem>
    </BottomNavigation>
  );
}

describe("BottomNavigation", () => {
  it("é uma navegação nomeada com uma lista de links e o destino atual marcado", () => {
    render(<Exemplo />);
    const nav = screen.getByRole("navigation", { name: "Navegação principal" });
    expect(within(nav).getAllByRole("listitem")).toHaveLength(3);
    expect(within(nav).getAllByRole("link")).toHaveLength(3);
    expect(screen.getByRole("link", { name: "Início" }).getAttribute("aria-current")).toBe("page");
    expect(screen.getByRole("link", { name: "Agenda" }).hasAttribute("aria-current")).toBe(false);
  });

  it("dispara onClick, aceita o link do roteador por render e lê o selo junto com o nome", async () => {
    const onAgenda = vi.fn();
    render(<Exemplo onAgenda={onAgenda} />);
    await userEvent.click(screen.getByRole("link", { name: "Agenda" }));
    expect(onAgenda).toHaveBeenCalledTimes(1);
    const avisos = screen.getByRole("link", { name: "Avisos 3" });
    expect(avisos.hasAttribute("data-router")).toBe(true);
    expect(avisos.getAttribute("href")).toBe("#avisos");
  });

  it("fica fixa por padrão e aceita ficar no fluxo, com outro nome", () => {
    const { rerender } = render(<Exemplo />);
    expect(screen.getByRole("navigation").dataset.position).toBe("fixed");
    rerender(
      <BottomNavigation position="static" label="Atalhos">
        <BottomNavigationItem href="#a" icon={icone}>
          A
        </BottomNavigationItem>
      </BottomNavigation>,
    );
    expect(screen.getByRole("navigation", { name: "Atalhos" }).dataset.position).toBe("static");
  });

  it("não tem violação de acessibilidade", async () => {
    const { container } = render(<Exemplo />);
    await expectNoA11yViolations(container);
  });
});
