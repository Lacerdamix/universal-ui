import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ComponentProps } from "react";
import { expectNoA11yViolations } from "../test/a11y";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./tabs";

function Exemplo({ activateOnFocus, ...props }: ComponentProps<typeof Tabs> & { activateOnFocus?: boolean }) {
  return (
    <Tabs defaultValue="geral" {...props}>
      <TabsList aria-label="Conta" activateOnFocus={activateOnFocus}>
        <TabsTrigger value="geral">Geral</TabsTrigger>
        <TabsTrigger value="seguranca">Segurança</TabsTrigger>
        <TabsTrigger value="api" disabled>
          API
        </TabsTrigger>
        <TabsTrigger value="cobranca">Cobrança</TabsTrigger>
      </TabsList>
      <TabsContent value="geral">Dados gerais</TabsContent>
      <TabsContent value="seguranca">Senha e acesso</TabsContent>
      <TabsContent value="api">Chaves</TabsContent>
      <TabsContent value="cobranca">Faturas</TabsContent>
    </Tabs>
  );
}

const aba = (name: string) => screen.getByRole("tab", { name });

describe("Tabs", () => {
  it("mostra só o painel da aba ativa, ligado à aba por aria", () => {
    render(<Exemplo />);
    expect(screen.getByRole("tablist", { name: "Conta" })).toBeTruthy();
    expect(aba("Geral").getAttribute("aria-selected")).toBe("true");
    const painel = screen.getByRole("tabpanel", { name: "Geral" });
    expect(painel.textContent).toBe("Dados gerais");
    expect(aba("Geral").getAttribute("aria-controls")).toBe(painel.id);
    expect(screen.queryByText("Senha e acesso")).toBeNull();
  });

  it("troca de painel no clique e avisa onValueChange", async () => {
    const onValueChange = vi.fn();
    render(<Exemplo onValueChange={onValueChange} />);
    await userEvent.click(aba("Segurança"));
    expect(onValueChange.mock.calls[0]?.[0]).toBe("seguranca");
    expect(aba("Segurança").getAttribute("aria-selected")).toBe("true");
    expect(aba("Geral").getAttribute("aria-selected")).toBe("false");
    expect(screen.getByRole("tabpanel").textContent).toBe("Senha e acesso");
    expect(screen.queryByText("Dados gerais")).toBeNull();
  });

  it("aba desabilitada não ativa no clique", async () => {
    const onValueChange = vi.fn();
    render(<Exemplo onValueChange={onValueChange} />);
    await userEvent.click(aba("API"));
    expect(onValueChange).not.toHaveBeenCalled();
    expect(screen.getByRole("tabpanel").textContent).toBe("Dados gerais");
  });

  it("pelo teclado: setas movem o foco e dão a volta, Enter ativa, Tab vai ao painel", async () => {
    render(<Exemplo />);
    await userEvent.tab();
    expect(document.activeElement).toBe(aba("Geral"));
    await userEvent.keyboard("{ArrowRight}");
    await waitFor(() => expect(document.activeElement).toBe(aba("Segurança")));
    expect(aba("Geral").getAttribute("aria-selected")).toBe("true");
    await userEvent.keyboard("{Enter}");
    expect(aba("Segurança").getAttribute("aria-selected")).toBe("true");
    await userEvent.keyboard("{ArrowLeft}");
    await waitFor(() => expect(document.activeElement).toBe(aba("Geral")));
    await userEvent.keyboard("{ArrowLeft}");
    await waitFor(() => expect(document.activeElement).toBe(aba("Cobrança")));
    await userEvent.keyboard(" ");
    expect(screen.getByRole("tabpanel").textContent).toBe("Faturas");
    await userEvent.tab();
    expect(document.activeElement).toBe(screen.getByRole("tabpanel"));
  });

  it("com activateOnFocus a seta já troca a aba", async () => {
    render(<Exemplo activateOnFocus />);
    await userEvent.tab();
    await userEvent.keyboard("{ArrowRight}");
    await waitFor(() => expect(aba("Segurança").getAttribute("aria-selected")).toBe("true"));
    expect(screen.getByRole("tabpanel").textContent).toBe("Senha e acesso");
  });

  it("na vertical usa seta para baixo e expõe a orientação", async () => {
    const { container } = render(<Exemplo orientation="vertical" />);
    expect(screen.getByRole("tablist").getAttribute("aria-orientation")).toBe("vertical");
    expect((container.firstElementChild as HTMLElement).dataset.orientation).toBe("vertical");
    await userEvent.tab();
    await userEvent.keyboard("{ArrowDown}");
    await waitFor(() => expect(document.activeElement).toBe(aba("Segurança")));
  });

  it("funciona controlado", async () => {
    const { rerender } = render(<Exemplo value="cobranca" />);
    expect(screen.getByRole("tabpanel").textContent).toBe("Faturas");
    await userEvent.click(aba("Geral"));
    expect(screen.getByRole("tabpanel").textContent).toBe("Faturas");
    rerender(<Exemplo value="geral" />);
    expect(screen.getByRole("tabpanel").textContent).toBe("Dados gerais");
  });

  it("não tem violação de acessibilidade", async () => {
    const { container } = render(<Exemplo />);
    await expectNoA11yViolations(container);
  });
});
