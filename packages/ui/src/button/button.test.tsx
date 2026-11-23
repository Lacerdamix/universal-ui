import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expectNoA11yViolations } from "../test/a11y";
import { Button, IconButton } from "./button";

describe("Button", () => {
  it("dispara onClick e expõe variante e tamanho como data attributes", async () => {
    const onClick = vi.fn();
    render(
      <Button variant="danger" size="sm" onClick={onClick}>
        Excluir
      </Button>,
    );
    const button = screen.getByRole("button", { name: "Excluir" });
    await userEvent.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(button.dataset.variant).toBe("danger");
    expect(button.dataset.size).toBe("sm");
  });

  it("não dispara quando desabilitado", async () => {
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Salvar
      </Button>,
    );
    await userEvent.click(screen.getByRole("button"));
    expect(onClick).not.toHaveBeenCalled();
  });

  it("em loading bloqueia o clique, mas continua focável e anuncia aria-busy", async () => {
    const onClick = vi.fn();
    render(
      <Button loading onClick={onClick}>
        Salvando
      </Button>,
    );
    const button = screen.getByRole("button");
    await userEvent.tab();
    expect(document.activeElement).toBe(button);
    await userEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
    expect(button.getAttribute("aria-busy")).toBe("true");
  });

  it("vira link com render", () => {
    render(<Button render={<a href="/pedidos" />}>Pedidos</Button>);
    expect(screen.getByRole("link", { name: "Pedidos" }).getAttribute("href")).toBe("/pedidos");
  });

  it("não tem violação de acessibilidade", async () => {
    const { container } = render(
      <>
        <Button>Salvar</Button>
        <IconButton aria-label="Fechar">×</IconButton>
      </>,
    );
    await expectNoA11yViolations(container);
  });
});
