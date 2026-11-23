import { render, screen } from "@testing-library/react";
import { expectNoA11yViolations } from "../test/a11y";
import { Separator } from "./separator";

describe("Separator", () => {
  it("sem rótulo é um <hr> horizontal", () => {
    render(<Separator />);
    const separator = screen.getByRole("separator");
    expect(separator.tagName).toBe("HR");
    expect(separator.dataset.orientation).toBe("horizontal");
    expect(separator.hasAttribute("aria-orientation")).toBe(false);
  });

  it("vertical anuncia a orientação", () => {
    render(<Separator orientation="vertical" />);
    expect(screen.getByRole("separator").getAttribute("aria-orientation")).toBe("vertical");
  });

  it("com rótulo mostra o texto dentro do separador", () => {
    render(<Separator label="ou" />);
    const separator = screen.getByRole("separator");
    expect(separator.tagName).toBe("DIV");
    expect(separator.textContent).toBe("ou");
    expect(separator.hasAttribute("data-labeled")).toBe(true);
  });

  it("repassa className e atributos", () => {
    render(<Separator className="extra" data-testid="linha" />);
    const linha = screen.getByTestId("linha");
    expect(linha.dataset.slot).toBe("separator");
    expect(linha.classList).toContain("extra");
  });

  it("não tem violação de acessibilidade", async () => {
    const { container } = render(
      <div>
        <Separator />
        <Separator label="ou" />
        <Separator orientation="vertical" />
        <Separator orientation="vertical" label="ou" />
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
