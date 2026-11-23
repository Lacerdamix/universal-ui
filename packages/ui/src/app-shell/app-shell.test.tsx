import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expectNoA11yViolations } from "../test/a11y";
import { AppShell, type AppShellProps, Sidebar, SidebarFooter, SidebarGroup, SidebarHeader, SidebarItem, SidebarNav, Topbar } from "./app-shell";

function Exemplo(props: Partial<AppShellProps>) {
  return (
    <AppShell
      sidebar={
        <Sidebar>
          <SidebarHeader>Vereda</SidebarHeader>
          <SidebarNav>
            <SidebarGroup label="Cadastros">
              <SidebarItem href="#pessoas" icon={<svg aria-hidden="true" />} current>
                Pessoas
              </SidebarItem>
              <SidebarItem href="#grupos" suffix="12">
                Grupos
              </SidebarItem>
            </SidebarGroup>
            <SidebarGroup>
              <SidebarItem render={<a href="#ajustes" data-router="" />}>Ajustes</SidebarItem>
            </SidebarGroup>
          </SidebarNav>
          <SidebarFooter>Maria</SidebarFooter>
        </Sidebar>
      }
      topbar={<Topbar actions={<button type="button">Sair</button>}>Pessoas</Topbar>}
      {...props}
    >
      <h1>Pessoas</h1>
    </AppShell>
  );
}

