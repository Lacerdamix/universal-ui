import { zodResolver } from "@hookform/resolvers/zod";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { Field } from "../field/field";
import { expectNoA11yViolations } from "../test/a11y";
import { OtpInput } from "./otp-input";

const casas = () => screen.getAllByRole("textbox") as HTMLInputElement[];
const codigo = () =>
  casas()
    .map((c) => c.value)
    .join("");

describe("OtpInput", () => {
  it("mostra uma casa por caractere, com nome do campo na primeira, posição nas outras e autocomplete one-time-code", () => {
    const ref = createRef<HTMLInputElement>();
    render(<OtpInput ref={ref} aria-label="Código de verificação" length={4} />);
    expect(screen.getByRole("group", { name: "Código de verificação" })).toBeTruthy();
    expect(screen.getByRole("textbox", { name: "Código de verificação" })).toBe(casas()[0]);
    expect(casas().map((c) => c.getAttribute("aria-label"))).toEqual([null, "Caractere 2 de 4", "Caractere 3 de 4", "Caractere 4 de 4"]);
    expect(casas()[0]?.getAttribute("autocomplete")).toBe("one-time-code");
    expect(casas()[0]?.getAttribute("inputmode")).toBe("numeric");
    expect(ref.current).toBe(casas()[0]);
  });

  it("digitar avança de casa em casa e avisa o valor parcial e o completo", async () => {
    const onValueChange = vi.fn();
    const onValueComplete = vi.fn();
    render(<OtpInput aria-label="Código" length={4} onValueChange={onValueChange} onValueComplete={onValueComplete} />);
    await userEvent.click(casas()[0] as HTMLInputElement);
    await userEvent.keyboard("12");
    expect(document.activeElement).toBe(casas()[2]);
    expect(onValueChange.mock.lastCall?.[0]).toBe("12");
    expect(onValueComplete).not.toHaveBeenCalled();
    await userEvent.keyboard("34");
    expect(codigo()).toBe("1234");
    expect(onValueComplete).toHaveBeenCalledTimes(1);
    expect(onValueComplete.mock.lastCall?.[0]).toBe("1234");
  });

  it("colar o código inteiro preenche todas as casas", async () => {
    const onValueComplete = vi.fn();
    render(<OtpInput aria-label="Código" onValueComplete={onValueComplete} />);
    await userEvent.click(casas()[0] as HTMLInputElement);
    await userEvent.paste("123 456");
    expect(codigo()).toBe("123456");
    expect(onValueComplete.mock.lastCall?.[0]).toBe("123456");
  });

  it("descarta o que o tipo não aceita e aceita letras quando alfanumérico", async () => {
    const { unmount } = render(<OtpInput aria-label="Código" length={4} />);
    await userEvent.click(casas()[0] as HTMLInputElement);
    await userEvent.keyboard("a1b2");
    expect(codigo()).toBe("12");
    unmount();
    render(<OtpInput aria-label="Código" length={4} validationType="alphanumeric" />);
    await userEvent.click(casas()[0] as HTMLInputElement);
    await userEvent.keyboard("a1b2");
    expect(codigo()).toBe("a1b2");
  });

  it("Backspace apaga e volta, e as setas andam entre as casas", async () => {
    const onValueChange = vi.fn();
    render(<OtpInput aria-label="Código" length={4} defaultValue="1234" onValueChange={onValueChange} />);
    await userEvent.click(casas()[3] as HTMLInputElement);
    await userEvent.keyboard("{Backspace}");
    expect(onValueChange.mock.lastCall?.[0]).toBe("123");
    await userEvent.keyboard("{Backspace}");
    expect(onValueChange.mock.lastCall?.[0]).toBe("12");
    await userEvent.keyboard("{ArrowLeft}");
    expect(document.activeElement).toBe(casas()[0]);
    await userEvent.keyboard("{ArrowRight}");
    expect(document.activeElement).toBe(casas()[1]);
  });

  it("no modo controlado mostra o value", async () => {
    function Controlado() {
      const [valor, setValor] = useState("12");
      return (
        <>
          <OtpInput aria-label="Código" length={4} value={valor} onValueChange={setValor} />
          <button type="button" onClick={() => setValor("")}>
            Limpar
          </button>
        </>
      );
    }
    render(<Controlado />);
    expect(codigo()).toBe("12");
    await userEvent.click(casas()[2] as HTMLInputElement);
    await userEvent.keyboard("3");
    expect(codigo()).toBe("123");
    await userEvent.click(screen.getByRole("button", { name: "Limpar" }));
    expect(codigo()).toBe("");
  });

  it("desabilitado e somente leitura não mudam", async () => {
    const onValueChange = vi.fn();
    const { rerender } = render(<OtpInput aria-label="Código" length={4} disabled onValueChange={onValueChange} />);
    expect(casas().every((c) => c.disabled)).toBe(true);
    await userEvent.click(casas()[0] as HTMLInputElement);
    await userEvent.keyboard("1");
    rerender(<OtpInput aria-label="Código" length={4} readOnly defaultValue="12" onValueChange={onValueChange} />);
    expect(casas().every((c) => c.readOnly)).toBe(true);
    await userEvent.click(casas()[2] as HTMLInputElement);
    await userEvent.keyboard("3");
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("envia o código inteiro em formulário nativo e pode enviar sozinho ao completar", async () => {
    const enviados: Array<FormDataEntryValue | null> = [];
    render(
      <form
        onSubmit={(e) => {
          e.preventDefault();
          enviados.push(new FormData(e.currentTarget).get("codigo"));
        }}
      >
        <OtpInput aria-label="Código" name="codigo" length={4} autoSubmit />
      </form>,
    );
    await userEvent.click(casas()[0] as HTMLInputElement);
    await userEvent.keyboard("9876");
    await vi.waitFor(() => expect(enviados).toEqual(["9876"]));
  });

  it("liga-se ao Field: nome na primeira casa e no grupo, descrição, erro, desabilitado", () => {
    const { rerender } = render(
      <Field label="Código de verificação" description="Enviamos por SMS." error="Código incorreto." required>
        <OtpInput length={4} />
      </Field>,
    );
    const group = screen.getByRole("group", { name: /Código de verificação/ });
    expect(screen.getByLabelText(/Código de verificação/, { selector: "input" })).toBe(casas()[0]);
    expect(casas()[1]?.getAttribute("aria-label")).toBe("Caractere 2 de 4");
    expect(group.getAttribute("aria-invalid")).toBe("true");
    expect(casas().every((c) => c.getAttribute("aria-invalid") === "true" && c.required)).toBe(true);
    const textos = (group.getAttribute("aria-describedby") ?? "").split(" ").map((id) => document.getElementById(id)?.textContent);
    expect(textos).toEqual(["Enviamos por SMS.", "Código incorreto."]);
    rerender(
      <Field label="Código de verificação" disabled>
        <OtpInput length={4} />
      </Field>,
    );
    expect(casas().every((c) => c.disabled)).toBe(true);
  });

  it("funciona com Controller do React Hook Form e erro do Zod", async () => {
    const schema = z.object({ codigo: z.string().length(4, "Digite os 4 dígitos.") });
    const onValid = vi.fn();
    function Form() {
      const { control, handleSubmit, formState } = useForm({ resolver: zodResolver(schema), defaultValues: { codigo: "" } });
      return (
        <form onSubmit={handleSubmit(onValid)} noValidate>
          <Field label="Código" error={formState.errors.codigo?.message}>
            <Controller
              name="codigo"
              control={control}
              render={({ field }) => <OtpInput ref={field.ref} length={4} value={field.value} onValueChange={field.onChange} />}
            />
          </Field>
          <button type="submit">Verificar</button>
        </form>
      );
    }
    render(<Form />);
    await userEvent.click(casas()[0] as HTMLInputElement);
    await userEvent.keyboard("12");
    await userEvent.click(screen.getByRole("button", { name: "Verificar" }));
    expect((await screen.findByRole("alert")).textContent).toBe("Digite os 4 dígitos.");
    expect(onValid).not.toHaveBeenCalled();
    await userEvent.click(casas()[2] as HTMLInputElement);
    await userEvent.keyboard("34");
    await userEvent.click(screen.getByRole("button", { name: "Verificar" }));
    await vi.waitFor(() => expect(onValid).toHaveBeenCalledTimes(1));
    expect(onValid.mock.calls[0]?.[0]).toEqual({ codigo: "1234" });
  });

  it("não tem violação de acessibilidade", async () => {
    const { container } = render(
      <>
        <Field label="Código de verificação" description="Enviamos por SMS." error="Código incorreto.">
          <OtpInput name="codigo" />
        </Field>
        <OtpInput aria-label="Código de backup" length={4} validationType="alphanumeric" defaultValue="a1" />
      </>,
    );
    await expectNoA11yViolations(container);
  });
});
