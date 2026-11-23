import { render, screen } from "@testing-library/react";
import { expectNoA11yViolations } from "../test/a11y";
import { DashboardGrid, DashboardGridItem } from "./dashboard-grid";

describe("DashboardGrid", () => {
  it("passa o número de colunas para o CSS e mantém os filhos na ordem", () => {
    render(
      <DashboardGrid columns={3} data-testid="grade" className="minha" style={{ margin: 4 }}>
        <DashboardGridItem>A</DashboardGridItem>
        <DashboardGridItem>B</DashboardGridItem>
      </DashboardGrid>,
    );
    const grid = screen.getByTestId("grade");
    expect(grid.getAttribute("data-slot")).toBe("dashboard-grid");
    expect(grid.className).toMatch(/ minha$/);
    expect(grid.style.getPropertyValue("--uui-dashboard-grid-columns")).toBe("3");
    expect(grid.style.margin).toBe("4px");
    expect([...grid.querySelectorAll('[data-slot="dashboard-grid-item"]')].map((el) => el.textContent)).toEqual(["A", "B"]);
  });

  it("usa 4 colunas e span 1 por padrão", () => {
    render(
      <DashboardGrid data-testid="grade">
        <DashboardGridItem data-testid="item">A</DashboardGridItem>
      </DashboardGrid>,
    );
    expect(screen.getByTestId("grade").style.getPropertyValue("--uui-dashboard-grid-columns")).toBe("4");
    const item = screen.getByTestId("item");
    expect(item.dataset.colSpan).toBe("1");
    expect(item.style.getPropertyValue("--uui-dashboard-grid-row-span")).toBe("1");
  });

  it("aplica span de coluna e de linha por item", () => {
    render(
      <DashboardGrid>
        <DashboardGridItem colSpan={2} rowSpan={3} data-testid="item">
          A
        </DashboardGridItem>
        <DashboardGridItem colSpan="full" data-testid="cheio">
          B
        </DashboardGridItem>
      </DashboardGrid>,
    );
    const item = screen.getByTestId("item");
    expect(item.dataset.colSpan).toBe("2");
    expect(item.style.getPropertyValue("--uui-dashboard-grid-col-span")).toBe("2");
    expect(item.style.getPropertyValue("--uui-dashboard-grid-row-span")).toBe("3");
    expect(screen.getByTestId("cheio").dataset.colSpan).toBe("full");
  });

  it("um span maior ou igual ao número de colunas vira linha inteira, para não estourar a grade", () => {
    render(
      <DashboardGrid columns={3}>
        <DashboardGridItem colSpan={3} data-testid="tres">
          A
        </DashboardGridItem>
        <DashboardGridItem colSpan={8} data-testid="oito">
          B
        </DashboardGridItem>
        <DashboardGridItem colSpan={0} data-testid="zero">
          C
        </DashboardGridItem>
      </DashboardGrid>,
    );
    expect(screen.getByTestId("tres").dataset.colSpan).toBe("full");
    expect(screen.getByTestId("oito").dataset.colSpan).toBe("full");
    expect(screen.getByTestId("zero").dataset.colSpan).toBe("1");
  });

  it("não tem violação de acessibilidade", async () => {
    const { container } = render(
      <DashboardGrid>
        <DashboardGridItem colSpan={2}>A</DashboardGridItem>
        <DashboardGridItem>B</DashboardGridItem>
      </DashboardGrid>,
    );
    await expectNoA11yViolations(container);
  });
});
