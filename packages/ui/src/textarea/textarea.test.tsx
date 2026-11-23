import { zodResolver } from "@hookform/resolvers/zod";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Field } from "../field/field";
import { expectNoA11yViolations } from "../test/a11y";
import { Textarea } from "./textarea";

describe("Textarea", () => {
  it("aceita digitação com quebra de linha e encaminha a ref", async () => {
    const ref = createRef<HTMLTextAreaElement>();
    render(<Textarea ref={ref} aria-label="Observações" />);
    await userEvent.type(screen.getByLabelText("Observações"), "linha 1{Enter}linha 2");
    expect(ref.current?.value).toBe("linha 1\nlinha 2");
    expect(ref.current?.tagName).toBe("TEXTAREA");
  });

  it("marca inválido com a prop invalid", () => {
    render(<Textarea aria-label="Observações" invalid />);
    expect(screen.getByLabelText("Observações").getAttribute("aria-invalid")).toBe("true");
  });

  it("desabilitado e somente leitura não aceitam digitação", async () => {
    render(
      <>
        <Textarea aria-label="Desabilitado" disabled />
        <Textarea aria-label="Leitura" readOnly defaultValue="fixo" />
      </>,
    );
    await userEvent.type(screen.getByLabelText("Desabilitado"), "x");
    await userEvent.type(screen.getByLabelText("Leitura"), "x");
    expect((screen.getByLabelText("Desabilitado") as HTMLTextAreaElement).value).toBe("");
    expect((screen.getByLabelText("Leitura") as HTMLTextAreaElement).value).toBe("fixo");
  });

  it("com autoResize, sem field-sizing no navegador, ajusta a altura ao montar e ao digitar", async () => {
    let altura = 80;
    const supports = vi.spyOn(CSS, "supports").mockReturnValue(false);
    const spy = vi.spyOn(HTMLTextAreaElement.prototype, "scrollHeight", "get").mockImplementation(() => altura);
    render(<Textarea aria-label="Observações" autoResize defaultValue="texto" />);
    const textarea = screen.getByLabelText("Observações") as HTMLTextAreaElement;
    expect(textarea.style.height).toBe("80px");
    altura = 120;
    await userEvent.type(textarea, "mais");
    expect(textarea.style.height).toBe("120px");
    spy.mockRestore();
    supports.mockRestore();
  });

  it("com autoResize e field-sizing no navegador, deixa a altura para o CSS", async () => {
    const supports = vi.spyOn(CSS, "supports").mockReturnValue(true);
    render(<Textarea aria-label="Observações" autoResize defaultValue="texto" />);
    const textarea = screen.getByLabelText("Observações") as HTMLTextAreaElement;
    await userEvent.type(textarea, "mais");
    expect(textarea.style.height).toBe("");
    expect(textarea.hasAttribute("data-auto-resize")).toBe(true);
    supports.mockRestore();
  });

  it("sem autoResize não mexe na altura", async () => {
    render(<Textarea aria-label="Observações" />);
    await userEvent.type(screen.getByLabelText("Observações"), "abc");
    expect((screen.getByLabelText("Observações") as HTMLTextAreaElement).style.height).toBe("");
  });

  it("liga-se ao Field e mostra o erro do Zod via React Hook Form", async () => {
    const schema = z.object({ obs: z.string().min(5, "Escreva pelo menos 5 caracteres.") });
    const onValid = vi.fn();
    function Form() {
      const { register, handleSubmit, formState } = useForm({ resolver: zodResolver(schema) });
      return (
        <form onSubmit={handleSubmit(onValid)} noValidate>
          <Field label="Observações" description="Opcional." error={formState.errors.obs?.message}>
            <Textarea {...register("obs")} />
          </Field>
          <button type="submit">Enviar</button>
        </form>
      );
    }
    render(<Form />);
    const textarea = screen.getByLabelText("Observações");
    await userEvent.type(textarea, "oi");
    await userEvent.click(screen.getByRole("button", { name: "Enviar" }));
    expect((await screen.findByRole("alert")).textContent).toBe("Escreva pelo menos 5 caracteres.");
    expect(textarea.getAttribute("aria-invalid")).toBe("true");
    expect(textarea.getAttribute("aria-describedby")?.split(" ")).toHaveLength(2);

    await userEvent.type(textarea, " tudo bem");
    await userEvent.click(screen.getByRole("button", { name: "Enviar" }));
    await vi.waitFor(() => expect(onValid).toHaveBeenCalledTimes(1));
    expect(onValid.mock.calls[0]?.[0]).toEqual({ obs: "oi tudo bem" });
  });

  it("não tem violação de acessibilidade", async () => {
    const { container } = render(
      <Field label="Observações" error="Obrigatório.">
        <Textarea />
      </Field>,
    );
    await expectNoA11yViolations(container);
  });
});
