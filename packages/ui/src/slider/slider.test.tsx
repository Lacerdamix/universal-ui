import { zodResolver } from "@hookform/resolvers/zod";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { Field } from "../field/field";
import { expectNoA11yViolations } from "../test/a11y";
import { Slider } from "./slider";

const polegar = (name: string | RegExp) => screen.getByRole("slider", { name }) as HTMLInputElement;

describe("Slider", () => {
  it("valor único: um slider nomeado, com mínimo, máximo e ref no input", () => {
    const ref = createRef<HTMLInputElement>();
    render(<Slider ref={ref} aria-label="Volume" defaultValue={25} min={0} max={50} />);
    expect(screen.getAllByRole("slider")).toHaveLength(1);
    expect(polegar("Volume").value).toBe("25");
    expect(polegar("Volume").min).toBe("0");
    expect(polegar("Volume").max).toBe("50");
    expect(ref.current).toBe(polegar("Volume"));
  });

  it("anda pelo teclado respeitando passo e limites, e avisa o valor", async () => {
    const onValueChange = vi.fn();
    const onValueCommitted = vi.fn();
    render(<Slider aria-label="Volume" defaultValue={50} step={5} onValueChange={onValueChange} onValueCommitted={onValueCommitted} />);
    await userEvent.tab();
    expect(document.activeElement).toBe(polegar("Volume"));
    await userEvent.keyboard("{ArrowRight}{ArrowRight}{ArrowLeft}");
    expect(polegar("Volume").value).toBe("55");
    expect(onValueChange.mock.calls.map((c) => c[0])).toEqual([55, 60, 55]);
    expect(onValueCommitted.mock.lastCall?.[0]).toBe(55);
    await userEvent.keyboard("{End}");
    expect(polegar("Volume").value).toBe("100");
    await userEvent.keyboard("{ArrowRight}");
    expect(polegar("Volume").value).toBe("100");
    await userEvent.keyboard("{Home}");
    expect(polegar("Volume").value).toBe("0");
  });

  it("intervalo: dois polegares nomeados dentro de um grupo, e um não passa do outro", async () => {
    const onValueChange = vi.fn();
    render(<Slider aria-label="Faixa de preço" defaultValue={[20, 22]} onValueChange={onValueChange} />);
    expect(screen.getByRole("group", { name: "Faixa de preço" })).toBeTruthy();
    expect(screen.getAllByRole("slider")).toHaveLength(2);
    await userEvent.tab();
    expect(document.activeElement).toBe(polegar("Mínimo"));
    await userEvent.keyboard("{ArrowRight}{ArrowRight}{ArrowRight}{ArrowRight}");
    expect(Number(polegar("Mínimo").value)).toBeLessThanOrEqual(Number(polegar("Máximo").value));
    expect(polegar("Mínimo").value).toBe("22");
    await userEvent.tab();
    expect(document.activeElement).toBe(polegar("Máximo"));
    await userEvent.keyboard("{ArrowRight}");
    expect(onValueChange.mock.lastCall?.[0]).toEqual([22, 23]);
  });

  it("no modo controlado segue o value e mostra o valor formatado", async () => {
    function Controlado() {
      const [faixa, setFaixa] = useState<readonly number[]>([100, 300]);
      return (
        <Slider
          aria-label="Preço"
          value={faixa}
          onValueChange={setFaixa}
          max={500}
          step={50}
          showValue
          locale="pt-BR"
          format={{ style: "currency", currency: "BRL", maximumFractionDigits: 0 }}
          thumbLabels={["De", "Até"]}
        />
      );
    }
    render(<Controlado />);
    const saida = screen.getByRole("status");
    expect(saida.textContent?.replace(/\s/g, " ")).toBe("R$ 100 – R$ 300");
    await userEvent.tab();
    await userEvent.keyboard("{ArrowRight}");
    expect(polegar("De").value).toBe("150");
    expect(saida.textContent?.replace(/\s/g, " ")).toBe("R$ 150 – R$ 300");
    expect(polegar("Até").getAttribute("aria-valuetext")).toContain("300");
  });

  it("desabilitado não recebe foco nem muda", async () => {
    const onValueChange = vi.fn();
    render(<Slider aria-label="Volume" defaultValue={50} disabled onValueChange={onValueChange} />);
    expect(polegar("Volume").disabled).toBe(true);
    await userEvent.tab();
    await userEvent.keyboard("{ArrowRight}");
    expect(polegar("Volume").value).toBe("50");
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("envia o valor em formulário nativo pelo name", async () => {
    let enviado: FormDataEntryValue[] = [];
    render(
      <form
        onSubmit={(e) => {
          e.preventDefault();
          enviado = new FormData(e.currentTarget).getAll("faixa");
        }}
      >
        <Slider aria-label="Faixa" name="faixa" defaultValue={[10, 90]} />
        <button type="submit">Enviar</button>
      </form>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Enviar" }));
    expect(enviado).toEqual(["10", "90"]);
  });

  it("liga-se ao Field: nome pelo label, descrição, erro e desabilitado", () => {
    const { rerender } = render(
      <Field label="Volume" description="De 0 a 100." error="Volume alto demais.">
        <Slider defaultValue={90} />
      </Field>,
    );
    const input = polegar("Volume");
    const textos = (input.getAttribute("aria-describedby") ?? "").split(" ").map((id) => document.getElementById(id)?.textContent);
    expect(textos).toEqual(["De 0 a 100.", "Volume alto demais."]);
    expect(screen.getByRole("group").getAttribute("aria-invalid")).toBe("true");

    rerender(
      <Field label="Faixa de preço" disabled>
        <Slider defaultValue={[10, 20]} />
      </Field>,
    );
    expect(screen.getByRole("group", { name: "Faixa de preço" })).toBeTruthy();
    expect(polegar("Mínimo").disabled).toBe(true);
    expect(polegar("Máximo").disabled).toBe(true);
  });

  it("funciona com Controller do React Hook Form e erro do Zod", async () => {
    const schema = z.object({ desconto: z.number().max(30, "Desconto máximo de 30%.") });
    const onValid = vi.fn();
    function Form() {
      const { control, handleSubmit, formState } = useForm({ resolver: zodResolver(schema), defaultValues: { desconto: 31 } });
      return (
        <form onSubmit={handleSubmit(onValid)} noValidate>
          <Field label="Desconto" error={formState.errors.desconto?.message}>
            <Controller
              name="desconto"
              control={control}
              render={({ field }) => <Slider ref={field.ref} value={field.value} onValueChange={field.onChange} />}
            />
          </Field>
          <button type="submit">Salvar</button>
        </form>
      );
    }
    render(<Form />);
    await userEvent.click(screen.getByRole("button", { name: "Salvar" }));
    expect((await screen.findByRole("alert")).textContent).toBe("Desconto máximo de 30%.");
    expect(document.activeElement).toBe(polegar("Desconto")); // o RHF foca o campo inválido pela ref
    await userEvent.keyboard("{ArrowLeft}");
    await userEvent.click(screen.getByRole("button", { name: "Salvar" }));
    await vi.waitFor(() => expect(onValid).toHaveBeenCalledTimes(1));
    expect(onValid.mock.calls[0]?.[0]).toEqual({ desconto: 30 });
  });

  it("não tem violação de acessibilidade", async () => {
    const { container } = render(
      <>
        <Slider aria-label="Volume" defaultValue={25} showValue />
        <Slider aria-label="Faixa de preço" defaultValue={[25, 75]} />
        <Field label="Brilho" description="Ajuste da tela." error="Erro.">
          <Slider defaultValue={40} />
        </Field>
        <Field label="Período">
          <Slider defaultValue={[2, 8]} max={12} />
        </Field>
      </>,
    );
    await expectNoA11yViolations(container);
  });
});
