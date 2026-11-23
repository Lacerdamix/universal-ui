import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { useForm } from "react-hook-form";
import { Field } from "../field/field";
import { Input } from "../input/input";
import { expectNoA11yViolations } from "../test/a11y";
import { FieldGroup, type FieldGroupProps } from "./field-group";

function Endereco(props: Partial<FieldGroupProps>) {
  return (
    <FieldGroup legend="Endereço" {...props}>
      <Field label="Rua">
        <Input />
      </Field>
      <Field label="Cidade">
        <Input />
      </Field>
    </FieldGroup>
  );
}

describe("FieldGroup", () => {
  it("é um grupo nomeado pelo legend, com a descrição ligada e os campos dentro", () => {
    const ref = createRef<HTMLFieldSetElement>();
    render(
      <FieldGroup ref={ref} legend="Endereço" description="Usado na nota fiscal.">
        <Field label="Rua">
          <Input />
        </Field>
        <Field label="Cidade">
          <Input />
        </Field>
      </FieldGroup>,
    );
    const group = screen.getByRole("group", { name: "Endereço" });
    expect(group).toBe(ref.current);
    expect(group.tagName).toBe("FIELDSET");
    expect(document.getElementById(group.getAttribute("aria-describedby") ?? "")?.textContent).toBe("Usado na nota fiscal.");
    expect(group.contains(screen.getByLabelText("Rua"))).toBe(true);
    expect(group.contains(screen.getByLabelText("Cidade"))).toBe(true);
  });

  it("sem descrição não cria aria-describedby e respeita o que vier de fora", () => {
    const { rerender } = render(<Endereco />);
    expect(screen.getByRole("group").hasAttribute("aria-describedby")).toBe(false);
    rerender(<Endereco aria-describedby="fora" description="Dentro." />);
    expect(screen.getByRole("group").getAttribute("aria-describedby")).toMatch(/^fora \S+$/);
  });

  it("informa as colunas à grade e repassa className e atributos ao fieldset", () => {
    const { rerender } = render(<Endereco />);
    const grade = () => screen.getByLabelText("Rua").closest('[data-slot="field-group-fields"]');
    expect(grade()?.getAttribute("data-columns")).toBe("2");
    rerender(<Endereco columns={4} className="minha" data-testid="grupo" />);
    expect(grade()?.getAttribute("data-columns")).toBe("4");
    expect(screen.getByTestId("grupo").dataset.slot).toBe("field-group");
    expect(screen.getByTestId("grupo").classList.contains("minha")).toBe(true);
  });

  it("o legend pode ficar só para leitor de tela e continua nomeando o grupo", () => {
    render(<Endereco hideLegend />);
    expect(screen.getByRole("group", { name: "Endereço" })).toBeTruthy();
    expect(screen.getByText("Endereço").classList.contains("sr-only")).toBe(true);
  });

  it("desabilitado bloqueia todos os campos de dentro", async () => {
    render(<Endereco disabled />);
    await userEvent.type(screen.getByLabelText("Rua"), "x");
    expect((screen.getByLabelText("Rua") as HTMLInputElement).value).toBe("");
    expect(screen.getByLabelText("Cidade").matches(":disabled")).toBe(true);
  });

  it("a navegação por Tab segue a ordem dos campos e o React Hook Form recebe os valores", async () => {
    const onValid = vi.fn();
    function Form() {
      const { register, handleSubmit } = useForm();
      return (
        <form onSubmit={handleSubmit(onValid)}>
          <FieldGroup legend="Endereço" columns={3}>
            <Field label="Rua">
              <Input {...register("rua")} />
            </Field>
            <Field label="Número">
              <Input {...register("numero")} />
            </Field>
            <Field label="Cidade">
              <Input {...register("cidade")} />
            </Field>
          </FieldGroup>
          <button type="submit">Salvar</button>
        </form>
      );
    }
    render(<Form />);
    await userEvent.tab();
    await userEvent.keyboard("Rua A");
    await userEvent.tab();
    await userEvent.keyboard("10");
    await userEvent.tab();
    expect(document.activeElement).toBe(screen.getByLabelText("Cidade"));
    await userEvent.keyboard("Recife{Enter}");
    await vi.waitFor(() => expect(onValid).toHaveBeenCalledTimes(1));
    expect(onValid.mock.calls[0]?.[0]).toEqual({ rua: "Rua A", numero: "10", cidade: "Recife" });
  });

  it("não tem violação de acessibilidade", async () => {
    const { container } = render(<Endereco description="Usado na nota fiscal." />);
    await expectNoA11yViolations(container);
  });
});
