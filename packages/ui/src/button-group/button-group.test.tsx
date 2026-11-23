import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef, useState } from "react";
import { Button } from "../button/button";
import { expectNoA11yViolations } from "../test/a11y";
import { ButtonGroup, ToggleButton } from "./button-group";

function Visualizacao() {
  const [modo, setModo] = useState("lista");
  return (
    <ButtonGroup aria-label="Visualização">
      <ToggleButton pressed={modo === "lista"} onPressedChange={() => setModo("lista")}>
        Lista
      </ToggleButton>
      <ToggleButton pressed={modo === "grade"} onPressedChange={() => setModo("grade")}>
        Grade
      </ToggleButton>
    </ButtonGroup>
  );
}

describe("ButtonGroup", () => {
  it("é um grupo nomeado que contém os botões", async () => {
    const onClick = vi.fn();
    render(
      <ButtonGroup aria-label="Ações do pedido">
        <Button onClick={onClick}>Editar</Button>
        <Button>Duplicar</Button>
      </ButtonGroup>,
    );
    const group = screen.getByRole("group", { name: "Ações do pedido" });
    expect(group.dataset.orientation).toBe("horizontal");
    expect(within(group).getAllByRole("button")).toHaveLength(2);
    await userEvent.click(within(group).getByRole("button", { name: "Editar" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("aceita orientação vertical e className", () => {
    render(
      <ButtonGroup aria-label="Ações" orientation="vertical" className="extra">
        <Button>Editar</Button>
      </ButtonGroup>,
    );
    const group = screen.getByRole("group", { name: "Ações" });
    expect(group.dataset.orientation).toBe("vertical");
    expect(group.dataset.slot).toBe("button-group");
    expect(group.classList).toContain("extra");
  });

  it("o Tab passa por cada botão do grupo", async () => {
    render(
      <ButtonGroup aria-label="Ações">
        <Button>Editar</Button>
        <Button>Duplicar</Button>
      </ButtonGroup>,
    );
    await userEvent.tab();
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Editar" }));
    await userEvent.tab();
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Duplicar" }));
  });
});

describe("ToggleButton", () => {
  it("alterna aria-pressed com clique e com teclado, avisando a aplicação", async () => {
    const onPressedChange = vi.fn();
    render(<ToggleButton onPressedChange={onPressedChange}>Negrito</ToggleButton>);
    const toggle = screen.getByRole("button", { name: "Negrito" });
    expect(toggle.getAttribute("aria-pressed")).toBe("false");
    await userEvent.click(toggle);
    expect(toggle.getAttribute("aria-pressed")).toBe("true");
    await userEvent.keyboard(" ");
    expect(toggle.getAttribute("aria-pressed")).toBe("false");
    expect(onPressedChange.mock.calls.map((c) => c[0])).toEqual([true, false]);
  });

  it("começa ligado com defaultPressed", () => {
    render(<ToggleButton defaultPressed>Negrito</ToggleButton>);
    expect(screen.getByRole("button", { name: "Negrito" }).getAttribute("aria-pressed")).toBe("true");
  });

  it("controlado só muda quando a aplicação muda pressed", async () => {
    const onPressedChange = vi.fn();
    const { rerender } = render(
      <ToggleButton pressed={false} onPressedChange={onPressedChange}>
        Negrito
      </ToggleButton>,
    );
    const toggle = screen.getByRole("button", { name: "Negrito" });
    await userEvent.click(toggle);
    expect(onPressedChange).toHaveBeenCalledWith(true);
    expect(toggle.getAttribute("aria-pressed")).toBe("false");
    rerender(
      <ToggleButton pressed onPressedChange={onPressedChange}>
        Negrito
      </ToggleButton>,
    );
    expect(toggle.getAttribute("aria-pressed")).toBe("true");
  });

  it("desabilitado ou em loading não alterna", async () => {
    const onPressedChange = vi.fn();
    render(
      <>
        <ToggleButton disabled onPressedChange={onPressedChange}>
          Itálico
        </ToggleButton>
        <ToggleButton loading onPressedChange={onPressedChange}>
          Sublinhado
        </ToggleButton>
      </>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Itálico" }));
    await userEvent.click(screen.getByRole("button", { name: "Sublinhado" }));
    expect(onPressedChange).not.toHaveBeenCalled();
  });

  it("chama o onClick da aplicação, que pode cancelar a troca", async () => {
    const onPressedChange = vi.fn();
    render(
      <ToggleButton onClick={(event) => event.preventDefault()} onPressedChange={onPressedChange}>
        Negrito
      </ToggleButton>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Negrito" }));
    expect(onPressedChange).not.toHaveBeenCalled();
  });

  it("repassa ref, variante e tamanho do Button", () => {
    const ref = createRef<HTMLButtonElement>();
    render(
      <ToggleButton ref={ref} size="sm" variant="ghost">
        Negrito
      </ToggleButton>,
    );
    const toggle = screen.getByRole("button", { name: "Negrito" });
    expect(ref.current).toBe(toggle);
    expect(toggle.dataset.size).toBe("sm");
    expect(toggle.dataset.variant).toBe("ghost");
    expect(toggle.dataset.slot).toBe("button");
    expect(toggle.classList).toContain("aria-pressed:bg-uui-primary");
  });

  it("escolha única controlada pela aplicação dentro de um grupo", async () => {
    render(<Visualizacao />);
    await userEvent.click(screen.getByRole("button", { name: "Grade" }));
    expect(screen.getByRole("button", { name: "Grade" }).getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByRole("button", { name: "Lista" }).getAttribute("aria-pressed")).toBe("false");
  });
});

describe("acessibilidade", () => {
  it("não tem violação", async () => {
    const { container } = render(
      <ButtonGroup aria-label="Formatação">
        <ToggleButton defaultPressed>Negrito</ToggleButton>
        <ToggleButton>Itálico</ToggleButton>
        <Button>Limpar</Button>
      </ButtonGroup>,
    );
    await expectNoA11yViolations(container);
  });
});
