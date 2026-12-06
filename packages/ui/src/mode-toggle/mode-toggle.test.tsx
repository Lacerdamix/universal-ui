import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { expectNoA11yViolations } from "../test/a11y";
import { ModeToggle, type ModeToggleOption } from "./mode-toggle";

type Modo = "familia" | "ministerio";

const icone = <svg viewBox="0 0 16 16" />;
const dois: ModeToggleOption<Modo>[] = [
  { value: "familia", label: "Família", icon: icone },
  { value: "ministerio", label: "Ministério", icon: icone },
];

function Controlado({ variant }: { variant?: "full" | "compact" | "button" }) {
  const [modo, setModo] = useState<Modo>("familia");
  return <ModeToggle options={dois} value={modo} onValueChange={setModo} variant={variant} />;
}

describe("ModeToggle", () => {
  it("não aparece para quem tem um modo só", () => {
    const { container } = render(<ModeToggle options={[dois[0] as ModeToggleOption<Modo>]} value="familia" onValueChange={() => {}} />);
    expect(container.innerHTML).toBe("");
  });

  it("não aparece sem modos", () => {
    const { container } = render(<ModeToggle options={[]} value="familia" onValueChange={() => {}} variant="compact" />);
    expect(container.innerHTML).toBe("");
  });

  it.each(["full", "compact", "button"] as const)("com um modo que não está nas opções (%s), não aparece e avisa no console", (variant) => {
    const erro = vi.spyOn(console, "error").mockImplementation(() => {});
    const { container } = render(<ModeToggle options={dois} value={"gestao" as Modo} onValueChange={() => {}} variant={variant} />);
    expect(container.innerHTML).toBe("");
    expect(erro).toHaveBeenCalledWith(expect.stringContaining('o modo "gestao" não está nas opções'));
    erro.mockRestore();
  });

  it("é um grupo nomeado que marca o modo ativo", () => {
    render(<ModeToggle options={dois} value="familia" onValueChange={() => {}} />);
    const grupo = screen.getByRole("group", { name: "Modo do aplicativo" });
    expect(grupo.dataset.slot).toBe("mode-toggle");
    expect(screen.getByRole("button", { name: "Família" }).getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByRole("button", { name: "Ministério" }).getAttribute("aria-pressed")).toBe("false");
  });

  it("aceita outro nome para o grupo", () => {
    render(<ModeToggle options={dois} value="familia" onValueChange={() => {}} label="Modo do BN Kids" />);
    expect(screen.getByRole("group", { name: "Modo do BN Kids" })).toBeTruthy();
  });

  it("só avisa a troca quando o toque é em outro modo", async () => {
    const onValueChange = vi.fn();
    render(<ModeToggle options={dois} value="familia" onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole("button", { name: "Família" }));
    expect(onValueChange).not.toHaveBeenCalled();
    await userEvent.click(screen.getByRole("button", { name: "Ministério" }));
    expect(onValueChange).toHaveBeenCalledWith("ministerio");
  });

  it("troca pelo teclado: Tab chega ao outro modo e Enter escolhe", async () => {
    render(<Controlado />);
    await userEvent.tab();
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Família" }));
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    expect(screen.getByRole("button", { name: "Ministério" }).getAttribute("aria-pressed")).toBe("true");
  });

  it("no compact, o modo inativo mostra só o ícone e mantém o nome acessível", () => {
    render(<ModeToggle options={dois} value="familia" onValueChange={() => {}} variant="compact" />);
    const inativo = screen.getByRole("button", { name: "Ministério" });
    expect(inativo.textContent).toBe("");
    expect(screen.getByRole("button", { name: "Família" }).textContent).toBe("Família");
  });

  it("no compact, modo sem ícone mostra o nome", () => {
    const semIcone = dois.map(({ value, label }) => ({ value, label }));
    render(<ModeToggle options={semIcone} value="familia" onValueChange={() => {}} variant="compact" />);
    expect(screen.getByRole("button", { name: "Ministério" }).textContent).toBe("Ministério");
  });

  it("aceita mais de dois modos", () => {
    const tres = [...dois, { value: "gestao", label: "Gestão" }] as ModeToggleOption<string>[];
    render(<ModeToggle options={tres} value="gestao" onValueChange={() => {}} />);
    expect(screen.getAllByRole("button")).toHaveLength(3);
    expect(screen.getByRole("button", { name: "Gestão" }).getAttribute("aria-pressed")).toBe("true");
  });

  it("aceita className e repassa atributos", () => {
    render(<ModeToggle options={dois} value="familia" onValueChange={() => {}} className="extra" data-testid="alternador" />);
    const grupo = screen.getByTestId("alternador");
    expect(grupo.classList).toContain("extra");
    expect(grupo.dataset.variant).toBe("full");
  });

  it("no button, é um botão só com o modo atual e o próximo no nome", () => {
    render(<ModeToggle options={dois} value="ministerio" onValueChange={() => {}} variant="button" />);
    const botao = screen.getByRole("button", { name: "Modo do aplicativo: Ministério. Trocar para Família" });
    expect(screen.getAllByRole("button")).toHaveLength(1);
    expect(botao.textContent).toBe("Ministério");
    expect(screen.queryByRole("group")).toBeNull();
  });

  it("no button, cada toque passa ao próximo modo e volta ao primeiro", async () => {
    render(<Controlado variant="button" />);
    await userEvent.click(screen.getByRole("button", { name: /Família\. Trocar para Ministério/ }));
    await userEvent.click(screen.getByRole("button", { name: /Ministério\. Trocar para Família/ }));
    expect(screen.getByRole("button", { name: /Família\. Trocar para Ministério/ })).toBeTruthy();
  });

  it("no button, aceita outro texto de ação e some com um modo só", () => {
    const { container, rerender } = render(
      <ModeToggle options={dois} value="familia" onValueChange={() => {}} variant="button" label="Modo" switchLabel={(n) => `Ir para ${n.label}`} />,
    );
    expect(screen.getByRole("button", { name: "Modo: Família. Ir para Ministério" })).toBeTruthy();
    rerender(<ModeToggle options={[dois[0] as ModeToggleOption<Modo>]} value="familia" onValueChange={() => {}} variant="button" />);
    expect(container.innerHTML).toBe("");
  });

  it("não tem violações de acessibilidade", async () => {
    const { container } = render(
      <>
        <Controlado />
        <Controlado variant="compact" />
        <Controlado variant="button" />
      </>,
    );
    await expectNoA11yViolations(container);
  });
});
