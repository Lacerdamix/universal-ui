import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "../button/button";
import { expectNoA11yViolations } from "../test/a11y";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./card";

function Exemplo({ onClick }: { onClick?: () => void }) {
  return (
    <Card data-testid="card" className="extra">
      <CardHeader>
        <CardTitle>Plano Equipe</CardTitle>
        <CardDescription>Até 10 pessoas.</CardDescription>
      </CardHeader>
      <CardContent>Renova em 12 de dezembro.</CardContent>
      <CardFooter>
        <Button onClick={onClick}>Mudar de plano</Button>
      </CardFooter>
    </Card>
  );
}

describe("Card", () => {
  it("monta as partes na ordem, com o título como heading de nível 3", () => {
    render(<Exemplo />);
    const card = screen.getByTestId("card");
    expect(card.dataset.slot).toBe("card");
    expect(card.classList).toContain("extra");
    expect(Array.from(card.children).map((el) => el.getAttribute("data-slot"))).toEqual(["card-header", "card-content", "card-footer"]);
    expect(screen.getByRole("heading", { level: 3, name: "Plano Equipe" })).toBeTruthy();
    expect(screen.getByText("Até 10 pessoas.").tagName).toBe("P");
  });

  it("o título muda de nível com render, mantendo a classe", () => {
    // biome-ignore lint/a11y/useHeadingContent: o conteúdo vem dos filhos de CardTitle
    render(<CardTitle render={<h2 />}>Resumo</CardTitle>);
    const title = screen.getByRole("heading", { level: 2, name: "Resumo" });
    expect(title.dataset.slot).toBe("card-title");
    expect(title.classList).toContain("font-uui-display");
  });

  it("as ações do rodapé funcionam", async () => {
    const onClick = vi.fn();
    render(<Exemplo onClick={onClick} />);
    await userEvent.click(screen.getByRole("button", { name: "Mudar de plano" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("cada parte repassa className e atributos", () => {
    render(
      <>
        <CardHeader data-testid="header" className="a" />
        <CardContent data-testid="content" className="b" />
        <CardFooter data-testid="footer" className="c" />
        <CardDescription data-testid="description" className="d" />
      </>,
    );
    const parts = ["header", "content", "footer", "description"].map((id) => screen.getByTestId(id));
    expect(parts.map((el) => el.dataset.slot)).toEqual(["card-header", "card-content", "card-footer", "card-description"]);
    expect(parts.map((el) => el.className.split(" ").at(-1))).toEqual(["a", "b", "c", "d"]);
  });

  it("não tem violação de acessibilidade", async () => {
    const { container } = render(<Exemplo />);
    await expectNoA11yViolations(container);
  });
});
