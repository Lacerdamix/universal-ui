import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "../button/button";
import { expectNoA11yViolations } from "../test/a11y";
import { Alert } from "./alert";

describe("Alert", () => {
  it("mostra título e descrição; info é um status", () => {
    render(<Alert title="Fatura disponível">Consulte a fatura de novembro.</Alert>);
    const alert = screen.getByRole("status");
    expect(alert.dataset.variant).toBe("info");
    expect(alert.textContent).toBe("Fatura disponívelConsulte a fatura de novembro.");
  });

  it("error e warning usam role=alert; success usa status", () => {
    const { rerender } = render(<Alert variant="error" title="Falhou" />);
    expect(screen.getByRole("alert").dataset.variant).toBe("error");
    rerender(<Alert variant="warning" title="Atenção" />);
    expect(screen.getByRole("alert").dataset.variant).toBe("warning");
    rerender(<Alert variant="success" title="Pronto" />);
    expect(screen.getByRole("status").dataset.variant).toBe("success");
  });

  it("cada variante tem um ícone diferente, escondido do leitor de tela", () => {
    const desenhos = (["info", "success", "warning", "error"] as const).map((variant) => {
      const { container, unmount } = render(<Alert variant={variant} title="Aviso" />);
      const icon = container.querySelector('[data-slot="alert-icon"]');
      expect(icon?.getAttribute("aria-hidden")).toBe("true");
      const html = icon?.innerHTML ?? "";
      unmount();
      return html;
    });
    expect(new Set(desenhos).size).toBe(4);
  });

  it("aceita ícone próprio e esconde o ícone com null", () => {
    const { container, rerender } = render(<Alert title="Aviso" icon={<span data-testid="meu-icone" />} />);
    expect(screen.getByTestId("meu-icone")).toBeTruthy();
    rerender(<Alert title="Aviso" icon={null} />);
    expect(container.querySelector('[data-slot="alert-icon"]')).toBeNull();
  });

  it("mostra a ação e ela funciona", async () => {
    const onClick = vi.fn();
    render(
      <Alert variant="warning" title="Plano perto do limite" action={<Button onClick={onClick}>Ver planos</Button>}>
        Você usou 90% do armazenamento.
      </Alert>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Ver planos" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("sem dismissible não tem botão de dispensar", () => {
    render(<Alert title="Aviso" />);
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("dispensável some ao clicar e avisa por onDismiss", async () => {
    const onDismiss = vi.fn();
    render(
      <Alert title="Aviso" dismissible onDismiss={onDismiss}>
        Texto
      </Alert>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Dispensar" }));
    expect(onDismiss).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("status")).toBeNull();
  });

  it("dispensa pelo teclado e aceita dismissLabel", async () => {
    render(<Alert title="Aviso" dismissible dismissLabel="Fechar aviso" />);
    await userEvent.tab();
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Fechar aviso" }));
    await userEvent.keyboard("{Enter}");
    expect(screen.queryByText("Aviso")).toBeNull();
  });

  it("não tem violação de acessibilidade", async () => {
    const { container } = render(
      <>
        <Alert variant="error" title="Não foi possível salvar" dismissible action={<Button size="sm">Tentar de novo</Button>}>
          Confira a conexão.
        </Alert>
        <Alert variant="success">Pagamento confirmado.</Alert>
      </>,
    );
    await expectNoA11yViolations(container);
  });
});
