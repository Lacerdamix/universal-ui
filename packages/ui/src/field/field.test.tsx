import { zodResolver } from "@hookform/resolvers/zod";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Input } from "../input/input";
import { expectNoA11yViolations } from "../test/a11y";
import { Field } from "./field";

describe("Field", () => {
  it("liga o label, a ajuda e o erro ao controle", () => {
    render(
      <Field label="E-mail" description="Só para avisos." error="E-mail inválido." required>
        <Input />
      </Field>,
    );
    const input = screen.getByLabelText(/E-mail/);
    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect((input as HTMLInputElement).required).toBe(true);
    const ids = input.getAttribute("aria-describedby")?.split(" ") ?? [];
    expect(ids.map((id) => document.getElementById(id)?.textContent)).toEqual(["Só para avisos.", "E-mail inválido."]);
    expect(screen.getByRole("alert").textContent).toBe("E-mail inválido.");
  });

  it("sem erro, o controle não fica inválido", () => {
    render(
      <Field label="Nome">
        <Input />
      </Field>,
    );
    expect(screen.getByLabelText("Nome").hasAttribute("aria-invalid")).toBe(false);
  });

  it("mostra os erros do Zod via React Hook Form e envia quando válido", async () => {
    const schema = z.object({ email: z.email("E-mail inválido.") });
    const onValid = vi.fn();
    function Form() {
      const { register, handleSubmit, formState } = useForm({ resolver: zodResolver(schema) });
      return (
        <form onSubmit={handleSubmit(onValid)} noValidate>
          <Field label="E-mail" error={formState.errors.email?.message}>
            <Input {...register("email")} />
          </Field>
          <button type="submit">Enviar</button>
        </form>
      );
    }
    render(<Form />);
    await userEvent.type(screen.getByLabelText("E-mail"), "errado");
    await userEvent.click(screen.getByRole("button", { name: "Enviar" }));
    expect((await screen.findByRole("alert")).textContent).toBe("E-mail inválido.");
    expect(onValid).not.toHaveBeenCalled();

    await userEvent.clear(screen.getByLabelText("E-mail"));
    await userEvent.type(screen.getByLabelText("E-mail"), "ana@exemplo.com");
    await userEvent.click(screen.getByRole("button", { name: "Enviar" }));
    await vi.waitFor(() => expect(onValid).toHaveBeenCalledTimes(1));
    expect(onValid.mock.calls[0]?.[0]).toEqual({ email: "ana@exemplo.com" });
  });

  it("não tem violação de acessibilidade", async () => {
    const { container } = render(
      <Field label="E-mail" description="Só para avisos." error="E-mail inválido.">
        <Input />
      </Field>,
    );
    await expectNoA11yViolations(container);
  });
});
