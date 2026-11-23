import { render, screen } from "@testing-library/react";
import { expectNoA11yViolations } from "../test/a11y";
import { Badge } from "./badge";

describe("Badge", () => {
  it("mostra o texto e expõe a variante como data attribute", () => {
    render(<Badge variant="success">Pago</Badge>);
    expect(screen.getByText("Pago").dataset.variant).toBe("success");
  });

  it("usa neutral por padrão e repassa className e atributos", () => {
    render(
      <Badge className="extra" title="3 itens">
        3
      </Badge>,
    );
    const badge = screen.getByTitle("3 itens");
    expect(badge.dataset.variant).toBe("neutral");
    expect(badge.dataset.slot).toBe("badge");
    expect(badge.classList).toContain("extra");
  });

  it("o ponto é decorativo e só aparece com dot", () => {
    const { container, rerender } = render(<Badge>Offline</Badge>);
    expect(container.querySelector('[data-slot="badge-dot"]')).toBeNull();
    rerender(<Badge dot>Offline</Badge>);
    expect(container.querySelector('[data-slot="badge-dot"]')?.getAttribute("aria-hidden")).toBe("true");
    expect(screen.getByText("Offline").textContent).toBe("Offline");
  });

  it("não tem violação de acessibilidade", async () => {
    const { container } = render(
      <Badge dot variant="error">
        Vencido
      </Badge>,
    );
    await expectNoA11yViolations(container);
  });
});
