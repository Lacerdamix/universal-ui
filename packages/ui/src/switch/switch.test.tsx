import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { useForm } from "react-hook-form";
import { Field } from "../field/field";
import { expectNoA11yViolations } from "../test/a11y";
import { Switch } from "./switch";

const chave = (name: string | RegExp) => screen.getByRole("switch", { name }) as HTMLInputElement;

describe("Switch", () => {
  it("é um switch nomeado pelo rótulo e liga ao clicar na chave ou no rótulo", async () => {
    const ref = createRef<HTMLInputElement>();
    const onChange = vi.fn();
    render(
      <Switch ref={ref} onChange={onChange}>
        Notificações
      </Switch>,
    );
    expect(chave("Notificações").checked).toBe(false);
    await userEvent.click(chave("Notificações"));
    expect(ref.current?.checked).toBe(true);
    await userEvent.click(screen.getByText("Notificações"));
    expect(ref.current?.checked).toBe(false);
    expect(onChange).toHaveBeenCalledTimes(2);
  });

  it("alterna com a barra de espaço", async () => {
    render(<Switch defaultChecked>Modo escuro</Switch>);
    await userEvent.tab();
    expect(document.activeElement).toBe(chave("Modo escuro"));
    await userEvent.keyboard(" ");
    expect(chave("Modo escuro").checked).toBe(false);
  });

  it("a descrição vira descrição acessível", () => {
    render(<Switch description="Avisa a cada novo pedido.">Notificações</Switch>);
    expect(document.getElementById(chave("Notificações").getAttribute("aria-describedby") ?? "")?.textContent).toBe("Avisa a cada novo pedido.");
  });

  it("desabilitado não muda", async () => {
    const onChange = vi.fn();
    render(
      <Switch disabled onChange={onChange}>
        Notificações
      </Switch>,
    );
    await userEvent.click(screen.getByText("Notificações"));
    expect(chave("Notificações").checked).toBe(false);
    expect(onChange).not.toHaveBeenCalled();
  });

  it("dentro do Field recebe nome, erro e desabilitado", () => {
    render(
      <Field label="Notificações" error="Não foi possível salvar." disabled>
        <Switch />
      </Field>,
    );
    const input = chave("Notificações");
    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(input.disabled).toBe(true);
    expect(document.getElementById(input.getAttribute("aria-describedby") ?? "")?.textContent).toBe("Não foi possível salvar.");
  });

  it("funciona com register do React Hook Form", async () => {
    const onValid = vi.fn();
    function Form() {
      const { register, handleSubmit } = useForm({ defaultValues: { ativo: true } });
      return (
        <form onSubmit={handleSubmit(onValid)}>
          <Switch {...register("ativo")}>Ativo</Switch>
          <button type="submit">Salvar</button>
        </form>
      );
    }
    render(<Form />);
    expect(chave("Ativo").checked).toBe(true);
    await userEvent.click(chave("Ativo"));
    await userEvent.click(screen.getByRole("button", { name: "Salvar" }));
    await vi.waitFor(() => expect(onValid).toHaveBeenCalledTimes(1));
    expect(onValid.mock.calls[0]?.[0]).toEqual({ ativo: false });
  });

  it("não tem violação de acessibilidade", async () => {
    const { container } = render(
      <>
        <Switch description="Ajuda.">Com rótulo</Switch>
        <Switch aria-label="Sem rótulo visível" defaultChecked />
        <Field label="No field" error="Erro.">
          <Switch />
        </Field>
      </>,
    );
    await expectNoA11yViolations(container);
  });
});
