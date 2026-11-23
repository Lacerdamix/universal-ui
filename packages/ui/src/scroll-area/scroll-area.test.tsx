import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { expectNoA11yViolations } from "../test/a11y";
import { ScrollArea, type ScrollAreaProps } from "./scroll-area";

// O jsdom não calcula layout: tudo mede 0 e nada "transborda". Para exercitar a barra, as medidas
// que o Base UI lê do elemento são simuladas (conteúdo de 400x600 numa área de 100x200).
function simularTransbordo() {
  const spies = [
    vi.spyOn(Element.prototype, "scrollHeight", "get").mockReturnValue(400),
    vi.spyOn(Element.prototype, "clientHeight", "get").mockReturnValue(100),
    vi.spyOn(Element.prototype, "scrollWidth", "get").mockReturnValue(600),
    vi.spyOn(Element.prototype, "clientWidth", "get").mockReturnValue(200),
    vi.spyOn(HTMLElement.prototype, "offsetHeight", "get").mockReturnValue(100),
    vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockReturnValue(200),
  ];
  return () => {
    for (const spy of spies) spy.mockRestore();
  };
}

function Exemplo(props: ScrollAreaProps) {
  return (
    <>
      <ScrollArea data-testid="raiz" style={{ height: 100 }} {...props}>
        <p>Linha 1</p>
        <p>Linha 2</p>
      </ScrollArea>
      <button type="button">Depois</button>
    </>
  );
}

const barras = () => Array.from(document.querySelectorAll<HTMLElement>('[data-slot="scroll-area-scrollbar"]'));

describe("ScrollArea", () => {
  let restaurar = () => {};
  afterEach(() => restaurar());

  it("renderiza o conteúdo e repassa className, style e ref do viewport", async () => {
    const ref = createRef<HTMLDivElement>();
    render(<Exemplo className="minha" viewportRef={ref} />);
    await act(async () => {}); // o Base UI mede a área numa microtarefa logo depois de montar
    const raiz = screen.getByTestId("raiz");
    expect(raiz.dataset.slot).toBe("scroll-area");
    expect(raiz.className.split(" ").at(-1)).toBe("minha");
    expect(raiz.style.height).toBe("100px");
    expect(ref.current?.dataset.slot).toBe("scroll-area-viewport");
    expect(ref.current?.contains(screen.getByText("Linha 2"))).toBe(true);
  });

  it("sem transbordo não mostra barra nem entra na ordem do Tab", async () => {
    render(<Exemplo />);
    expect(barras()).toHaveLength(0);
    await userEvent.tab();
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Depois" }));
  });

  it("com transbordo mostra a barra vertical com polegar e a área recebe foco pelo Tab", async () => {
    restaurar = simularTransbordo();
    const ref = createRef<HTMLDivElement>();
    render(<Exemplo viewportRef={ref} />);
    await waitFor(() => expect(barras()).toHaveLength(1));
    const [barra] = barras();
    expect(barra?.dataset.orientation).toBe("vertical");
    expect(barra?.querySelector('[data-slot="scroll-area-thumb"]')).not.toBeNull();
    expect(barra?.style.getPropertyValue("--scroll-area-thumb-height")).toBe("25px");
    expect(screen.getByTestId("raiz").hasAttribute("data-has-overflow-y")).toBe(true);
    await userEvent.tab();
    expect(document.activeElement).toBe(ref.current);
    await userEvent.tab();
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Depois" }));
  });

  it("a barra aparece com o ponteiro sobre a área e ao rolar", async () => {
    restaurar = simularTransbordo();
    const ref = createRef<HTMLDivElement>();
    render(<Exemplo viewportRef={ref} />);
    await waitFor(() => expect(barras()).toHaveLength(1));
    const [barra] = barras();
    expect(barra?.hasAttribute("data-hovering")).toBe(false);
    await userEvent.hover(screen.getByText("Linha 1"));
    await waitFor(() => expect(barra?.hasAttribute("data-hovering")).toBe(true));
    await userEvent.unhover(screen.getByText("Linha 1"));
    await waitFor(() => expect(barra?.hasAttribute("data-hovering")).toBe(false));

    const viewport = ref.current as HTMLDivElement;
    fireEvent.wheel(viewport);
    viewport.scrollTop = 150;
    fireEvent.scroll(viewport);
    await waitFor(() => expect(screen.getByTestId("raiz").hasAttribute("data-overflow-y-start")).toBe(true));
  });

  it("orientation escolhe as barras", async () => {
    restaurar = simularTransbordo();
    const { unmount } = render(<Exemplo orientation="horizontal" />);
    await waitFor(() => expect(barras().map((b) => b.dataset.orientation)).toEqual(["horizontal"]));
    unmount();
    render(<Exemplo orientation="both" />);
    await waitFor(() => expect(barras().map((b) => b.dataset.orientation)).toEqual(["vertical", "horizontal"]));
  });

  it("label transforma a área em região nomeada", async () => {
    render(<Exemplo label="Histórico" />);
    await act(async () => {});
    expect(screen.getByRole("region", { name: "Histórico" }).dataset.slot).toBe("scroll-area-viewport");
  });

  it("não tem violação de acessibilidade com transbordo", async () => {
    restaurar = simularTransbordo();
    const { container } = render(<Exemplo label="Histórico" />);
    await waitFor(() => expect(barras()).toHaveLength(1));
    restaurar();
    await expectNoA11yViolations(container);
  });
});
