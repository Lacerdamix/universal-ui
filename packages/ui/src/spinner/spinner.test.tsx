import { render, screen } from "@testing-library/react";
import { expectNoA11yViolations } from "../test/a11y";
import { Spinner } from "./spinner";

describe("Spinner", () => {
  it("é um status com rótulo padrão em português", () => {
    render(<Spinner />);
    const spinner = screen.getByRole("status");
    expect(spinner.textContent).toBe("Carregando");
    expect(spinner.dataset.size).toBe("md");
  });

  it("aceita rótulo e tamanho", () => {
    render(<Spinner label="Enviando arquivo" size="lg" />);
    const spinner = screen.getByRole("status");
    expect(spinner.textContent).toBe("Enviando arquivo");
    expect(spinner.dataset.size).toBe("lg");
  });

  it("o anel é decorativo e o rótulo fica só para leitor de tela", () => {
    render(<Spinner />);
    const spinner = screen.getByRole("status");
    expect(spinner.querySelector('[data-slot="spinner-ring"]')?.getAttribute("aria-hidden")).toBe("true");
    expect(screen.getByText("Carregando").className).toBe("sr-only");
  });

  it("some da árvore de acessibilidade com aria-hidden", () => {
    render(<Spinner aria-hidden="true" />);
    expect(screen.queryByRole("status")).toBeNull();
  });

  it("não tem violação de acessibilidade", async () => {
    const { container } = render(<Spinner />);
    await expectNoA11yViolations(container);
  });
});
