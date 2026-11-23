import { zodResolver } from "@hookform/resolvers/zod";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { Field } from "../field/field";
import { expectNoA11yViolations } from "../test/a11y";
import { NumberInput } from "./number-input";

const campo = (name: string | RegExp = "Quantidade") => screen.getByRole("textbox", { name }) as HTMLInputElement;
const mais = () => screen.getByRole("button", { name: "Aumentar" }) as HTMLButtonElement;
const menos = () => screen.getByRole("button", { name: "Diminuir" }) as HTMLButtonElement;

describe("NumberInput", () => {
  it("aceita digitação, devolve número e encaminha a ref ao input visível", async () => {
    const ref = createRef<HTMLInputElement>();
    const onValueChange = vi.fn();
    render(<NumberInput ref={ref} aria-label="Quantidade" onValueChange={onValueChange} />);
    await userEvent.type(campo(), "42");
    expect(ref.current).toBe(campo());
    expect(campo().value).toBe("42");
    expect(onValueChange.mock.lastCall?.[0]).toBe(42);
    await userEvent.clear(campo());
    expect(onValueChange.mock.lastCall?.[0]).toBeNull();
  });

  it("o campo visível usa a aparência do Input, centralizado entre os botões", () => {
    render(<NumberInput aria-label="Quantidade" />);
    expect(campo().dataset.slot).toBe("input");
    expect(campo().classList.contains("text-center")).toBe(true);
    expect(campo().classList.contains("rounded-none")).toBe(true);
    expect(campo().classList.contains("rounded-uui-md")).toBe(false);
  });

  it("os botões somam e subtraem o passo", async () => {
    const onValueChange = vi.fn();
    render(<NumberInput aria-label="Quantidade" defaultValue={10} step={5} onValueChange={onValueChange} />);
    await userEvent.click(mais());
    expect(campo().value).toBe("15");
    await userEvent.click(menos());
    await userEvent.click(menos());
    expect(campo().value).toBe("5");
    expect(onValueChange.mock.calls.map((c) => c[0])).toEqual([15, 10, 5]);
  });

  it("as setas do teclado somam e subtraem, e Home/End vão aos limites", async () => {
    render(<NumberInput aria-label="Quantidade" defaultValue={3} min={0} max={10} />);
    await userEvent.click(campo());
    await userEvent.keyboard("{ArrowUp}{ArrowUp}");
    expect(campo().value).toBe("5");
    await userEvent.keyboard("{ArrowDown}");
    expect(campo().value).toBe("4");
    await userEvent.keyboard("{Home}");
    expect(campo().value).toBe("0");
    await userEvent.keyboard("{End}");
    expect(campo().value).toBe("10");
  });

  it("respeita mínimo e máximo: bloqueia os botões no limite e ajusta o que foi digitado fora", async () => {
    const onValueChange = vi.fn();
    render(<NumberInput aria-label="Quantidade" defaultValue={9} min={1} max={10} onValueChange={onValueChange} />);
    await userEvent.click(mais());
    expect(campo().value).toBe("10");
    expect(mais().disabled).toBe(true);
    await userEvent.clear(campo());
    await userEvent.type(campo(), "50");
    await userEvent.tab();
    expect(campo().value).toBe("10");
    expect(onValueChange.mock.lastCall?.[0]).toBe(10);
    await userEvent.clear(campo());
    await userEvent.type(campo(), "1");
    await userEvent.tab();
    expect(menos().disabled).toBe(true);
  });

  it("no modo controlado mostra o value e formata conforme locale e format", async () => {
    function Controlado() {
      const [valor, setValor] = useState<number | null>(1234.5);
      return (
        <>
          <NumberInput aria-label="Preço" value={valor} onValueChange={setValor} locale="pt-BR" format={{ minimumFractionDigits: 2 }} step={0.5} />
          <output>{String(valor)}</output>
        </>
      );
    }
    render(<Controlado />);
    expect(campo("Preço").value).toBe("1.234,50");
    await userEvent.click(mais());
    expect(campo("Preço").value).toBe("1.235,00");
    expect(screen.getByRole("status").textContent).toBe("1235");
  });

  it("desabilitado e somente leitura não mudam", async () => {
    const onValueChange = vi.fn();
    const { rerender } = render(<NumberInput aria-label="Quantidade" defaultValue={2} disabled onValueChange={onValueChange} />);
    expect(campo().disabled).toBe(true);
    expect(mais().disabled).toBe(true);
    await userEvent.click(mais());
    await userEvent.type(campo(), "9");
    expect(campo().value).toBe("2");

    rerender(<NumberInput aria-label="Quantidade" defaultValue={2} readOnly onValueChange={onValueChange} />);
    expect(campo().readOnly).toBe(true);
    await userEvent.click(mais());
    await userEvent.type(campo(), "9");
    expect(campo().value).toBe("2");
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("envia o valor numérico em formulário nativo pelo name", async () => {
    let enviado: FormDataEntryValue | null = null;
    render(
      <form
        onSubmit={(e) => {
          e.preventDefault();
          enviado = new FormData(e.currentTarget).get("qtd");
        }}
      >
        <NumberInput aria-label="Quantidade" name="qtd" defaultValue={1500} locale="pt-BR" />
        <button type="submit">Enviar</button>
      </form>,
    );
    expect(campo().value).toBe("1.500");
    await userEvent.click(screen.getByRole("button", { name: "Enviar" }));
    expect(enviado).toBe("1500");
  });

  it("liga-se ao Field (nome, descrição, erro, obrigatório, desabilitado)", () => {
    const { rerender } = render(
      <Field label="Quantidade" description="De 1 a 10." error="Informe a quantidade." required>
        <NumberInput />
      </Field>,
    );
    const input = campo(/Quantidade/);
    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(input.required).toBe(true);
    const textos = (input.getAttribute("aria-describedby") ?? "").split(" ").map((id) => document.getElementById(id)?.textContent);
    expect(textos).toEqual(["De 1 a 10.", "Informe a quantidade."]);
    rerender(
      <Field label="Quantidade" disabled>
        <NumberInput />
      </Field>,
    );
    expect(campo(/Quantidade/).disabled).toBe(true);
  });

  it("funciona com Controller do React Hook Form e erro do Zod", async () => {
    const schema = z.object({ qtd: z.number("Informe a quantidade.").min(2, "Mínimo de 2 unidades.") });
    const onValid = vi.fn();
    function Form() {
      const { control, handleSubmit, formState } = useForm({ resolver: zodResolver(schema), defaultValues: { qtd: null as unknown as number } });
      return (
        <form onSubmit={handleSubmit(onValid)} noValidate>
          <Field label="Quantidade" error={formState.errors.qtd?.message}>
            <Controller
              name="qtd"
              control={control}
              render={({ field }) => <NumberInput ref={field.ref} value={field.value} onValueChange={field.onChange} onBlur={field.onBlur} />}
            />
          </Field>
          <button type="submit">Enviar</button>
        </form>
      );
    }
    render(<Form />);
    await userEvent.click(screen.getByRole("button", { name: "Enviar" }));
    expect((await screen.findByRole("alert")).textContent).toBe("Informe a quantidade.");
    expect(document.activeElement).toBe(campo()); // o RHF foca o campo inválido pela ref
    await userEvent.type(campo(), "1");
    await userEvent.click(screen.getByRole("button", { name: "Enviar" }));
    expect((await screen.findByRole("alert")).textContent).toBe("Mínimo de 2 unidades.");
    await userEvent.click(mais());
    await userEvent.click(screen.getByRole("button", { name: "Enviar" }));
    await vi.waitFor(() => expect(onValid).toHaveBeenCalledTimes(1));
    expect(onValid.mock.calls[0]?.[0]).toEqual({ qtd: 2 });
  });

  it("não tem violação de acessibilidade", async () => {
    const { container } = render(
      <>
        <Field label="Quantidade" description="De 1 a 10." error="Informe a quantidade.">
          <NumberInput min={1} max={10} />
        </Field>
        <NumberInput aria-label="Parcelas" defaultValue={10} max={10} name="parcelas" />
      </>,
    );
    await expectNoA11yViolations(container);
  });
});
