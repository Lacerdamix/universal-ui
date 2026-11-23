import { zodResolver } from "@hookform/resolvers/zod";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Field } from "../field/field";
import { expectNoA11yViolations } from "../test/a11y";
import { Radio, RadioGroup, type RadioGroupProps } from "./radio-group";

const radio = (name: string) => screen.getByRole("radio", { name }) as HTMLInputElement;

function Planos(props: Partial<RadioGroupProps>) {
  return (
    <RadioGroup legend="Plano" {...props}>
      <Radio value="basico">Básico</Radio>
      <Radio value="pro" description="Inclui relatórios.">
        Pro
      </Radio>
      <Radio value="equipe">Equipe</Radio>
    </RadioGroup>
  );
}

describe("RadioGroup", () => {
  it("é um radiogroup nomeado pelo legend, com as opções no mesmo name", () => {
    render(<Planos />);
    const group = screen.getByRole("radiogroup", { name: "Plano" });
    expect(group.tagName).toBe("FIELDSET");
    const names = screen.getAllByRole("radio").map((r) => (r as HTMLInputElement).name);
    expect(new Set(names).size).toBe(1);
    expect(names[0]).toBeTruthy();
  });

  it("seleciona ao clicar na opção ou no rótulo e avisa o valor", async () => {
    const onValueChange = vi.fn();
    render(<Planos defaultValue="basico" onValueChange={onValueChange} />);
    expect(radio("Básico").checked).toBe(true);
    await userEvent.click(screen.getByText("Pro"));
    expect(radio("Pro").checked).toBe(true);
    expect(radio("Básico").checked).toBe(false);
    expect(onValueChange).toHaveBeenLastCalledWith("pro");
  });

  it("anda entre as opções com as setas", async () => {
    const onValueChange = vi.fn();
    render(<Planos defaultValue="basico" onValueChange={onValueChange} />);
    await userEvent.tab();
    expect(document.activeElement).toBe(radio("Básico"));
    await userEvent.keyboard("{ArrowDown}");
    expect(radio("Pro").checked).toBe(true);
    await userEvent.keyboard("{ArrowDown}{ArrowDown}");
    expect(radio("Básico").checked).toBe(true);
    expect(onValueChange.mock.calls.map((c) => c[0])).toEqual(["pro", "equipe", "basico"]);
  });

  it("no modo controlado só muda quando o value muda", async () => {
    function Controlado() {
      const [value, setValue] = useState("basico");
      return (
        <>
          <Planos value={value} onValueChange={setValue} />
          <output>{value}</output>
        </>
      );
    }
    const onValueChange = vi.fn();
    const { unmount } = render(<Planos value="basico" onValueChange={onValueChange} />);
    await userEvent.click(radio("Equipe"));
    expect(onValueChange).toHaveBeenCalledWith("equipe");
    expect(radio("Básico").checked).toBe(true);
    unmount();

    render(<Controlado />);
    await userEvent.click(radio("Equipe"));
    expect(radio("Equipe").checked).toBe(true);
    expect(screen.getByRole("status").textContent).toBe("equipe");
  });

  it("desabilitado bloqueia todas as opções", async () => {
    const onValueChange = vi.fn();
    render(<Planos disabled onValueChange={onValueChange} />);
    await userEvent.click(screen.getByText("Pro"));
    expect(radio("Pro").checked).toBe(false);
    expect(radio("Pro").matches(":disabled")).toBe(true);
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("mostra ajuda e erro próprios e marca o grupo como inválido e obrigatório", () => {
    render(<Planos description="Pode mudar depois." error="Escolha um plano." required orientation="horizontal" />);
    const group = screen.getByRole("radiogroup", { name: /Plano/ });
    expect(group.getAttribute("aria-invalid")).toBe("true");
    expect(group.getAttribute("aria-required")).toBe("true");
    expect(group.getAttribute("data-orientation")).toBe("horizontal");
    const textos = (group.getAttribute("aria-describedby") ?? "").split(" ").map((id) => document.getElementById(id)?.textContent);
    expect(textos).toEqual(["Pode mudar depois.", "Escolha um plano."]);
    expect(screen.getByRole("alert").textContent).toBe("Escolha um plano.");
    expect(radio("Pro").required).toBe(true);
    expect(document.getElementById(radio("Pro").getAttribute("aria-describedby") ?? "")?.textContent).toBe("Inclui relatórios.");
  });

  it("dentro do Field herda erro, descrição e desabilitado", () => {
    render(
      <Field label="Assinatura" description="Cobrança mensal." error="Escolha um plano." disabled>
        <Planos />
      </Field>,
    );
    const group = screen.getByRole("radiogroup", { name: "Plano" });
    expect(group.getAttribute("aria-invalid")).toBe("true");
    expect((group as HTMLFieldSetElement).disabled).toBe(true);
    const textos = (group.getAttribute("aria-describedby") ?? "").split(" ").map((id) => document.getElementById(id)?.textContent);
    expect(textos).toEqual(["Cobrança mensal.", "Escolha um plano."]);
  });

  it("funciona com register do React Hook Form em cada Radio e erro do Zod", async () => {
    const schema = z.object({ plano: z.enum(["basico", "pro"], "Escolha um plano.") });
    const onValid = vi.fn();
    function Form() {
      const { register, handleSubmit, formState } = useForm({ resolver: zodResolver(schema) });
      return (
        <form onSubmit={handleSubmit(onValid)} noValidate>
          <RadioGroup legend="Plano" error={formState.errors.plano?.message}>
            <Radio {...register("plano")} value="basico">
              Básico
            </Radio>
            <Radio {...register("plano")} value="pro">
              Pro
            </Radio>
          </RadioGroup>
          <button type="submit">Enviar</button>
        </form>
      );
    }
    render(<Form />);
    await userEvent.click(screen.getByRole("button", { name: "Enviar" }));
    expect((await screen.findByRole("alert")).textContent).toBe("Escolha um plano.");
    await userEvent.click(radio("Pro"));
    await userEvent.click(screen.getByRole("button", { name: "Enviar" }));
    await vi.waitFor(() => expect(onValid).toHaveBeenCalledTimes(1));
    expect(onValid.mock.calls[0]?.[0]).toEqual({ plano: "pro" });
  });

  it("não tem violação de acessibilidade", async () => {
    const { container } = render(<Planos description="Pode mudar depois." error="Escolha um plano." required defaultValue="pro" />);
    await expectNoA11yViolations(container);
  });
});
