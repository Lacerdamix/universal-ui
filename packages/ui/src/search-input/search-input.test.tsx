import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef, useState } from "react";
import { useForm } from "react-hook-form";
import { Field } from "../field/field";
import { expectNoA11yViolations } from "../test/a11y";
import { SearchInput } from "./search-input";

const busca = (name: string | RegExp) => screen.getByRole("searchbox", { name }) as HTMLInputElement;
const limpar = (name = "Limpar busca") => screen.getByRole("button", { name }) as HTMLButtonElement;

describe("SearchInput", () => {
  it("é um searchbox que aceita digitação e encaminha a ref", async () => {
    const ref = createRef<HTMLInputElement>();
    const onChange = vi.fn();
    render(<SearchInput ref={ref} aria-label="Buscar clientes" onChange={onChange} />);
    await userEvent.type(busca("Buscar clientes"), "ana");
    expect(ref.current?.value).toBe("ana");
    expect(ref.current?.type).toBe("search");
    expect(onChange).toHaveBeenCalledTimes(3);
  });

  it("o botão de limpar esvazia um campo não controlado, avisa e devolve o foco", async () => {
    const onChange = vi.fn();
    const onClear = vi.fn();
    render(<SearchInput aria-label="Buscar" defaultValue="ana" onChange={onChange} onClear={onClear} />);
    await userEvent.click(limpar());
    expect(busca("Buscar").value).toBe("");
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange.mock.calls[0]?.[0].target.value).toBe("");
    expect(onClear).toHaveBeenCalledTimes(1);
    expect(document.activeElement).toBe(busca("Buscar"));
  });

  it("o botão de limpar esvazia um campo controlado pelo onChange", async () => {
    function Controlado() {
      const [texto, setTexto] = useState("maria");
      return (
        <>
          <SearchInput aria-label="Buscar" value={texto} onChange={(e) => setTexto(e.target.value)} clearLabel="Apagar" />
          <output>{texto}</output>
        </>
      );
    }
    render(<Controlado />);
    await userEvent.click(limpar("Apagar"));
    expect(busca("Buscar").value).toBe("");
    expect(screen.getByRole("status").textContent).toBe("");
  });

  it("o botão de limpar é alcançado e acionado pelo teclado", async () => {
    render(<SearchInput aria-label="Buscar" defaultValue="ana" />);
    await userEvent.tab();
    await userEvent.tab();
    expect(document.activeElement).toBe(limpar());
    await userEvent.keyboard("{Enter}");
    expect(busca("Buscar").value).toBe("");
  });

  it("o campo vazio fica no estado que o CSS usa para esconder o botão", async () => {
    render(<SearchInput aria-label="Buscar" />);
    expect(busca("Buscar").matches(":placeholder-shown")).toBe(true);
    await userEvent.type(busca("Buscar"), "a");
    expect(busca("Buscar").matches(":placeholder-shown")).toBe(false);
  });

  it("desabilitado e somente leitura bloqueiam a digitação e o botão de limpar", async () => {
    render(
      <>
        <SearchInput aria-label="Desabilitado" defaultValue="ana" disabled clearLabel="Limpar A" />
        <SearchInput aria-label="Leitura" defaultValue="bia" readOnly clearLabel="Limpar B" />
      </>,
    );
    await userEvent.type(busca("Desabilitado"), "x");
    await userEvent.click(limpar("Limpar A"));
    await userEvent.click(limpar("Limpar B"));
    expect(limpar("Limpar A").disabled).toBe(true);
    expect(busca("Desabilitado").value).toBe("ana");
    expect(busca("Leitura").value).toBe("bia");
  });

  it("liga-se ao Field (nome, erro, desabilitado)", () => {
    render(
      <Field label="Buscar pedido" error="Digite pelo menos 3 letras." disabled>
        <SearchInput />
      </Field>,
    );
    const input = busca("Buscar pedido");
    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(input.disabled).toBe(true);
    expect(limpar().disabled).toBe(true);
    expect(document.getElementById(input.getAttribute("aria-describedby") ?? "")?.textContent).toBe("Digite pelo menos 3 letras.");
  });

  it("limpar atualiza o valor no React Hook Form", async () => {
    const onValid = vi.fn();
    function Form() {
      const { register, handleSubmit } = useForm({ defaultValues: { q: "ana" } });
      return (
        <form onSubmit={handleSubmit(onValid)}>
          <SearchInput aria-label="Buscar" {...register("q")} />
          <button type="submit">Buscar agora</button>
        </form>
      );
    }
    render(<Form />);
    expect(busca("Buscar").value).toBe("ana");
    await userEvent.click(limpar());
    await userEvent.click(screen.getByRole("button", { name: "Buscar agora" }));
    await vi.waitFor(() => expect(onValid).toHaveBeenCalledTimes(1));
    expect(onValid.mock.calls[0]?.[0]).toEqual({ q: "" });
  });

  it("não tem violação de acessibilidade", async () => {
    const { container } = render(
      <>
        <SearchInput aria-label="Buscar" defaultValue="ana" />
        <Field label="Buscar pedido">
          <SearchInput placeholder="Número ou cliente" />
        </Field>
      </>,
    );
    await expectNoA11yViolations(container);
  });
});
