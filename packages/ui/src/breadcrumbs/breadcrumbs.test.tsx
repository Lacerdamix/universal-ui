import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expectNoA11yViolations } from "../test/a11y";
import { BreadcrumbItem, Breadcrumbs } from "./breadcrumbs";

function Trilha() {
  return (
    <Breadcrumbs>
      <BreadcrumbItem href="/">Início</BreadcrumbItem>
      <BreadcrumbItem href="/cadastros">Cadastros</BreadcrumbItem>
      <BreadcrumbItem href="/cadastros/pessoas">Pessoas</BreadcrumbItem>
      <BreadcrumbItem href="/cadastros/pessoas/voluntarios">Voluntários</BreadcrumbItem>
      <BreadcrumbItem current>Maria</BreadcrumbItem>
    </Breadcrumbs>
  );
}

describe("Breadcrumbs", () => {
  it("é uma navegação nomeada com lista ordenada e a página atual sem link", () => {
    render(<Trilha />);
    const nav = screen.getByRole("navigation", { name: "Trilha de navegação" });
    expect(nav.querySelectorAll("ol > li")).toHaveLength(5);
    expect(screen.getAllByRole("link")).toHaveLength(4);
    const atual = screen.getByText("Maria");
    expect(atual.tagName).toBe("SPAN");
    expect(atual.getAttribute("aria-current")).toBe("page");
  });

  it("marca só os itens do meio como recolhíveis, mantendo o primeiro e os dois últimos", () => {
    render(<Trilha />);
    const middle = [...document.querySelectorAll("li[data-middle]")].map((li) => li.textContent);
    expect(middle).toEqual(["Cadastros", "Pessoas"]);
  });

  it("o botão … revela o caminho, some e leva o foco ao primeiro item revelado", async () => {
    render(<Trilha />);
    await userEvent.click(screen.getByRole("button", { name: "Mostrar caminho completo" }));
    expect(screen.queryByRole("button", { name: "Mostrar caminho completo" })).toBeNull();
    expect(screen.getByRole("navigation").hasAttribute("data-expanded")).toBe(true);
    expect(document.activeElement).toBe(screen.getByRole("link", { name: "Cadastros" }));
  });

  it("não oferece o … quando há menos de quatro itens", () => {
    render(
      <Breadcrumbs>
        <BreadcrumbItem href="/">Início</BreadcrumbItem>
        <BreadcrumbItem href="/a">Pessoas</BreadcrumbItem>
        <BreadcrumbItem current>Maria</BreadcrumbItem>
      </Breadcrumbs>,
    );
    expect(screen.queryByRole("button")).toBeNull();
    expect(document.querySelector("[data-middle]")).toBeNull();
  });

  it("aceita o link do roteador por render e mantém aria-current", () => {
    render(
      <Breadcrumbs label="Caminho">
        <BreadcrumbItem render={<a href="/x" data-router="" />}>Início</BreadcrumbItem>
        <BreadcrumbItem render={<a href="/x/y" />} current>
          Atual
        </BreadcrumbItem>
      </Breadcrumbs>,
    );
    expect(screen.getByRole("navigation", { name: "Caminho" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Início" }).hasAttribute("data-router")).toBe(true);
    expect(screen.getByRole("link", { name: "Atual" }).getAttribute("aria-current")).toBe("page");
  });

  it("não tem violação de acessibilidade", async () => {
    const { container } = render(<Trilha />);
    await expectNoA11yViolations(container);
  });
});
