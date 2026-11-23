import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "../button/button";
import { expectNoA11yViolations } from "../test/a11y";
import { EmptyState, ErrorState, LoadingState } from "./empty-state";

describe("EmptyState", () => {
  it("mostra título, descrição e ação que funciona", async () => {
    const onClick = vi.fn();
    render(<EmptyState title="Nenhum pedido ainda" description="Os pedidos aparecem aqui." action={<Button onClick={onClick}>Criar pedido</Button>} />);
    expect(screen.getByText("Nenhum pedido ainda")).toBeTruthy();
    expect(screen.getByText("Os pedidos aparecem aqui.")).toBeTruthy();
    await userEvent.click(screen.getByRole("button", { name: "Criar pedido" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("só com título não cria ícone, descrição nem ação", () => {
    const { container } = render(<EmptyState title="Nenhum resultado" data-testid="vazio" className="extra" />);
    expect(screen.getByTestId("vazio").dataset.slot).toBe("empty-state");
    expect(screen.getByTestId("vazio").classList).toContain("extra");
    expect(container.querySelector('[data-slot="empty-state-icon"], [data-slot="empty-state-description"], [data-slot="empty-state-action"]')).toBeNull();
  });

  it("o ícone é decorativo", () => {
    const { container } = render(<EmptyState title="Vazio" icon={<svg />} />);
    expect(container.querySelector('[data-slot="empty-state-icon"]')?.getAttribute("aria-hidden")).toBe("true");
  });
});

describe("ErrorState", () => {
  it("é um alerta com título padrão e botão de tentar de novo", async () => {
    const onRetry = vi.fn();
    render(<ErrorState description="Não conseguimos carregar os pedidos." onRetry={onRetry} />);
    const alert = screen.getByRole("alert");
    expect(alert.textContent).toContain("Algo deu errado");
    expect(alert.textContent).toContain("Não conseguimos carregar os pedidos.");
    await userEvent.click(screen.getByRole("button", { name: "Tentar de novo" }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it("sem onRetry não mostra botão; aceita título e retryLabel próprios", () => {
    const { rerender } = render(<ErrorState title="Sem acesso" />);
    expect(screen.getByText("Sem acesso")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
    rerender(<ErrorState onRetry={() => {}} retryLabel="Recarregar" />);
    expect(screen.getByRole("button", { name: "Recarregar" })).toBeTruthy();
  });

  it("mostra a ação extra ao lado do tentar de novo", () => {
    render(<ErrorState onRetry={() => {}} action={<Button variant="ghost">Falar com o suporte</Button>} />);
    expect(screen.getAllByRole("button").map((b) => b.textContent)).toEqual(["Tentar de novo", "Falar com o suporte"]);
  });
});

describe("LoadingState", () => {
  it("é um único status com o texto visível", () => {
    render(<LoadingState />);
    expect(screen.getAllByRole("status")).toHaveLength(1);
    expect(screen.getByRole("status").querySelector('[data-slot="empty-state-description"]')?.textContent).toBe("Carregando…");
  });

  it("aceita outro texto", () => {
    render(<LoadingState label="Buscando pedidos…" />);
    expect(screen.getByText("Buscando pedidos…")).toBeTruthy();
  });
});

describe("acessibilidade", () => {
  it("não tem violação", async () => {
    const { container } = render(
      <>
        <EmptyState
          icon={<svg aria-hidden="true" />}
          title="Nenhum pedido ainda"
          description="Os pedidos aparecem aqui."
          action={<Button>Criar pedido</Button>}
        />
        <ErrorState description="Não conseguimos carregar." onRetry={() => {}} />
        <LoadingState />
      </>,
    );
    await expectNoA11yViolations(container);
  });
});
