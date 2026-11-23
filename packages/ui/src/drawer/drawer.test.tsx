import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "../button/button";
import { expectNoA11yViolations } from "../test/a11y";
import { Drawer, DrawerBody, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, type DrawerProps, DrawerTitle, DrawerTrigger } from "./drawer";

function Exemplo(props: DrawerProps) {
  return (
    <Drawer {...props}>
      <DrawerTrigger render={<Button />}>Abrir</DrawerTrigger>
      <DrawerContent>
        <DrawerTitle>Editar cliente</DrawerTitle>
        <DrawerDescription>Valem para os próximos pedidos.</DrawerDescription>
        <DrawerBody>
          <input aria-label="Nome" />
        </DrawerBody>
        <DrawerFooter>
          <DrawerClose render={<Button variant="outline" />}>Cancelar</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

async function abrir() {
  await userEvent.click(screen.getByRole("button", { name: "Abrir" }));
  return screen.findByRole("dialog", { name: "Editar cliente" });
}

describe("Drawer", () => {
  it("abre pelo trigger com nome e descrição acessíveis, foco dentro e corpo, rodapé e X", async () => {
    render(<Exemplo />);
    expect(screen.queryByRole("dialog")).toBeNull();
    const drawer = await abrir();
    expect(drawer.getAttribute("aria-describedby")).toBeTruthy();
    await waitFor(() => expect(drawer.contains(document.activeElement)).toBe(true));
    expect(drawer.querySelector('[data-slot="drawer-body"]')?.contains(screen.getByRole("textbox", { name: "Nome" }))).toBe(true);
    expect(drawer.querySelector('[data-slot="drawer-footer"]')).not.toBeNull();
    expect(screen.getByRole("button", { name: "Fechar" })).toBeTruthy();
  });

  it("sai da direita por padrão e aceita esquerda e folha inferior", async () => {
    const { unmount } = render(<Exemplo />);
    expect((await abrir()).dataset.swipeDirection).toBe("right");
    unmount();
    const esquerda = render(<Exemplo side="left" />);
    expect((await abrir()).dataset.swipeDirection).toBe("left");
    esquerda.unmount();
    render(<Exemplo side="bottom" />);
    const folha = await abrir();
    expect(folha.dataset.swipeDirection).toBe("down");
    expect(folha.querySelector('[data-slot="drawer-handle"]')).not.toBeNull();
  });

  it("fecha com Esc e devolve o foco ao trigger", async () => {
    const onOpenChange = vi.fn();
    render(<Exemplo onOpenChange={onOpenChange} />);
    const trigger = screen.getByRole("button", { name: "Abrir" });
    await abrir();
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    expect(onOpenChange.mock.calls.map((c) => c[0])).toEqual([true, false]);
    await waitFor(() => expect(document.activeElement).toBe(trigger));
  });

  it("fecha pelo X, pelo DrawerClose e clicando fora", async () => {
    render(<Exemplo />);
    await abrir();
    await userEvent.click(screen.getByRole("button", { name: "Fechar" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());

    await abrir();
    await userEvent.click(screen.getByRole("button", { name: "Cancelar" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());

    await abrir();
    await userEvent.click(document.querySelector('[data-slot="drawer-backdrop"]') as Element);
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });

  it("pelo teclado: Enter abre, o Tab percorre o conteúdo e a página atrás fica inerte", async () => {
    const { container } = render(<Exemplo />);
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    const drawer = await screen.findByRole("dialog", { name: "Editar cliente" });
    // O foco vai para o painel em si (no celular isso evita abrir o teclado virtual); o Tab segue a ordem do conteúdo.
    await waitFor(() => expect(document.activeElement).toBe(drawer));
    await userEvent.tab();
    expect(document.activeElement).toBe(screen.getByRole("textbox", { name: "Nome" }));
    await userEvent.tab();
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Cancelar" }));
    await userEvent.tab();
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Fechar" }));
    // A página atrás fica inerte. A volta do Tab do último para o primeiro depende da sentinela de foco
    // do Base UI e do atributo inert, que o jsdom não implementa; por isso não é testada aqui.
    expect(container.hasAttribute("data-base-ui-inert")).toBe(true);
    expect(container.getAttribute("aria-hidden")).toBe("true");
  });

  it("funciona controlado", async () => {
    const { rerender } = render(<Exemplo open={false} />);
    expect(screen.queryByRole("dialog")).toBeNull();
    rerender(<Exemplo open />);
    expect(await screen.findByRole("dialog", { name: "Editar cliente" })).toBeTruthy();
  });

  it("não tem violação de acessibilidade quando aberto", async () => {
    render(<Exemplo />);
    await expectNoA11yViolations(await abrir());
  });
});
