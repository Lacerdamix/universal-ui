import { zodResolver } from "@hookform/resolvers/zod";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { Field } from "../field/field";
import { expectNoA11yViolations } from "../test/a11y";
import { Combobox, type ComboboxOption } from "./combobox";

const estados: ComboboxOption[] = [
  { value: "sp", label: "São Paulo" },
  { value: "rj", label: "Rio de Janeiro" },
  { value: "mg", label: "Minas Gerais" },
  { value: "es", label: "Espírito Santo", disabled: true },
];

const campo = (name: string | RegExp = "Estado") => screen.getByRole("combobox", { name }) as HTMLInputElement;
const opcoes = () => screen.queryAllByRole("option").map((o) => o.textContent);

describe("Combobox", () => {
  it("abre a lista ao clicar, mostra todas as opções e encaminha a ref ao input", async () => {
    const ref = createRef<HTMLInputElement>();
    render(<Combobox ref={ref} aria-label="Estado" options={estados} placeholder="Busque um estado" />);
    expect(ref.current).toBe(campo());
    expect(campo().getAttribute("aria-expanded")).toBe("false");
    await userEvent.click(campo());
    expect(await screen.findByRole("listbox")).toBeTruthy();
    expect(campo().getAttribute("aria-expanded")).toBe("true");
    expect(opcoes()).toEqual(["São Paulo", "Rio de Janeiro", "Minas Gerais", "Espírito Santo"]);
  });

  it("digitar filtra a lista sem diferenciar acento nem maiúscula", async () => {
    render(<Combobox aria-label="Estado" options={estados} />);
    await userEvent.type(campo(), "SAO");
    await waitFor(() => expect(opcoes()).toEqual(["São Paulo"]));
    await userEvent.clear(campo());
    await userEvent.type(campo(), "s g");
    await waitFor(() => expect(opcoes()).toEqual(["Minas Gerais"]));
  });

  it("mostra o estado vazio quando nada combina", async () => {
    render(<Combobox aria-label="Estado" options={estados} emptyText="Nenhum estado encontrado." />);
    await userEvent.type(campo(), "xyz");
    await waitFor(() => expect(screen.getByRole("status").textContent).toBe("Nenhum estado encontrado."));
    expect(opcoes()).toEqual([]);
  });

  it("escolhe pelo teclado com setas e Enter, fecha a lista e devolve o value", async () => {
    const onValueChange = vi.fn();
    render(<Combobox aria-label="Estado" options={estados} onValueChange={onValueChange} />);
    await userEvent.click(campo());
    await userEvent.keyboard("{ArrowDown}{ArrowDown}");
    expect(screen.getByRole("option", { name: "Rio de Janeiro" }).hasAttribute("data-highlighted")).toBe(true);
    await userEvent.keyboard("{Enter}");
    expect(onValueChange.mock.lastCall?.[0]).toBe("rj");
    expect(campo().value).toBe("Rio de Janeiro");
    await waitFor(() => expect(screen.queryByRole("listbox")).toBeNull());
  });

  it("escolhe com o mouse, marca a opção escolhida e Esc fecha sem mudar", async () => {
    const onValueChange = vi.fn();
    render(<Combobox aria-label="Estado" options={estados} defaultValue="sp" onValueChange={onValueChange} />);
    expect(campo().value).toBe("São Paulo");
    await userEvent.click(screen.getByRole("button", { name: "Abrir lista" }));
    expect((await screen.findByRole("option", { name: "São Paulo" })).getAttribute("aria-selected")).toBe("true");
    await userEvent.click(screen.getByRole("option", { name: "Minas Gerais" }));
    expect(onValueChange.mock.lastCall?.[0]).toBe("mg");
    expect(campo().value).toBe("Minas Gerais");
    await userEvent.click(campo());
    await screen.findByRole("listbox");
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("listbox")).toBeNull());
    expect(onValueChange).toHaveBeenCalledTimes(1);
  });

  it("não escolhe opção desabilitada", async () => {
    const onValueChange = vi.fn();
    render(<Combobox aria-label="Estado" options={estados} onValueChange={onValueChange} />);
    await userEvent.click(campo());
    const desabilitada = await screen.findByRole("option", { name: "Espírito Santo" });
    expect(desabilitada.getAttribute("aria-disabled")).toBe("true");
    await userEvent.click(desabilitada);
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("o botão de limpar tira a seleção", async () => {
    const onValueChange = vi.fn();
    render(<Combobox aria-label="Estado" options={estados} defaultValue="rj" onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole("button", { name: "Limpar seleção" }));
    expect(onValueChange.mock.lastCall?.[0]).toBeNull();
    expect(campo().value).toBe("");
  });

  it("no modo controlado segue o value", async () => {
    function Controlado() {
      const [uf, setUf] = useState<string | null>("sp");
      return (
        <>
          <Combobox aria-label="Estado" options={estados} value={uf} onValueChange={setUf} />
          <button type="button" onClick={() => setUf("mg")}>
            Ir para Minas
          </button>
          <output>{String(uf)}</output>
        </>
      );
    }
    render(<Controlado />);
    expect(campo().value).toBe("São Paulo");
    await userEvent.click(screen.getByRole("button", { name: "Ir para Minas" }));
    expect(campo().value).toBe("Minas Gerais");
    await userEvent.click(campo());
    await userEvent.click(await screen.findByRole("option", { name: "Rio de Janeiro" }));
    expect(screen.getByText("rj")).toBeTruthy();
  });

  it("desabilitado não abre; somente leitura deixa ver a lista mas não muda", async () => {
    const onValueChange = vi.fn();
    const { rerender } = render(<Combobox aria-label="Estado" options={estados} defaultValue="sp" disabled onValueChange={onValueChange} />);
    expect(campo().disabled).toBe(true);
    await userEvent.click(campo());
    expect(screen.queryByRole("listbox")).toBeNull();
    rerender(<Combobox aria-label="Estado" options={estados} defaultValue="sp" readOnly onValueChange={onValueChange} />);
    await userEvent.click(campo());
    expect((await screen.findByRole("listbox")).getAttribute("aria-readonly")).toBe("true");
    await userEvent.keyboard("{ArrowDown}{Enter}");
    await userEvent.click(screen.getByRole("option", { name: "Minas Gerais" }));
    expect(campo().value).toBe("São Paulo");
    expect(campo().readOnly).toBe(true);
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("envia o value em formulário nativo pelo name", async () => {
    let enviado: FormDataEntryValue | null = null;
    render(
      <form
        onSubmit={(e) => {
          e.preventDefault();
          enviado = new FormData(e.currentTarget).get("uf");
        }}
      >
        <Combobox aria-label="Estado" name="uf" options={estados} defaultValue="mg" />
        <button type="submit">Enviar</button>
      </form>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Enviar" }));
    expect(enviado).toBe("mg");
  });

  it("liga-se ao Field (nome, descrição, erro, obrigatório, desabilitado)", () => {
    const { rerender } = render(
      <Field label="Estado" description="Onde fica a sede." error="Escolha um estado." required>
        <Combobox options={estados} />
      </Field>,
    );
    const input = campo(/Estado/);
    expect(input.getAttribute("aria-invalid")).toBe("true");
    const textos = (input.getAttribute("aria-describedby") ?? "").split(" ").map((id) => document.getElementById(id)?.textContent);
    expect(textos).toEqual(["Onde fica a sede.", "Escolha um estado."]);
    expect(input.closest('[data-slot="combobox"]')?.hasAttribute("data-invalid")).toBe(true);
    rerender(
      <Field label="Estado" disabled>
        <Combobox options={estados} />
      </Field>,
    );
    expect(campo(/Estado/).disabled).toBe(true);
  });

  it("funciona com Controller do React Hook Form e erro do Zod", async () => {
    const schema = z.object({ uf: z.string("Escolha um estado.") });
    const onValid = vi.fn();
    function Form() {
      const { control, handleSubmit, formState } = useForm({ resolver: zodResolver(schema), defaultValues: { uf: null as unknown as string } });
      return (
        <form onSubmit={handleSubmit(onValid)} noValidate>
          <Field label="Estado" error={formState.errors.uf?.message}>
            <Controller
              name="uf"
              control={control}
              render={({ field }) => <Combobox ref={field.ref} options={estados} value={field.value} onValueChange={field.onChange} onBlur={field.onBlur} />}
            />
          </Field>
          <button type="submit">Enviar</button>
        </form>
      );
    }
    render(<Form />);
    await userEvent.click(screen.getByRole("button", { name: "Enviar" }));
    expect((await screen.findByRole("alert")).textContent).toBe("Escolha um estado.");
    expect(document.activeElement).toBe(campo()); // o RHF foca o campo inválido pela ref
    await userEvent.type(campo(), "minas");
    await userEvent.click(await screen.findByRole("option", { name: "Minas Gerais" }));
    await userEvent.click(screen.getByRole("button", { name: "Enviar" }));
    await waitFor(() => expect(onValid).toHaveBeenCalledTimes(1));
    expect(onValid.mock.calls[0]?.[0]).toEqual({ uf: "mg" });
  });

  it("não tem violação de acessibilidade, fechado e aberto", async () => {
    render(
      <Field label="Estado" description="Onde fica a sede." error="Escolha um estado.">
        <Combobox options={estados} defaultValue="rj" name="uf" />
      </Field>,
    );
    await expectNoA11yViolations();
    await userEvent.click(campo());
    await screen.findByRole("listbox");
    await expectNoA11yViolations();
  });
});

describe("Combobox multiple", () => {
  const chips = () => within(screen.getByRole("toolbar", { name: "Selecionados" }));

  it("escolhe várias opções, mantém a lista aberta e mostra um chip para cada", async () => {
    const onValueChange = vi.fn();
    render(<Combobox multiple aria-label="Estados" options={estados} onValueChange={onValueChange} placeholder="Busque" />);
    await userEvent.click(campo("Estados"));
    await userEvent.click(await screen.findByRole("option", { name: "São Paulo" }));
    expect(screen.getByRole("listbox").getAttribute("aria-multiselectable")).toBe("true");
    await userEvent.click(screen.getByRole("option", { name: "Minas Gerais" }));
    expect(onValueChange.mock.lastCall?.[0]).toEqual(["sp", "mg"]);
    expect(chips().getByText("São Paulo")).toBeTruthy();
    expect(chips().getByText("Minas Gerais")).toBeTruthy();
    expect(screen.getByRole("option", { name: "São Paulo" }).getAttribute("aria-selected")).toBe("true");
    // clicar de novo numa opção escolhida tira a escolha
    await userEvent.click(screen.getByRole("option", { name: "São Paulo" }));
    expect(onValueChange.mock.lastCall?.[0]).toEqual(["mg"]);
  });

  it("remove pelo botão do chip e pelo Backspace no campo vazio", async () => {
    const onValueChange = vi.fn();
    render(<Combobox multiple aria-label="Estados" options={estados} defaultValue={["sp", "rj", "mg"]} onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole("button", { name: "Remover Rio de Janeiro" }));
    expect(onValueChange.mock.lastCall?.[0]).toEqual(["sp", "mg"]);
    expect(chips().queryByText("Rio de Janeiro")).toBeNull();
    campo("Estados").focus();
    await userEvent.keyboard("{Backspace}");
    expect(onValueChange.mock.lastCall?.[0]).toEqual(["sp"]);
  });

  it("o botão de limpar tira todas as escolhas", async () => {
    const onValueChange = vi.fn();
    render(<Combobox multiple aria-label="Estados" options={estados} defaultValue={["sp", "rj"]} onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole("button", { name: "Limpar seleção" }));
    expect(onValueChange.mock.lastCall?.[0]).toEqual([]);
    expect(screen.queryByRole("toolbar", { name: "Selecionados" })).toBeNull();
  });

  it("controlado, envia todos os values pelo name e desabilitado não remove", async () => {
    let enviado: FormDataEntryValue[] = [];
    function Form({ disabled }: { disabled?: boolean }) {
      const [ufs, setUfs] = useState(["sp", "mg"]);
      return (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            enviado = new FormData(e.currentTarget).getAll("ufs");
          }}
        >
          <Combobox multiple aria-label="Estados" name="ufs" options={estados} value={ufs} onValueChange={setUfs} disabled={disabled} />
          <button type="submit">Enviar</button>
        </form>
      );
    }
    const { unmount } = render(<Form />);
    await userEvent.click(screen.getByRole("button", { name: "Remover São Paulo" }));
    await userEvent.click(screen.getByRole("button", { name: "Enviar" }));
    expect(enviado).toEqual(["mg"]);
    unmount();
    render(<Form disabled />);
    await userEvent.click(screen.getByRole("button", { name: "Remover São Paulo" }));
    expect(chips().getByText("São Paulo")).toBeTruthy();
  });

  it("funciona com Controller do React Hook Form e erro do Zod", async () => {
    const schema = z.object({ ufs: z.array(z.string()).min(2, "Escolha pelo menos dois estados.") });
    const onValid = vi.fn();
    function Form() {
      const { control, handleSubmit, formState } = useForm({ resolver: zodResolver(schema), defaultValues: { ufs: ["sp"] } });
      return (
        <form onSubmit={handleSubmit(onValid)} noValidate>
          <Field label="Estados" error={formState.errors.ufs?.message}>
            <Controller
              name="ufs"
              control={control}
              render={({ field }) => <Combobox multiple ref={field.ref} options={estados} value={field.value} onValueChange={field.onChange} />}
            />
          </Field>
          <button type="submit">Enviar</button>
        </form>
      );
    }
    render(<Form />);
    await userEvent.click(screen.getByRole("button", { name: "Enviar" }));
    expect((await screen.findByRole("alert")).textContent).toBe("Escolha pelo menos dois estados.");
    await userEvent.type(campo("Estados"), "rio");
    await userEvent.keyboard("{ArrowDown}{Enter}");
    await userEvent.click(screen.getByRole("button", { name: "Enviar" }));
    await waitFor(() => expect(onValid).toHaveBeenCalledTimes(1));
    expect(onValid.mock.calls[0]?.[0]).toEqual({ ufs: ["sp", "rj"] });
  });

  it("não tem violação de acessibilidade, fechado e aberto", async () => {
    render(
      <Field label="Estados" description="Onde a empresa atua.">
        <Combobox multiple options={estados} defaultValue={["sp", "rj"]} name="ufs" />
      </Field>,
    );
    await expectNoA11yViolations();
    await userEvent.click(campo("Estados"));
    await screen.findByRole("listbox");
    await expectNoA11yViolations();
  });
});