describe("AppShell", () => {
  it("monta os marcos da página: cabeçalho, menu lateral, navegação e conteúdo", () => {
    render(<Exemplo />);
    expect(screen.getByRole("banner")).toBeTruthy();
    expect(screen.getByRole("main")).toBeTruthy();
    const aside = screen.getByRole("complementary", { name: "Menu lateral" });
    const nav = within(aside).getByRole("navigation", { name: "Navegação principal" });
    expect(
      within(nav)
        .getAllByRole("link")
        .map((a) => a.textContent),
    ).toEqual(["Pessoas", "Grupos 12", "Ajustes"]);
    expect(within(nav).getByRole("list", { name: "Cadastros" })).toBeTruthy();
  });

  it("o primeiro Tab é o link de pular, que leva o foco ao conteúdo", async () => {
    render(<Exemplo />);
    await userEvent.tab();
    const skip = screen.getByRole("link", { name: "Pular para o conteúdo" });
    expect(document.activeElement).toBe(skip);
    const main = screen.getByRole("main");
    expect(skip.getAttribute("href")).toBe(`#${main.id}`);
    await userEvent.keyboard("{Enter}");
    expect(document.activeElement).toBe(main);
  });

  it("marca a página atual com aria-current e aceita o link do roteador por render", () => {
    render(<Exemplo />);
    expect(screen.getByRole("link", { name: "Pessoas" }).getAttribute("aria-current")).toBe("page");
    expect(screen.getByRole("link", { name: "Grupos 12" }).hasAttribute("aria-current")).toBe(false);
    const ajustes = screen.getByRole("link", { name: "Ajustes" });
    expect(ajustes.hasAttribute("data-router")).toBe(true);
    expect(ajustes.getAttribute("href")).toBe("#ajustes");
  });

  it("recolhe e expande o menu lateral, mantendo o nome dos links", async () => {
    const onCollapsedChange = vi.fn();
    const { container } = render(<Exemplo onCollapsedChange={onCollapsedChange} />);
    const aside = screen.getByRole("complementary");
    await userEvent.click(screen.getByRole("button", { name: "Recolher menu lateral" }));
    expect(aside.hasAttribute("data-collapsed")).toBe(true);
    expect(container.querySelector('[data-slot="app-shell"]')?.hasAttribute("data-collapsed")).toBe(true);
    // Recolhido: o rótulo continua sendo o nome do link, vira dica (title) e, sem ícone, mostra a inicial.
    const grupos = screen.getByRole("link", { name: "Grupos 12" });
    expect(grupos.getAttribute("title")).toBe("Grupos");
    expect(grupos.querySelector('[data-slot="sidebar-item-icon"]')?.textContent).toBe("G");
    await userEvent.click(screen.getByRole("button", { name: "Expandir menu lateral" }));
    expect(aside.hasAttribute("data-collapsed")).toBe(false);
    expect(grupos.hasAttribute("title")).toBe(false);
    expect(onCollapsedChange.mock.calls.map((c) => c[0])).toEqual([true, false]);
  });

  it("respeita collapsed controlado", async () => {
    const onCollapsedChange = vi.fn();
    render(<Exemplo collapsed onCollapsedChange={onCollapsedChange} />);
    await userEvent.click(screen.getByRole("button", { name: "Expandir menu lateral" }));
    expect(onCollapsedChange).toHaveBeenCalledWith(false);
    expect(screen.getByRole("complementary").hasAttribute("data-collapsed")).toBe(true);
  });

  it("no celular abre o menu num painel com foco preso; Esc fecha e devolve o foco ao botão", async () => {
    const onMobileOpenChange = vi.fn();
    render(<Exemplo onMobileOpenChange={onMobileOpenChange} />);
    const trigger = screen.getByRole("button", { name: "Abrir menu" });
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    expect(screen.queryByRole("dialog")).toBeNull();
    await userEvent.click(trigger);
    const dialog = await screen.findByRole("dialog", { name: "Menu lateral" });
    expect(dialog.contains(document.activeElement)).toBe(true);
    expect(within(dialog).getAllByRole("link")).toHaveLength(3);
    expect(within(dialog).getByRole("link", { name: "Pessoas" }).getAttribute("aria-current")).toBe("page");
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    await waitFor(() => expect(document.activeElement).toBe(trigger));
    expect(onMobileOpenChange.mock.calls.map((c) => c[0])).toEqual([true, false]);
  });

  it("o painel fecha pelo botão de fechar e ao escolher um item", async () => {
    const onClick = vi.fn();
    render(
      <AppShell
        sidebar={
          <Sidebar>
            <SidebarNav>
              <SidebarGroup>
                <SidebarItem href="#pessoas" onClick={onClick}>
                  Pessoas
                </SidebarItem>
              </SidebarGroup>
            </SidebarNav>
          </Sidebar>
        }
        topbar={<Topbar />}
      >
        conteúdo
      </AppShell>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Abrir menu" }));
    await userEvent.click(within(await screen.findByRole("dialog")).getByRole("button", { name: "Fechar menu" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());

    await userEvent.click(screen.getByRole("button", { name: "Abrir menu" }));
    await userEvent.click(within(await screen.findByRole("dialog")).getByRole("link", { name: "Pessoas" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("aceita textos traduzidos e outro id para o conteúdo", () => {
    render(<Exemplo mainId="main" labels={{ skipToContent: "Skip to content", openMenu: "Open menu", sidebar: "Sidebar" }} />);
    expect(screen.getByRole("link", { name: "Skip to content" }).getAttribute("href")).toBe("#main");
    expect(screen.getByRole("button", { name: "Open menu" })).toBeTruthy();
    expect(screen.getByRole("complementary", { name: "Sidebar" })).toBeTruthy();
  });

  it("sem menu lateral a Topbar não mostra botões de menu, dentro ou fora do AppShell", () => {
    const { unmount } = render(<AppShell topbar={<Topbar>Painel</Topbar>}>conteúdo</AppShell>);
    expect(screen.queryByRole("button")).toBeNull();
    unmount();
    render(<Topbar actions={<button type="button">Sair</button>}>Painel</Topbar>);
    expect(screen.getAllByRole("button").map((b) => b.textContent)).toEqual(["Sair"]);
    expect(screen.getByRole("banner").textContent).toContain("Painel");
  });

  it("não tem violação de acessibilidade, fechado, recolhido e com o painel aberto", async () => {
    const { container } = render(<Exemplo />);
    await expectNoA11yViolations(container);
    await userEvent.click(screen.getByRole("button", { name: "Recolher menu lateral" }));
    await expectNoA11yViolations(container);
    await userEvent.click(screen.getByRole("button", { name: "Abrir menu" }));
    await expectNoA11yViolations(await screen.findByRole("dialog"));
  });
});
