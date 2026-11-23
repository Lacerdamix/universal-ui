import { render, screen, within } from "@testing-library/react";
import { expectNoA11yViolations } from "../test/a11y";
import { StatCard, TrendIndicator } from "./stat-card";

describe("TrendIndicator", () => {
  it("mostra seta, sinal e texto para leitor de tela conforme o sentido", () => {
    const { rerender } = render(<TrendIndicator value={12.5} data-testid="t" />);
    const el = screen.getByTestId("t");
    expect(el.textContent).toBe("Aumento: +12,5%");
    expect(el.dataset.direction).toBe("up");
    expect(el.dataset.sentiment).toBe("positive");
    expect(el.querySelector("svg")?.getAttribute("aria-hidden")).toBe("true");

    rerender(<TrendIndicator value={-3} data-testid="t" />);
    expect(el.textContent).toBe("Queda: -3%");
    expect(el.dataset.direction).toBe("down");
    expect(el.dataset.sentiment).toBe("negative");

    rerender(<TrendIndicator value={0} data-testid="t" />);
    expect(el.textContent).toBe("Sem variação: 0%");
    expect(el.dataset.direction).toBe("flat");
    expect(el.dataset.sentiment).toBe("neutral");
  });

  it("cada sentido tem uma seta diferente", () => {
    const { container } = render(
      <>
        <TrendIndicator value={1} />
        <TrendIndicator value={-1} />
        <TrendIndicator value={0} />
      </>,
    );
    const paths = [...container.querySelectorAll("path")].map((p) => p.getAttribute("d"));
    expect(new Set(paths).size).toBe(3);
  });

  it("invert troca a cor sem trocar a seta, e aceita formato e textos próprios", () => {
    render(<TrendIndicator value={-25} invert format={(v) => `${v} pts`} labels={{ down: "Caiu" }} data-testid="t" />);
    const el = screen.getByTestId("t");
    expect(el.dataset.direction).toBe("down");
    expect(el.dataset.sentiment).toBe("positive");
    expect(el.textContent).toBe("Caiu -25 pts");
  });
});

describe("StatCard", () => {
  it("é um grupo nomeado pelo rótulo, com valor, variação, comparação e gráfico", () => {
    render(
      <StatCard
        label="Receita do mês"
        value="R$ 48.920"
        trend={<TrendIndicator value={12.5} />}
        comparison="em relação a outubro"
        chart={<svg role="img" aria-label="Receita em alta" />}
      />,
    );
    const card = screen.getByRole("group", { name: "Receita do mês" });
    expect(within(card).getByText("R$ 48.920")).toBeTruthy();
    expect(within(card).getByText("em relação a outubro")).toBeTruthy();
    expect(card.querySelector('[data-slot="trend-indicator"]')?.textContent).toBe("Aumento: +12,5%");
    expect(within(card).getByRole("img", { name: "Receita em alta" })).toBeTruthy();
    expect(card.hasAttribute("aria-busy")).toBe(false);
  });

  it("carregando: mantém o rótulo, avisa o leitor de tela e esconde valor e variação", () => {
    render(<StatCard label="Receita do mês" value="R$ 48.920" trend={<TrendIndicator value={1} />} loading />);
    const card = screen.getByRole("group", { name: "Receita do mês" });
    expect(card.getAttribute("aria-busy")).toBe("true");
    expect(within(card).getByRole("status").textContent).toBe("Carregando");
    expect(within(card).queryByText("R$ 48.920")).toBeNull();
    expect(card.querySelector('[data-slot="trend-indicator"]')).toBeNull();
    expect(card.querySelectorAll('[data-slot="stat-card-skeleton"]')).toHaveLength(2);
  });

  it("sem variação nem comparação não cria rodapé vazio", () => {
    const { container } = render(<StatCard label="Voluntários" value="1.284" loadingLabel="Loading" />);
    expect(container.querySelector('[data-slot="stat-card-footer"]')).toBeNull();
    expect(container.querySelector('[data-slot="stat-card-chart"]')).toBeNull();
  });

  it("não tem violação de acessibilidade, com dados e carregando", async () => {
    const { container } = render(
      <>
        <StatCard label="Receita" value="R$ 10" trend={<TrendIndicator value={-2} />} comparison="vs. ontem" />
        <StatCard label="Despesa" value="R$ 5" loading />
      </>,
    );
    await expectNoA11yViolations(container);
  });
});
