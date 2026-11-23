import { render, screen } from "@testing-library/react";
import { expectNoA11yViolations } from "../test/a11y";
import { PageHeader, SectionHeader } from "./page-header";

describe("PageHeader", () => {
  it("mostra título h1, descrição, trilha e ações", () => {
    render(
      <PageHeader
        title="Voluntários"
        description="Pessoas que servem."
        breadcrumbs={<nav aria-label="Trilha">Início</nav>}
        actions={<button type="button">Novo</button>}
      />,
    );
    expect(screen.getByRole("heading", { level: 1, name: "Voluntários" })).toBeTruthy();
    expect(screen.getByText("Pessoas que servem.")).toBeTruthy();
    expect(screen.getByRole("navigation", { name: "Trilha" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Novo" })).toBeTruthy();
  });

  it("troca o nível do título, repassa props e não cria contêiner vazio de ações", () => {
    const { container } = render(
      <PageHeader title="Relatório" as="h2" data-testid="cabecalho" className="minha">
        <p>Abas</p>
      </PageHeader>,
    );
    expect(screen.getByRole("heading", { level: 2, name: "Relatório" })).toBeTruthy();
    const header = screen.getByTestId("cabecalho");
    expect(header.getAttribute("data-slot")).toBe("page-header");
    expect(header.className).toMatch(/ minha$/);
    expect(container.querySelector('[data-slot="page-header-actions"]')).toBeNull();
    expect(screen.getByText("Abas")).toBeTruthy();
  });

  it("não tem violação de acessibilidade", async () => {
    const { container } = render(<PageHeader title="Voluntários" description="Lista" actions={<button type="button">Novo</button>} />);
    await expectNoA11yViolations(container);
  });
});

describe("SectionHeader", () => {
  it("usa h2 por padrão e aceita outro nível, descrição e ações", () => {
    const { rerender } = render(<SectionHeader title="Escala" description="Do mês" actions={<button type="button">Editar</button>} />);
    expect(screen.getByRole("heading", { level: 2, name: "Escala" })).toBeTruthy();
    expect(screen.getByText("Do mês")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Editar" })).toBeTruthy();
    rerender(<SectionHeader title="Escala" as="h3" />);
    expect(screen.getByRole("heading", { level: 3, name: "Escala" })).toBeTruthy();
  });

  it("não tem violação de acessibilidade", async () => {
    const { container } = render(<SectionHeader title="Escala" description="Do mês" />);
    await expectNoA11yViolations(container);
  });
});
