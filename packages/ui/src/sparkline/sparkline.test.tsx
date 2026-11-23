import { render, screen } from "@testing-library/react";
import { expectNoA11yViolations } from "../test/a11y";
import { Sparkline, sparklinePoints } from "./sparkline";

describe("sparklinePoints", () => {
  it("espalha os pontos na largura e inverte o eixo y (maior valor em cima)", () => {
    expect(sparklinePoints([0, 5, 10], 100, 20, 0)).toEqual([
      [0, 20],
      [50, 10],
      [100, 0],
    ]);
  });
  it("respeita a folga vertical", () => {
    expect(sparklinePoints([0, 10], 100, 20, 2)).toEqual([
      [0, 18],
      [100, 2],
    ]);
  });
  it("série constante ou de um ponto vira linha reta no meio", () => {
    expect(sparklinePoints([7, 7, 7], 100, 20, 2)).toEqual([
      [0, 10],
      [50, 10],
      [100, 10],
    ]);
    expect(sparklinePoints([3], 100, 20, 2)).toEqual([
      [0, 10],
      [100, 10],
    ]);
  });
  it("ignora valores não finitos e devolve vazio sem dados", () => {
    expect(sparklinePoints([0, Number.NaN, 10, Number.POSITIVE_INFINITY], 100, 20, 0)).toEqual([
      [0, 20],
      [100, 0],
    ]);
    expect(sparklinePoints([])).toEqual([]);
  });
});

describe("Sparkline", () => {
  it("é uma imagem com a descrição como nome acessível e desenha a linha", () => {
    render(<Sparkline data={[1, 3, 2]} label="Vendas da semana, em alta" />);
    const svg = screen.getByRole("img", { name: "Vendas da semana, em alta" });
    expect(svg.querySelector('[data-slot="sparkline-line"]')?.getAttribute("d")).toBe("M0 30 L50 2 L100 16");
    expect(svg.querySelector('[data-slot="sparkline-area"]')).toBeNull();
  });

  it("preenche a área quando pedido, fechando o caminho na base", () => {
    render(<Sparkline data={[1, 3, 2]} label="Vendas" area />);
    expect(screen.getByRole("img").querySelector('[data-slot="sparkline-area"]')?.getAttribute("d")).toBe("M0 30 L50 2 L100 16 L100 32 L0 32 Z");
  });

  it("sem dados continua sendo uma imagem descrita, sem linha", () => {
    render(<Sparkline data={[]} label="Sem dados no período" className="minha" />);
    const svg = screen.getByRole("img", { name: "Sem dados no período" });
    expect(svg.querySelector("path")).toBeNull();
    expect(svg.getAttribute("data-slot")).toBe("sparkline");
    expect(svg.getAttribute("class")).toMatch(/ minha$/);
  });

  it("não tem violação de acessibilidade", async () => {
    const { container } = render(<Sparkline data={[1, 3, 2]} label="Vendas da semana, em alta" area />);
    await expectNoA11yViolations(container);
  });
});
