import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expectNoA11yViolations } from "../test/a11y";
import { DataTable, type DataTableColumn } from "./data-table";

interface Item {
  id: string;
  nome: string;
  qtd: number;
}

const data: Item[] = [
  { id: "a", nome: "Caneca", qtd: 12 },
  { id: "b", nome: "Agenda", qtd: 3 },
  { id: "c", nome: "Bíblia", qtd: 40 },
  { id: "d", nome: "Camiseta", qtd: 7 },
  { id: "e", nome: "Adesivo", qtd: 100 },
];

const columns: Array<DataTableColumn<Item>> = [
  { id: "nome", header: "Produto", accessor: (i) => i.nome, sortable: true },
  { id: "qtd", header: "Estoque", accessor: (i) => i.qtd, sortable: true, align: "end" },
];

const base = { label: "Produtos", data, columns, getRowId: (i: Item) => i.id };
const nomes = () =>
  screen
    .getAllByRole("row")
    .slice(1)
    .map((row) => within(row).getAllByRole("cell")[0]?.textContent);

describe("DataTable", () => {
  it("ordena ao clicar no cabeçalho e anuncia a direção em aria-sort", async () => {
    render(<DataTable {...base} />);
    expect(nomes()).toEqual(["Caneca", "Agenda", "Bíblia", "Camiseta", "Adesivo"]);
    await userEvent.click(screen.getByRole("button", { name: /Estoque/ }));
    await userEvent.click(screen.getByRole("button", { name: /Estoque/ }));
    const header = screen.getByRole("columnheader", { name: /Estoque/ });
    const ordenado = nomes();
    const esperado =
      header.getAttribute("aria-sort") === "ascending"
        ? ["Agenda", "Camiseta", "Caneca", "Bíblia", "Adesivo"]
        : ["Adesivo", "Bíblia", "Caneca", "Camiseta", "Agenda"];
    expect(["ascending", "descending"]).toContain(header.getAttribute("aria-sort"));
    expect(ordenado).toEqual(esperado);
  });

  it("busca em todas as colunas e mostra o estado vazio", async () => {
    render(<DataTable {...base} searchable empty="Nada por aqui." />);
    await userEvent.type(screen.getByRole("searchbox", { name: "Buscar" }), "ca");
    expect(nomes()).toEqual(["Caneca", "Camiseta"]);
    await userEvent.type(screen.getByRole("searchbox", { name: "Buscar" }), "zzz");
    expect(screen.getByText("Nada por aqui.")).toBeTruthy();
  });

  it("pagina no cliente e mostra o intervalo", async () => {
    render(<DataTable {...base} pageSize={2} />);
    expect(nomes()).toEqual(["Caneca", "Agenda"]);
    expect(screen.getByText("1–2 de 5")).toBeTruthy();
    await userEvent.click(screen.getByRole("button", { name: "Página 3" }));
    expect(nomes()).toEqual(["Adesivo"]);
    expect(screen.getByText("5–5 de 5")).toBeTruthy();
  });

  it("seleciona linhas e entrega as selecionadas às ações em lote", async () => {
    const acao = vi.fn();
    render(
      <DataTable
        {...base}
        selectable
        bulkActions={(rows) => (
          <button type="button" onClick={() => acao(rows.map((r) => r.id))}>
            Arquivar
          </button>
        )}
      />,
    );
    const checks = screen.getAllByRole("checkbox", { name: "Selecionar linha" });
    await userEvent.click(checks[0] as HTMLElement);
    await userEvent.click(checks[2] as HTMLElement);
    expect(screen.getByText("2 linhas selecionadas")).toBeTruthy();
    await userEvent.click(screen.getByRole("button", { name: "Arquivar" }));
    expect(acao).toHaveBeenCalledWith(["a", "c"]);

    await userEvent.click(screen.getByRole("checkbox", { name: "Selecionar todas as linhas da página" }));
    expect(screen.getByText("5 linhas selecionadas")).toBeTruthy();
  });

  it("no modo servidor não processa os dados: só avisa busca, ordenação e página", async () => {
    const onSearchChange = vi.fn();
    const onSortingChange = vi.fn();
    const onPaginationChange = vi.fn();
    render(
      <DataTable
        {...base}
        manual
        searchable
        rowCount={50}
        pagination={{ pageIndex: 0, pageSize: 5 }}
        onSearchChange={onSearchChange}
        onSortingChange={onSortingChange}
        onPaginationChange={onPaginationChange}
      />,
    );
    expect(screen.getByText("1–5 de 50")).toBeTruthy();
    await userEvent.click(screen.getByRole("button", { name: /Produto/ }));
    expect(onSortingChange).toHaveBeenCalledWith([{ id: "nome", desc: false }]);
    expect(nomes()).toEqual(["Caneca", "Agenda", "Bíblia", "Camiseta", "Adesivo"]); // a ordem só muda quando o servidor responder

    await userEvent.click(screen.getByRole("button", { name: "Próxima página" }));
    expect(onPaginationChange).toHaveBeenLastCalledWith({ pageIndex: 1, pageSize: 5 });

    await userEvent.type(screen.getByRole("searchbox"), "x");
    expect(onSearchChange).toHaveBeenLastCalledWith("x");
  });

  it("mostra erro no lugar das linhas e some com o rodapé", () => {
    render(<DataTable {...base} error="Falha ao carregar." />);
    expect(screen.getByRole("alert").textContent).toBe("Falha ao carregar.");
    expect(screen.queryByRole("navigation")).toBeNull();
  });

  it("marca a tabela como ocupada enquanto carrega", () => {
    render(<DataTable {...base} data={[]} loading />);
    expect(screen.getByRole("table").getAttribute("aria-busy")).toBe("true");
    expect(screen.getByText("Carregando")).toBeTruthy();
  });

  it("não tem violação de acessibilidade", async () => {
    const { container } = render(<DataTable {...base} searchable selectable pageSize={2} />);
    await expectNoA11yViolations(container);
  });
});
