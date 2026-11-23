import { zodResolver } from "@hookform/resolvers/zod";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Field } from "../field/field";
import { expectNoA11yViolations } from "../test/a11y";
import { Checkbox } from "./checkbox";

const box = (name: string | RegExp) => screen.getByRole("checkbox", { name }) as HTMLInputElement;

describe("Checkbox", () => {
  it("marca ao clicar na caixa e no rótulo, e encaminha a ref", async () => {
    const ref = createRef<HTMLInputElement>();
    const onChange = vi.fn();
    render(
      <Checkbox ref={ref} onChange={onChange}>
        Aceito os termos
      </Checkbox>,
    );
    await userEvent.click(box("Aceito os termos"));
    expect(ref.current?.checked).toBe(true);
    await userEvent.click(screen.getByText("Aceito os termos"));
    expect(ref.current?.checked).toBe(false);
    expect(onChange).toHaveBeenCalledTimes(2);
  });

  it("alterna com a barra de espaço", async () => {
    render(<Checkbox>Lembrar de mim</Checkbox>);
    await userEvent.tab();
    expect(document.activeElement).toBe(box("Lembrar de mim"));
    await userEvent.keyboard(" ");
    expect(box("Lembrar de mim").checked).toBe(true);
  });

  it("a descrição vira descrição acessível, fora do nome", () => {
    render(<Checkbox description="Enviamos no máximo um e-mail por semana.">Receber novidades</Checkbox>);
    const input = box("Receber novidades");
    expect(document.getElementById(input.getAttribute("aria-describedby") ?? "")?.textContent).toBe("Enviamos no máximo um e-mail por semana.");
  });

  it("mostra o estado misto e o mantém enquanto a prop valer", async () => {
    function Exemplo() {
      const [misto, setMisto] = useState(true);
      return (
        <Checkbox indeterminate={misto} onChange={() => setMisto(false)}>
          Selecionar todos
        </Checkbox>
      );
    }
    const { rerender } = render(<Checkbox indeterminate>Fixo</Checkbox>);
    expect(box("Fixo").indeterminate).toBe(true);
    expect(box("Fixo").getAttribute("aria-checked")).toBeNull(); // o estado nativo já é anunciado como "misto"
    await userEvent.click(box("Fixo"));
    expect(box("Fixo").indeterminate).toBe(true);
    rerender(<Exemplo />);
    await userEvent.click(box("Selecionar todos"));
    expect(box("Selecionar todos").indeterminate).toBe(false);
  });

  it("desabilitado não muda", async () => {
    const onChange = vi.fn();
    render(
      <Checkbox disabled onChange={onChange}>
        Aceito
      </Checkbox>,
    );
    await userEvent.click(screen.getByText("Aceito"));
    expect(box("Aceito").checked).toBe(false);
    expect(onChange).not.toHaveBeenCalled();
  });

  it("dentro do Field recebe erro, descrição e desabilitado", () => {
    render(
      <Field label="Termos" description="Leia antes." error="Aceite para continuar." disabled>
        <Checkbox description="Versão de março.">Li e aceito</Checkbox>
      </Field>,
    );
    const input = box(/Li e aceito/);
    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(input.disabled).toBe(true);
    const textos = (input.getAttribute("aria-describedby") ?? "").split(" ").map((id) => document.getElementById(id)?.textContent);
    expect(textos).toEqual(["Leia antes.", "Aceite para continuar.", "Versão de março."]);
  });

  it("funciona com register do React Hook Form e erro do Zod", async () => {
    const schema = z.object({ aceite: z.boolean().refine((aceito) => aceito, "Aceite os termos.") });
    const onValid = vi.fn();
    function Form() {
      const { register, handleSubmit, formState } = useForm({ resolver: zodResolver(schema), defaultValues: { aceite: false } });
      return (
        <form onSubmit={handleSubmit(onValid)} noValidate>
          <Field label="Termos de uso" error={formState.errors.aceite?.message}>
            <Checkbox {...register("aceite")}>Li e aceito</Checkbox>
          </Field>
          <button type="submit">Enviar</button>
        </form>
      );
    }
    render(<Form />);
    await userEvent.click(screen.getByRole("button", { name: "Enviar" }));
    expect((await screen.findByRole("alert")).textContent).toBe("Aceite os termos.");
    expect(onValid).not.toHaveBeenCalled();
    await userEvent.click(box(/Li e aceito/));
    await userEvent.click(screen.getByRole("button", { name: "Enviar" }));
    await vi.waitFor(() => expect(onValid).toHaveBeenCalledTimes(1));
    expect(onValid.mock.calls[0]?.[0]).toEqual({ aceite: true });
  });

  it("não tem violação de acessibilidade", async () => {
    const { container } = render(
      <>
        <Checkbox description="Ajuda.">Com rótulo</Checkbox>
        <Checkbox indeterminate defaultChecked>
          Misto
        </Checkbox>
        <Checkbox aria-label="Selecionar linha" />
        <Field label="Termos" error="Obrigatório.">
          <Checkbox>Aceito</Checkbox>
        </Field>
      </>,
    );
    await expectNoA11yViolations(container);
  });
});
