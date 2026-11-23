import { render, screen } from "@testing-library/react";
import { expectNoA11yViolations } from "../test/a11y";
import { CircularProgress, Progress } from "./progress";

describe("Progress", () => {
  it("liga o rótulo à barra nativa e informa valor e máximo", () => {
    render(<Progress label="Enviando arquivo" value={40} />);
    const bar = screen.getByRole("progressbar", { name: "Enviando arquivo" }) as HTMLProgressElement;
    expect(bar.tagName).toBe("PROGRESS");
    expect(bar.value).toBe(40);
    expect(bar.max).toBe(100);
    expect(bar.getAttribute("aria-valuetext")).toBe("40%");
  });

  it("mostra o valor em texto só com showValue, sem repetir para leitor de tela", () => {
    const { rerender } = render(<Progress label="Envio" value={40} />);
    expect(screen.queryByText("40%")).toBeNull();
    rerender(<Progress label="Envio" value={40} showValue />);
    expect(screen.getByText("40%").getAttribute("aria-hidden")).toBe("true");
  });

  it("sem value é indeterminado: sem valor e sem texto de valor", () => {
    render(<Progress label="Processando" showValue />);
    const bar = screen.getByRole("progressbar", { name: "Processando" });
    expect(bar.hasAttribute("value")).toBe(false);
    expect(bar.hasAttribute("aria-valuetext")).toBe(false);
    expect(bar.matches(":indeterminate")).toBe(true);
    expect(screen.queryByText(/%/)).toBeNull();
  });

  it("limita o valor entre 0 e max e aceita formatValue", () => {
    render(<Progress label="Etapas" value={9} max={5} showValue formatValue={(value, max) => `${value} de ${max}`} />);
    const bar = screen.getByRole("progressbar", { name: "Etapas" }) as HTMLProgressElement;
    expect(bar.value).toBe(5);
    expect(bar.getAttribute("aria-valuetext")).toBe("5 de 5");
    expect(screen.getByText("5 de 5")).toBeTruthy();
  });

  it("sem rótulo, aria-label vai para a barra e o resto para a raiz", () => {
    const { container } = render(<Progress value={10} aria-label="Envio" className="extra" data-testid="raiz" />);
    expect(screen.getByRole("progressbar", { name: "Envio" })).toBeTruthy();
    expect(screen.getByTestId("raiz")).toBe(container.firstElementChild);
    expect(screen.getByTestId("raiz").dataset.slot).toBe("progress");
    expect(screen.getByTestId("raiz").classList).toContain("extra");
    expect(container.querySelector('[data-slot="progress-header"]')).toBeNull();
  });
});

describe("CircularProgress", () => {
  it("é um progressbar com valor, limites e texto", () => {
    render(<CircularProgress value={60} showValue aria-label="Uso de memória" />);
    const ring = screen.getByRole("progressbar", { name: "Uso de memória" });
    expect(ring.getAttribute("aria-valuenow")).toBe("60");
    expect(ring.getAttribute("aria-valuemin")).toBe("0");
    expect(ring.getAttribute("aria-valuemax")).toBe("100");
    expect(ring.getAttribute("aria-valuetext")).toBe("60%");
    expect(screen.getByText("60%").getAttribute("aria-hidden")).toBe("true");
  });

  it("desenha o arco proporcional ao valor", () => {
    render(<CircularProgress value={1} max={4} aria-label="Etapas" />);
    const indicator = screen.getByRole("progressbar").querySelector('[data-slot="circular-progress-indicator"]');
    expect(indicator?.getAttribute("stroke-dashoffset")).toBe("75");
  });

  it("sem value é indeterminado e não informa valor", () => {
    render(<CircularProgress size="lg" aria-label="Carregando" />);
    const ring = screen.getByRole("progressbar", { name: "Carregando" });
    expect(ring.hasAttribute("aria-valuenow")).toBe(false);
    expect(ring.hasAttribute("data-indeterminate")).toBe(true);
    expect(ring.dataset.size).toBe("lg");
  });
});

describe("acessibilidade", () => {
  it("não tem violação", async () => {
    const { container } = render(
      <>
        <Progress label="Enviando arquivo" value={40} showValue />
        <Progress label="Processando" />
        <Progress value={10} aria-label="Envio" />
        <CircularProgress value={60} showValue aria-label="Uso de memória" />
        <CircularProgress aria-label="Carregando" />
      </>,
    );
    await expectNoA11yViolations(container);
  });
});
