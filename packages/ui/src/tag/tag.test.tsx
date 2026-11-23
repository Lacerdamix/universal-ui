import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expectNoA11yViolations } from "../test/a11y";
import { Chip, Tag } from "./tag";

describe("Tag", () => {
  it("mostra o texto, sem nenhum botão", () => {
    render(<Tag size="sm">Financeiro</Tag>);
    expect(screen.getByText("Financeiro").dataset.size).toBe("sm");
    expect(screen.queryByRole("button")).toBeNull();
  });
});

describe("Chip", () => {
  it("sem onRemove nem seleção é só um rótulo", () => {
    render(<Chip>Design</Chip>);
    expect(screen.getByText("Design")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("o botão de remover tem nome com o texto do chip e chama onRemove", async () => {
    const onRemove = vi.fn();
    render(<Chip onRemove={onRemove}>Design</Chip>);
    await userEvent.click(screen.getByRole("button", { name: "Remover Design" }));
    expect(onRemove).toHaveBeenCalledTimes(1);
  });

  it("aceita removeLabel e remove pelo teclado", async () => {
    const onRemove = vi.fn();
    render(
      <Chip onRemove={onRemove} removeLabel="Tirar filtro">
        Design
      </Chip>,
    );
    await userEvent.tab();
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Tirar filtro" }));
    await userEvent.keyboard("{Enter}");
    expect(onRemove).toHaveBeenCalledTimes(1);
  });

  it("selecionável alterna aria-pressed sozinho e avisa a aplicação", async () => {
    const onSelectedChange = vi.fn();
    render(<Chip onSelectedChange={onSelectedChange}>Abertos</Chip>);
    const chip = screen.getByRole("button", { name: "Abertos" });
    expect(chip.getAttribute("aria-pressed")).toBe("false");
    await userEvent.click(chip);
    expect(chip.getAttribute("aria-pressed")).toBe("true");
    await userEvent.click(chip);
    expect(chip.getAttribute("aria-pressed")).toBe("false");
    expect(onSelectedChange.mock.calls.map((c) => c[0])).toEqual([true, false]);
  });

  it("controlado só muda quando a aplicação muda selected", async () => {
    const onSelectedChange = vi.fn();
    const { rerender } = render(
      <Chip selected={false} onSelectedChange={onSelectedChange}>
        Abertos
      </Chip>,
    );
    const chip = screen.getByRole("button", { name: "Abertos" });
    await userEvent.click(chip);
    expect(onSelectedChange).toHaveBeenCalledWith(true);
    expect(chip.getAttribute("aria-pressed")).toBe("false");
    rerender(
      <Chip selected onSelectedChange={onSelectedChange}>
        Abertos
      </Chip>,
    );
    expect(chip.getAttribute("aria-pressed")).toBe("true");
  });

  it("desabilitado não seleciona nem remove", async () => {
    const onRemove = vi.fn();
    const onSelectedChange = vi.fn();
    render(
      <Chip disabled onRemove={onRemove} onSelectedChange={onSelectedChange}>
        Abertos
      </Chip>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Abertos" }));
    await userEvent.click(screen.getByRole("button", { name: "Remover Abertos" }));
    expect(onRemove).not.toHaveBeenCalled();
    expect(onSelectedChange).not.toHaveBeenCalled();
  });

  it("não tem violação de acessibilidade", async () => {
    const { container } = render(
      <>
        <Tag>Financeiro</Tag>
        <Chip onRemove={() => {}}>Design</Chip>
        <Chip defaultSelected onRemove={() => {}}>
          Abertos
        </Chip>
      </>,
    );
    await expectNoA11yViolations(container);
  });
});
