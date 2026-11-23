import { zodResolver } from "@hookform/resolvers/zod";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Field } from "../field/field";
import { expectNoA11yViolations } from "../test/a11y";
import { Select } from "./select";

const opcoes = (
  <>
    <option value="sp">São Paulo</option>
    <option value="rj">Rio de Janeiro</option>
    <option value="mg">Minas Gerais</option>
  </>
);
const select = (name: string | RegExp) => screen.getByRole("combobox", { name }) as HTMLSelectElement;

describe("Select", () => {
  it("seleciona uma opção, avisa pelo onChange e encaminha a ref", async () => {
    const ref = createRef<HTMLSelectElement>();
    const onChange = vi.fn();
    render(
      <Select ref={ref} aria-label="Estado" onChange={onChange}>
        {opcoes}
      </Select>,
    );
    expect(ref.current?.value).toBe("sp");
    await userEvent.selectOptions(select("Estado"), "Rio de Janeiro");
    expect(ref.current?.value).toBe("rj");
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it("com placeholder começa vazio e o placeholder não pode ser escolhido", async () => {
    render(
      <Select aria-label="Estado" placeholder="Escolha um estado">
        {opcoes}
      </Select>,
    );
    expect(select("Estado").value).toBe("");
    const placeholder = select("Estado").selectedOptions[0] as HTMLOptionElement;
    expect(placeholder.textContent).toBe("Escolha um estado");
    expect(placeholder.disabled).toBe(true);
    await userEvent.selectOptions(select("Estado"), "mg");
    expect(select("Estado").value).toBe("mg");
  });

  it("respeita defaultValue e value mesmo com placeholder", () => {
    render(
      <>
        <Select aria-label="A" placeholder="Escolha" defaultValue="rj">
          {opcoes}
        </Select>
        <Select aria-label="B" placeholder="Escolha" value="mg" onChange={vi.fn()}>
          {opcoes}
        </Select>
      </>,
    );
    expect(select("A").value).toBe("rj");
    expect(select("B").value).toBe("mg");
  });

  it("pelo teclado recebe foco com Tab", async () => {
    render(<Select aria-label="Estado">{opcoes}</Select>);
    await userEvent.tab();
    expect(document.activeElement).toBe(select("Estado"));
  });

  it("desabilitado não muda", async () => {
    const onChange = vi.fn();
    render(
      <Select aria-label="Estado" disabled onChange={onChange}>
        {opcoes}
      </Select>,
    );
    await userEvent.selectOptions(select("Estado"), "rj");
    expect(select("Estado").value).toBe("sp");
    expect(onChange).not.toHaveBeenCalled();
  });

  it("liga-se ao Field e mostra o erro do Zod via React Hook Form", async () => {
    const schema = z.object({ uf: z.string().min(1, "Escolha um estado.") });
    const onValid = vi.fn();
    function Form() {
      const { register, handleSubmit, formState } = useForm({ resolver: zodResolver(schema), defaultValues: { uf: "" } });
      return (
        <form onSubmit={handleSubmit(onValid)} noValidate>
          <Field label="Estado" required error={formState.errors.uf?.message}>
            <Select placeholder="Escolha um estado" {...register("uf")}>
              {opcoes}
            </Select>
          </Field>
          <button type="submit">Enviar</button>
        </form>
      );
    }
    render(<Form />);
    await userEvent.click(screen.getByRole("button", { name: "Enviar" }));
    expect((await screen.findByRole("alert")).textContent).toBe("Escolha um estado.");
    expect(select(/Estado/).getAttribute("aria-invalid")).toBe("true");
    expect(select(/Estado/).required).toBe(true);
    await userEvent.selectOptions(select(/Estado/), "mg");
    await userEvent.click(screen.getByRole("button", { name: "Enviar" }));
    await vi.waitFor(() => expect(onValid).toHaveBeenCalledTimes(1));
    expect(onValid.mock.calls[0]?.[0]).toEqual({ uf: "mg" });
  });

  it("não tem violação de acessibilidade", async () => {
    const { container } = render(
      <Field label="Estado" description="Onde fica a sede." error="Escolha um estado.">
        <Select placeholder="Escolha um estado">
          <optgroup label="Sudeste">{opcoes}</optgroup>
        </Select>
      </Field>,
    );
    await expectNoA11yViolations(container);
  });
});
