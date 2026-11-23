import { act, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expectNoA11yViolations } from "../test/a11y";
import { ToastProvider, toast } from "./toast";

const regiao = () => screen.getByRole("region", { name: "Notificações" });

afterEach(() => act(() => toast.dismiss()));

describe("Toast", () => {
  it("o provider monta uma região aria-live vazia e toast() mostra título e descrição nela", async () => {
    render(
      <ToastProvider>
        <p>App</p>
      </ToastProvider>,
    );
    expect(screen.getByText("App")).toBeTruthy();
    expect(regiao().getAttribute("aria-live")).toBe("polite");
    expect(within(regiao()).queryByRole("dialog")).toBeNull();

    act(() => {
      toast("Rascunho salvo", { description: "Às 14h32." });
    });
    const item = await within(regiao()).findByRole("dialog", { name: "Rascunho salvo" });
    expect(within(item).getByText("Às 14h32.")).toBeTruthy();
    expect(item.getAttribute("aria-describedby")).toBeTruthy();
  });

  it("sucesso, aviso e info marcam o tipo; erro é anunciado como alerta", async () => {
    render(<ToastProvider limit={4} />);
    act(() => {
      toast.success("Pedido criado");
      toast.warning("Estoque baixo");
      toast.info("Nova versão disponível");
      toast.error("Não foi possível salvar");
    });
    expect((await screen.findByRole("dialog", { name: "Pedido criado" })).dataset.type).toBe("success");
    expect(screen.getByRole("dialog", { name: "Estoque baixo" }).dataset.type).toBe("warning");
    expect(screen.getByRole("dialog", { name: "Nova versão disponível" }).dataset.type).toBe("info");
    // Sem foco na pilha, o erro fica fora da árvore de acessibilidade e é lido pelo role="alert" ao lado.
    const erro = screen.getByText("Não foi possível salvar", { selector: '[data-slot="toast-title"]' }).closest('[data-slot="toast"]') as HTMLElement;
    expect(erro.getAttribute("role")).toBe("alertdialog");
    expect(erro.dataset.type).toBe("error");
    expect(erro.querySelector('[data-slot="toast-icon"]')).not.toBeNull();
    expect(screen.getByRole("alert").textContent).toContain("Não foi possível salvar");
  });

  it("fecha pelo X e chama onClose", async () => {
    const onClose = vi.fn();
    render(<ToastProvider />);
    act(() => {
      toast("Arquivo enviado", { onClose });
    });
    const item = await screen.findByRole("dialog", { name: "Arquivo enviado" });
    // O X só entra na árvore de acessibilidade com a pilha aberta (mouse em cima ou foco).
    expect(within(item).queryByRole("button", { name: "Fechar" })).toBeNull();
    await userEvent.hover(item);
    await userEvent.click(within(item).getByRole("button", { name: "Fechar" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("a ação dispara o onClick e fecha o toast", async () => {
    const onClick = vi.fn();
    render(<ToastProvider />);
    act(() => {
      toast("Mensagem arquivada", { action: { label: "Desfazer", onClick } });
    });
    await userEvent.click(await screen.findByRole("button", { name: "Desfazer" }));
    expect(onClick).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });

  it("some sozinho depois da duração; com duração 0 fica até fechar", async () => {
    render(<ToastProvider duration={40} />);
    act(() => {
      toast("Some logo");
      toast("Fica", { duration: 0 });
    });
    await screen.findByRole("dialog", { name: "Some logo" });
    await waitFor(() => expect(screen.queryByRole("dialog", { name: "Some logo" })).toBeNull());
    expect(screen.getByRole("dialog", { name: "Fica" })).toBeTruthy();
  });

  it("empilha com o mais novo na frente e esconde o que passa do limite", async () => {
    render(<ToastProvider limit={2} />);
    act(() => {
      toast("Primeiro");
      toast("Segundo");
      toast("Terceiro");
    });
    const terceiro = await screen.findByRole("dialog", { name: "Terceiro" });
    const segundo = screen.getByRole("dialog", { name: "Segundo" });
    expect(terceiro.style.getPropertyValue("--toast-index")).toBe("0");
    expect(segundo.style.getPropertyValue("--toast-index")).toBe("1");
    expect(segundo.querySelector('[data-slot="toast-content"]')?.hasAttribute("data-behind")).toBe(true);
    const primeiro = screen.getByText("Primeiro").closest('[data-slot="toast"]') as HTMLElement;
    expect(primeiro.hasAttribute("data-limited")).toBe(true);
  });

  it("o mesmo id atualiza o toast em vez de empilhar; dismiss fecha um ou todos", async () => {
    render(<ToastProvider />);
    let outro = "";
    act(() => {
      toast("Enviando 1 de 3", { id: "envio" });
      toast("Enviando 2 de 3", { id: "envio" });
      outro = toast("Outro aviso");
    });
    await screen.findByRole("dialog", { name: "Enviando 2 de 3" });
    expect(screen.queryByText("Enviando 1 de 3")).toBeNull();
    expect(screen.getAllByRole("dialog")).toHaveLength(2);
    act(() => toast.dismiss(outro));
    await waitFor(() => expect(screen.getAllByRole("dialog")).toHaveLength(1));
    act(() => toast.dismiss());
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });

  it("promise troca de carregando para sucesso no mesmo toast", async () => {
    render(<ToastProvider />);
    let resolver: (value: number) => void = () => {};
    const promessa = new Promise<number>((resolve) => {
      resolver = resolve;
    });
    act(() => {
      void toast.promise(promessa, { loading: "Importando", success: (n) => `${n} linhas importadas`, error: "Falhou" });
    });
    expect((await screen.findByRole("dialog", { name: "Importando" })).dataset.type).toBe("loading");
    await act(async () => resolver(12));
    expect((await screen.findByRole("dialog", { name: "12 linhas importadas" })).dataset.type).toBe("success");
    expect(screen.getAllByRole("dialog")).toHaveLength(1);
  });

  it("pelo teclado: F6 leva o foco à região, Tab chega aos botões e Enter fecha", async () => {
    render(
      <ToastProvider>
        <button type="button">Na página</button>
      </ToastProvider>,
    );
    act(() => {
      toast("Conexão restabelecida", { duration: 0 });
    });
    const item = await screen.findByRole("dialog", { name: "Conexão restabelecida" });
    screen.getByRole("button", { name: "Na página" }).focus();
    await userEvent.keyboard("{F6}");
    await waitFor(() => expect(document.activeElement).toBe(regiao()));
    const fechar = within(item).getByRole("button", { name: "Fechar" });
    for (let i = 0; i < 4 && document.activeElement !== fechar; i++) await userEvent.tab();
    expect(document.activeElement).toBe(fechar);
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });

  it("aceita posição e rótulos traduzidos", async () => {
    render(<ToastProvider position="top-center" label="Notifications" closeLabel="Dismiss" />);
    const viewport = screen.getByRole("region", { name: "Notifications" });
    expect(viewport.dataset.position).toBe("top-center");
    act(() => {
      toast("Saved");
    });
    await userEvent.hover(await screen.findByRole("dialog", { name: "Saved" }));
    expect(screen.getByRole("button", { name: "Dismiss" })).toBeTruthy();
  });

  it("não tem violação de acessibilidade com toasts abertos", async () => {
    render(<ToastProvider />);
    act(() => {
      toast.success("Pedido criado", { description: "Número 1042.", action: { label: "Ver", onClick: () => {} } });
      toast.error("Falha ao sincronizar");
    });
    await screen.findByRole("dialog", { name: "Pedido criado" });
    await expectNoA11yViolations();
  });
});
