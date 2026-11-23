import { render, screen, within } from "@testing-library/react";
import { expectNoA11yViolations } from "../test/a11y";
import { Timeline, TimelineItem } from "./timeline";

function Exemplo() {
  return (
    <Timeline aria-label="Histórico do pedido">
      <TimelineItem title="Pedido entregue" time="14:05" dateTime="2026-11-20T14:05" tone="success" icon={<svg aria-hidden="true" />}>
        Recebido por Maria.
      </TimelineItem>
      <TimelineItem title="Saiu para entrega" time="há 2 horas" />
      <TimelineItem title="Pedido criado" />
    </Timeline>
  );
}

describe("Timeline", () => {
  it("é uma lista ordenada nomeada, com um item por evento, na ordem dada", () => {
    render(<Exemplo />);
    const list = screen.getByRole("list", { name: "Histórico do pedido" });
    expect(list.tagName).toBe("OL");
    const items = within(list).getAllByRole("listitem");
    expect(items.map((li) => li.querySelector('[data-slot="timeline-title"]')?.textContent)).toEqual(["Pedido entregue", "Saiu para entrega", "Pedido criado"]);
    expect(within(items[0] as HTMLElement).getByText("Recebido por Maria.")).toBeTruthy();
  });

  it("o horário vira <time> só quando há dateTime de máquina", () => {
    render(<Exemplo />);
    const time = screen.getByText("14:05");
    expect(time.tagName).toBe("TIME");
    expect(time.getAttribute("datetime")).toBe("2026-11-20T14:05");
    expect(screen.getByText("há 2 horas").tagName).toBe("SPAN");
    expect(screen.getAllByRole("listitem")[2]?.querySelector('[data-slot="timeline-time"]')).toBeNull();
  });

  it("o marcador é decorativo: com ícone ou ponto, e o tom vai em data-tone", () => {
    render(<Exemplo />);
    const [first, second] = screen.getAllByRole("listitem");
    const marker = first?.querySelector('[data-slot="timeline-marker"]');
    expect(marker?.getAttribute("aria-hidden")).toBe("true");
    expect(marker?.hasAttribute("data-icon")).toBe(true);
    expect(first?.dataset.tone).toBe("success");
    expect(second?.querySelector('[data-slot="timeline-marker"]')?.hasAttribute("data-icon")).toBe(false);
    expect(second?.dataset.tone).toBe("neutral");
    expect(second?.querySelector('[data-slot="timeline-description"]')).toBeNull();
  });

  it("serve de feed de atividades: título com conteúdo rico e links alcançáveis", () => {
    render(
      <Timeline aria-label="Atividade recente">
        <TimelineItem
          icon="MA"
          time="há 5 min"
          title={
            <>
              <strong>Maria</strong> comentou em <a href="#t">Escala</a>
            </>
          }
        />
      </Timeline>,
    );
    const item = screen.getByRole("listitem");
    expect(item.querySelector('[data-slot="timeline-title"]')?.textContent).toBe("Maria comentou em Escala");
    expect(within(item).getByRole("link", { name: "Escala" })).toBeTruthy();
  });

  it("não tem violação de acessibilidade", async () => {
    const { container } = render(<Exemplo />);
    await expectNoA11yViolations(container);
  });
});
