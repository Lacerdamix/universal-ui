import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expectNoA11yViolations } from "../test/a11y";
import { Stepper } from "./stepper";

const steps = [{ label: "Dados" }, { label: "Endereço", description: "Onde mora" }, { label: "Revisão" }];

describe("Stepper", () => {
  it("lista as etapas com o estado de cada uma em atributo, texto e aria-current", () => {
    render(<Stepper steps={steps} current={1} />);
    const items = within(screen.getByRole("list", { name: "Etapas" })).getAllByRole("listitem");
    expect(items.map((li) => li.dataset.status)).toEqual(["complete", "current", "upcoming"]);
    expect(items.map((li) => li.getAttribute("aria-current"))).toEqual([null, "step", null]);
    expect(items[0]?.textContent).toBe("Concluída: Dados");
    expect(items[1]?.textContent).toBe("2Atual: EndereçoOnde mora");
    expect(items[2]?.textContent).toBe("3Pendente: Revisão");
    // Concluída troca o número por um ícone: o estado não depende só de cor.
    expect(items[0]?.querySelector("svg")).toBeTruthy();
    expect(items[1]?.querySelector("svg")).toBeNull();
  });

  it("conclui todas quando current passa da última", () => {
    render(<Stepper steps={steps} current={3} />);
    const items = screen.getAllByRole("listitem");
    expect(items.every((li) => li.dataset.status === "complete")).toBe(true);
    expect(items.some((li) => li.hasAttribute("aria-current"))).toBe(false);
  });

  it("sem onStepClick não há botão; com ele, só as concluídas são clicáveis", async () => {
    const { rerender } = render(<Stepper steps={steps} current={1} />);
    expect(screen.queryByRole("button")).toBeNull();
    const onStepClick = vi.fn();
    rerender(<Stepper steps={steps} current={1} onStepClick={onStepClick} />);
    const buttons = screen.getAllByRole("button");
    expect(buttons).toHaveLength(1);
    await userEvent.click(screen.getByRole("button", { name: "Concluída: Dados" }));
    expect(onStepClick).toHaveBeenCalledWith(0);
  });

  it("aceita orientação vertical e textos traduzidos", () => {
    render(<Stepper steps={steps} current={0} orientation="vertical" labels={{ list: "Steps", current: "Current" }} />);
    const list = screen.getByRole("list", { name: "Steps" });
    expect(list.dataset.orientation).toBe("vertical");
    expect(within(list).getAllByRole("listitem")[0]?.textContent).toBe("1Current: Dados");
  });

  it("não tem violação de acessibilidade", async () => {
    const { container } = render(
      <>
        <Stepper steps={steps} current={1} onStepClick={() => {}} />
        <Stepper steps={steps} current={1} orientation="vertical" labels={{ list: "Etapas na vertical" }} />
      </>,
    );
    await expectNoA11yViolations(container);
  });
});
