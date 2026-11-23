import type { Meta, StoryObj } from "@storybook/react-vite";
import { useEffect, useState } from "react";
import { Button } from "../button/button";
import { DataTable, type DataTableColumn, type PaginationState, type SortingState } from "./data-table";

interface Pessoa {
  id: string;
  nome: string;
  equipe: string;
  escalas: number;
}

const equipes = ["Recepção", "Louvor", "Mídia", "Kids", "Intercessão"];
const nomes = ["Ana", "Bruno", "Carla", "Diego", "Elisa", "Fábio", "Gabi", "Hugo", "Íris", "João", "Karen", "Léo"];
const pessoas: Pessoa[] = Array.from({ length: 47 }, (_, i) => ({
  id: String(i + 1),
  nome: `${nomes[i % nomes.length]} ${["Souza", "Lima", "Dias", "Alves"][i % 4]}`,
  equipe: equipes[i % equipes.length] ?? "",
  escalas: (i * 7) % 13,
}));

const columns: Array<DataTableColumn<Pessoa>> = [
  { id: "nome", header: "Nome", accessor: (p) => p.nome, sortable: true },
  { id: "equipe", header: "Equipe", accessor: (p) => p.equipe, sortable: true },
  { id: "escalas", header: "Escalas no mês", accessor: (p) => p.escalas, sortable: true, align: "end" },
];

const meta = {
  title: "Tabelas/DataTable",
  component: DataTable<Pessoa>,
  args: { label: "Voluntários", data: pessoas, columns, getRowId: (p) => p.id },
} satisfies Meta<typeof DataTable<Pessoa>>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Padrao: Story = {};
export const ComBusca: Story = { args: { searchable: true } };
export const TamanhoDaPagina: Story = { args: { pageSizeOptions: [5, 10, 25], pageSize: 5 } };

export const SelecaoEAcoesEmLote: Story = {
  args: {
    selectable: true,
    searchable: true,
    bulkActions: (rows) => (
      <Button size="sm" variant="outline" onClick={() => alert(rows.map((r) => r.nome).join(", "))}>
        Enviar aviso
      </Button>
    ),
    toolbar: <Button size="sm">Novo voluntário</Button>,
  },
};

export const Carregando: Story = { args: { data: [], loading: true } };
export const Vazio: Story = { args: { data: [], empty: "Nenhum voluntário cadastrado ainda." } };
export const ComErro: Story = {
  args: {
    data: [],
    error: (
      <>
        Não foi possível carregar os voluntários.{" "}
        <Button size="sm" variant="outline">
          Tentar de novo
        </Button>
      </>
    ),
  },
};

/** Simula uma API: quem busca, ordena e pagina é o "servidor". A tabela só avisa o que mudou. */
function fakeApi(search: string, sorting: SortingState, pagination: PaginationState) {
  let rows = pessoas.filter((p) => p.nome.toLowerCase().includes(search.toLowerCase()));
  const sort = sorting[0];
  if (sort) {
    const key = sort.id as keyof Pessoa;
    rows = [...rows].sort((a, b) => (a[key] > b[key] ? 1 : a[key] < b[key] ? -1 : 0) * (sort.desc ? -1 : 1));
  }
  const start = pagination.pageIndex * pagination.pageSize;
  return new Promise<{ rows: Pessoa[]; rowCount: number }>((resolve) =>
    setTimeout(() => resolve({ rows: rows.slice(start, start + pagination.pageSize), rowCount: rows.length }), 400),
  );
}

export const ModoServidor: Story = {
  render: (args) => {
    const [search, setSearch] = useState("");
    const [sorting, setSorting] = useState<SortingState>([]);
    const [pagination, setPagination] = useState<PaginationState>({ pageIndex: 0, pageSize: 10 });
    const [result, setResult] = useState<{ rows: Pessoa[]; rowCount: number }>({ rows: [], rowCount: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
      let current = true;
      setLoading(true);
      fakeApi(search, sorting, pagination).then((r) => {
        if (!current) return;
        setResult(r);
        setLoading(false);
      });
      return () => {
        current = false;
      };
    }, [search, sorting, pagination]);

    return (
      <DataTable
        {...args}
        manual
        searchable
        data={result.rows}
        rowCount={result.rowCount}
        loading={loading}
        search={search}
        onSearchChange={setSearch}
        sorting={sorting}
        onSortingChange={setSorting}
        pagination={pagination}
        onPaginationChange={setPagination}
      />
    );
  },
};
