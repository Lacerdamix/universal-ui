import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef, useState } from "react";
import { expectNoA11yViolations } from "../test/a11y";
import { SelectCard } from "./select-card";

// Nomes inventados, só para o teste.
function Irmaos() {
  const [marcados, setMarcados] = useState<string[]>(["ana"]);
  const alternar = (id: string) => setMarcados((m) => (m.includes(id) ? m.filter((x) => x !== id) : [...m, id]));
  return (
    <fieldset>
      <legend>Quem vai entrar</legend>
      <SelectCard title="Ana Exemplo" description="4 anos · Sala 2" checked={marcados.includes("ana")} onChange={() => alternar("ana")} />
      <SelectCard title="Beto Exemplo" description="7 anos · Sala 4" checked={marcados.includes("beto")} onChange={() => alternar("beto")} />
    </fieldset>
  );
}

describe("SelectCard", () => {
  it("é um checkbox com o título como nome e a descrição como ajuda", () => {
    render(<SelectCard title="Ana Exemplo" description="4 anos · Sala 2" />);
    const caixa = screen.getByRole("checkbox", { name: "Ana Exemplo" });
    expect(caixa).toHaveProperty("checked", false);
    const ajuda = document.getElementById(caixa.getAttribute("aria-describedby") ?? "");
    expect(ajuda?.textContent).toBe("4 anos · Sala 2");
  });

  it("marca e desmarca tocando em qualquer parte do cartão", async () => {
    render(<Irmaos />);
    const beto = screen.getByRole("checkbox", { name: "Beto Exemplo" });
    await userEvent.click(screen.getByText("7 anos · Sala 4"));
    expect(beto).toHaveProperty("checked", true);
    await userEvent.click(screen.getByText("Beto Exemplo"));
    expect(beto).toHaveProperty("checked", false);
    expect(screen.getByRole("checkbox", { name: "Ana Exemplo" })).toHaveProperty("checked", true);
  });

  it("marca pelo teclado com espaço", async () => {
    render(<Irmaos />);
    await userEvent.tab();
    await userEvent.tab();
    expect(document.activeElement).toBe(screen.getByRole("checkbox", { name: "Beto Exemplo" }));
    await userEvent.keyboard(" ");
    expect(screen.getByRole("checkbox", { name: "Beto Exemplo" })).toHaveProperty("checked", true);
  });

  it("como radio, escolhe um só no grupo", async () => {
    render(
      <fieldset>
        <legend>Quem está buscando</legend>
        <SelectCard type="radio" name="quem" value="mae" title="Responsável 1" />
        <SelectCard type="radio" name="quem" value="avo" title="Responsável 2" />
      </fieldset>,
    );
    await userEvent.click(screen.getByText("Responsável 1"));
    await userEvent.click(screen.getByText("Responsável 2"));
    expect(screen.getByRole("radio", { name: "Responsável 1" })).toHaveProperty("checked", false);
    expect(screen.getByRole("radio", { name: "Responsável 2" })).toHaveProperty("checked", true);
    expect(screen.getByText("Responsável 2").closest("[data-slot=select-card]")?.getAttribute("data-type")).toBe("radio");
  });

  it("desabilitado não muda", async () => {
    const onChange = vi.fn();
    render(<SelectCard title="Já entrou" disabled onChange={onChange} />);
    await userEvent.click(screen.getByText("Já entrou"));
    expect(onChange).not.toHaveBeenCalled();
    expect(screen.getByRole("checkbox", { name: "Já entrou" })).toHaveProperty("disabled", true);
  });

  it("mostra mídia e conteúdo à direita, e a ref vai para o input", () => {
    const ref = createRef<HTMLInputElement>();
    render(<SelectCard ref={ref} title="Ana Exemplo" media={<span>AE</span>} trailing={<span>Alergia</span>} className="extra" />);
    expect(ref.current).toBe(screen.getByRole("checkbox", { name: /Ana Exemplo/ }));
    const cartao = ref.current?.closest("[data-slot=select-card]");
    expect(cartao?.classList).toContain("extra");
    expect(cartao?.querySelector("[data-slot=select-card-media]")?.textContent).toBe("AE");
    expect(cartao?.querySelector("[data-slot=select-card-trailing]")?.textContent).toBe("Alergia");
  });

  it("não tem violações de acessibilidade", async () => {
    const { container } = render(<Irmaos />);
    await expectNoA11yViolations(container);
  });
});
