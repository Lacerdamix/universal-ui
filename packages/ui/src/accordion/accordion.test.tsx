import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ComponentProps } from "react";
import { expectNoA11yViolations } from "../test/a11y";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./accordion";

function Exemplo(props: ComponentProps<typeof Accordion>) {
  return (
    <Accordion {...props}>
      <AccordionItem value="entrega">
        <AccordionTrigger>Prazo de entrega</AccordionTrigger>
        <AccordionContent>De 3 a 7 dias úteis.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="troca">
        <AccordionTrigger level={4}>Trocas</AccordionTrigger>
        <AccordionContent>Em até 30 dias.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="fiscal" disabled>
        <AccordionTrigger>Fiscal</AccordionTrigger>
        <AccordionContent>Indisponível.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

const botao = (name: string) => screen.getByRole("button", { name });

describe("Accordion", () => {
  it("começa fechado, com cada botão dentro de um título no nível pedido", () => {
    render(<Exemplo />);
    expect(botao("Prazo de entrega").getAttribute("aria-expanded")).toBe("false");
    expect(screen.queryByText("De 3 a 7 dias úteis.")).toBeNull();
    expect(screen.getByRole("heading", { level: 3, name: "Prazo de entrega" })).toBeTruthy();
    expect(screen.getByRole("heading", { level: 4, name: "Trocas" })).toBeTruthy();
  });

  it("simples: abre no clique, liga botão e painel, e abrir outro fecha o primeiro", async () => {
    const onValueChange = vi.fn();
    render(<Exemplo onValueChange={onValueChange} />);
    await userEvent.click(botao("Prazo de entrega"));
    expect(botao("Prazo de entrega").getAttribute("aria-expanded")).toBe("true");
    const painel = screen.getByRole("region", { name: "Prazo de entrega" });
    expect(painel.textContent).toBe("De 3 a 7 dias úteis.");
    expect(botao("Prazo de entrega").getAttribute("aria-controls")).toBe(painel.id);
    expect(onValueChange.mock.calls[0]?.[0]).toEqual(["entrega"]);

    await userEvent.click(botao("Trocas"));
    expect(onValueChange.mock.calls[1]?.[0]).toEqual(["troca"]);
    expect(botao("Prazo de entrega").getAttribute("aria-expanded")).toBe("false");
    await waitFor(() => expect(screen.queryByText("De 3 a 7 dias úteis.")).toBeNull());
    expect(screen.getByText("Em até 30 dias.")).toBeTruthy();

    await userEvent.click(botao("Trocas"));
    expect(botao("Trocas").getAttribute("aria-expanded")).toBe("false");
    expect(onValueChange.mock.calls[2]?.[0]).toEqual([]);
  });

  it("múltiplo: mantém várias seções abertas", async () => {
    const onValueChange = vi.fn();
    render(<Exemplo multiple defaultValue={["entrega"]} onValueChange={onValueChange} />);
    expect(screen.getByText("De 3 a 7 dias úteis.")).toBeTruthy();
    await userEvent.click(botao("Trocas"));
    expect(onValueChange.mock.calls[0]?.[0]).toEqual(["entrega", "troca"]);
    expect(screen.getByText("De 3 a 7 dias úteis.")).toBeTruthy();
    expect(screen.getByText("Em até 30 dias.")).toBeTruthy();
  });

  it("pelo teclado: Tab percorre os botões, Enter e Espaço alternam", async () => {
    render(<Exemplo />);
    await userEvent.tab();
    expect(document.activeElement).toBe(botao("Prazo de entrega"));
    await userEvent.keyboard("{Enter}");
    expect(botao("Prazo de entrega").getAttribute("aria-expanded")).toBe("true");
    await userEvent.keyboard(" ");
    expect(botao("Prazo de entrega").getAttribute("aria-expanded")).toBe("false");
    await userEvent.tab();
    expect(document.activeElement).toBe(botao("Trocas"));
  });

  it("item desabilitado não abre", async () => {
    render(<Exemplo />);
    await userEvent.click(botao("Fiscal"));
    expect(botao("Fiscal").getAttribute("aria-expanded")).toBe("false");
    expect(screen.queryByText("Indisponível.")).toBeNull();
  });

  it("não tem violação de acessibilidade com seção aberta", async () => {
    const { container } = render(<Exemplo defaultValue={["entrega"]} />);
    await expectNoA11yViolations(container);
  });
});
