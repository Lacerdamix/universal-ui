import { zodResolver } from "@hookform/resolvers/zod";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Field } from "../field/field";
import { expectNoA11yViolations } from "../test/a11y";
import { PasswordInput } from "./password-input";

const senha = (name: string | RegExp = "Senha") => screen.getByLabelText(name, { selector: "input" }) as HTMLInputElement;

describe("PasswordInput", () => {
  it("começa oculto, aceita digitação e encaminha a ref", async () => {
    const ref = createRef<HTMLInputElement>();
    render(<PasswordInput ref={ref} aria-label="Senha" autoComplete="current-password" />);
    expect(senha().type).toBe("password");
    await userEvent.type(senha(), "segredo123");
    expect(ref.current?.value).toBe("segredo123");
    expect(senha().getAttribute("autocomplete")).toBe("current-password");
  });

  it("o botão mostra e oculta a senha, trocando nome e aria-pressed, sem perder o valor", async () => {
    render(<PasswordInput aria-label="Senha" defaultValue="segredo123" />);
    const mostrar = screen.getByRole("button", { name: "Mostrar senha" });
    expect(mostrar.getAttribute("aria-pressed")).toBe("false");
    await userEvent.click(mostrar);
    expect(senha().type).toBe("text");
    const ocultar = screen.getByRole("button", { name: "Ocultar senha" });
    expect(ocultar).toBe(mostrar);
    expect(ocultar.getAttribute("aria-pressed")).toBe("true");
    await userEvent.click(ocultar);
    expect(senha().type).toBe("password");
    expect(senha().value).toBe("segredo123");
  });

  it("o botão funciona pelo teclado e não envia o formulário", async () => {
    const onSubmit = vi.fn((e: { preventDefault: () => void }) => e.preventDefault());
    render(
      <form onSubmit={onSubmit}>
        <PasswordInput aria-label="Senha" showLabel="Ver" hideLabel="Esconder" />
      </form>,
    );
    await userEvent.tab();
    await userEvent.tab();
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Ver" }));
    await userEvent.keyboard("{Enter}");
    expect(senha().type).toBe("text");
    await userEvent.keyboard(" ");
    expect(senha().type).toBe("password");
    expect(screen.getByRole("button", { name: "Ver" })).toBeTruthy();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("desabilitado bloqueia o campo e o botão", async () => {
    render(<PasswordInput aria-label="Senha" disabled />);
    await userEvent.type(senha(), "x");
    await userEvent.click(screen.getByRole("button", { name: "Mostrar senha" }));
    expect(senha().value).toBe("");
    expect(senha().type).toBe("password");
  });

  it("somente leitura não aceita digitação, mas deixa ver a senha", async () => {
    render(<PasswordInput aria-label="Senha" readOnly defaultValue="segredo123" />);
    await userEvent.type(senha(), "x");
    expect(senha().value).toBe("segredo123");
    await userEvent.click(screen.getByRole("button", { name: "Mostrar senha" }));
    expect(senha().type).toBe("text");
  });

  it("liga-se ao Field e mostra o erro do Zod via React Hook Form", async () => {
    const schema = z.object({ senha: z.string().min(8, "Use pelo menos 8 caracteres.") });
    const onValid = vi.fn();
    function Form() {
      const { register, handleSubmit, formState } = useForm({ resolver: zodResolver(schema) });
      return (
        <form onSubmit={handleSubmit(onValid)} noValidate>
          <Field label="Senha" error={formState.errors.senha?.message}>
            <PasswordInput autoComplete="new-password" {...register("senha")} />
          </Field>
          <button type="submit">Entrar</button>
        </form>
      );
    }
    render(<Form />);
    await userEvent.type(senha(), "curta");
    await userEvent.click(screen.getByRole("button", { name: "Entrar" }));
    expect((await screen.findByRole("alert")).textContent).toBe("Use pelo menos 8 caracteres.");
    expect(senha().getAttribute("aria-invalid")).toBe("true");
    await userEvent.type(senha(), "-agora-longa");
    await userEvent.click(screen.getByRole("button", { name: "Entrar" }));
    await vi.waitFor(() => expect(onValid).toHaveBeenCalledTimes(1));
    expect(onValid.mock.calls[0]?.[0]).toEqual({ senha: "curta-agora-longa" });
  });

  it("dentro de um Field desabilitado o botão também fica desabilitado", () => {
    render(
      <Field label="Senha" disabled>
        <PasswordInput />
      </Field>,
    );
    expect(senha().disabled).toBe(true);
    expect((screen.getByRole("button", { name: "Mostrar senha" }) as HTMLButtonElement).disabled).toBe(true);
  });

  it("não tem violação de acessibilidade", async () => {
    const { container } = render(
      <Field label="Senha" description="Pelo menos 8 caracteres." error="Senha fraca.">
        <PasswordInput autoComplete="new-password" />
      </Field>,
    );
    await expectNoA11yViolations(container);
    await userEvent.click(screen.getByRole("button", { name: "Mostrar senha" }));
    await expectNoA11yViolations(container);
  });
});
