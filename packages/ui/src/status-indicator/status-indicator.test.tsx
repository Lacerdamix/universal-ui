import { render, screen } from "@testing-library/react";
import { expectNoA11yViolations } from "../test/a11y";
import { StatusIndicator } from "./status-indicator";

const estados = ["active", "pending", "inactive", "error"] as const;

describe("StatusIndicator", () => {
  it("usa o texto padrão em português de cada estado", () => {
    render(estados.map((status) => <StatusIndicator key={status} status={status} data-testid={status} />));
    expect(estados.map((status) => screen.getByTestId(status).textContent)).toEqual(["Ativo", "Pendente", "Inativo", "Erro"]);
  });

  it("aceita texto próprio e expõe o estado como data attribute", () => {
    render(<StatusIndicator status="pending">Aguardando aprovação</StatusIndicator>);
    expect(screen.getByText("Aguardando aprovação").dataset.status).toBe("pending");
  });

  it("cada estado tem uma forma diferente, escondida do leitor de tela", () => {
    const formas = estados.map((status) => {
      const { container, unmount } = render(<StatusIndicator status={status} />);
      const dot = container.querySelector("svg");
      expect(dot?.getAttribute("aria-hidden")).toBe("true");
      const html = dot?.innerHTML ?? "";
      unmount();
      return html;
    });
    expect(new Set(formas).size).toBe(4);
  });

  it("repassa className e atributos", () => {
    render(<StatusIndicator status="active" className="extra" title="Desde ontem" />);
    expect(screen.getByTitle("Desde ontem").dataset.slot).toBe("status-indicator");
    expect(screen.getByTitle("Desde ontem").classList).toContain("extra");
  });

  it("não tem violação de acessibilidade", async () => {
    const { container } = render(
      <>
        <StatusIndicator status="active" />
        <StatusIndicator status="error">Falha na sincronização</StatusIndicator>
      </>,
    );
    await expectNoA11yViolations(container);
  });
});
