"use client";

import {
  type ColumnDef,
  columnFilteringFeature,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  filterFn_includesString,
  globalFilteringFeature,
  type PaginationState,
  type RowData,
  type RowSelectionState,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  type SortingState,
  sortFn_alphanumeric,
  sortFn_basic,
  sortFn_datetime,
  sortFn_text,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";
import { type ReactNode, useMemo } from "react";
import { Input } from "../input/input";
import { Pagination } from "../pagination/pagination";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../table/table";
import { cn } from "../utils/cn";
import { useControlled } from "../utils/use-controlled";

// Features fixas no escopo do módulo: o TanStack Table v9 exige referências estáveis.
const features = tableFeatures({
  columnFilteringFeature,
  globalFilteringFeature,
  rowSortingFeature,
  rowPaginationFeature,
  rowSelectionFeature,
  filteredRowModel: createFilteredRowModel(),
  sortedRowModel: createSortedRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  filterFns: { includesString: filterFn_includesString },
  sortFns: { alphanumeric: sortFn_alphanumeric, basic: sortFn_basic, datetime: sortFn_datetime, text: sortFn_text },
});

export type { PaginationState, RowSelectionState, SortingState };

const checkCell = "w-[1%] pe-0 [&_input]:m-0 [&_input]:block [&_input]:size-4 [&_input]:cursor-pointer [&_input]:accent-uui-primary";
// A direção ativa mostra só a seta dela: não depende só de cor.
const sortButton = cn(
  "group/sort m-0 inline-flex cursor-pointer items-center gap-1 rounded-uui-sm border-0 bg-transparent p-0 font-[inherit] tracking-[inherit] text-inherit",
  "hover:text-uui-foreground data-sorted:text-uui-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-uui-ring",
  "[&_svg]:size-3.5 [&_svg]:opacity-50 data-sorted:[&_svg]:opacity-100",
);
const stateCell = "py-10 text-center text-uui-muted-foreground";

export interface DataTableColumn<T extends RowData> {
  id: string;
  header: ReactNode;
  /** Valor da coluna: usado para ordenar, buscar e como célula padrão. Sem ele a coluna é só de exibição. */
  accessor?: (row: T) => string | number | boolean | Date | null | undefined;
  /** Conteúdo da célula. Padrão: o valor do `accessor` como texto. */
  cell?: (row: T) => ReactNode;
  sortable?: boolean;
  /** Tire a coluna da busca com `false`. */
  searchable?: boolean;
  /** `end` para números e valores. */
  align?: "start" | "end";
}

export interface DataTableLabels {
  search: string;
  empty: string;
  loading: string;
  selectAll: string;
  selectRow: string;
  rowsPerPage: string;
  range: (from: number, to: number, total: number) => string;
  selected: (count: number) => string;
  sortAscending: string;
  sortDescending: string;
}

const defaultLabels: DataTableLabels = {
  search: "Buscar",
  empty: "Nenhum registro encontrado.",
  loading: "Carregando",
  selectAll: "Selecionar todas as linhas da página",
  selectRow: "Selecionar linha",
  rowsPerPage: "Linhas por página",
  range: (from, to, total) => `${from}–${to} de ${total}`,
  selected: (count) => (count === 1 ? "1 linha selecionada" : `${count} linhas selecionadas`),
  sortAscending: "ordem crescente",
  sortDescending: "ordem decrescente",
};

export interface DataTableProps<T extends RowData> {
  /** Assunto da tabela para leitor de tela: "Pedidos", "Voluntários". */
  label: string;
  /** Mantenha a referência estável (estado, memo ou constante): um array novo a cada render recalcula tudo. */
  data: T[];
  /** Defina fora do componente ou com useMemo, pelo mesmo motivo. */
  columns: Array<DataTableColumn<T>>;
  getRowId?: (row: T) => string;

  /** Mostra o campo de busca. */
  searchable?: boolean;
  search?: string;
  onSearchChange?: (search: string) => void;

  sorting?: SortingState;
  onSortingChange?: (sorting: SortingState) => void;

  /** Linhas por página no modo não controlado. Padrão 10. */
  pageSize?: number;
  pageSizeOptions?: number[];
  pagination?: PaginationState;
  onPaginationChange?: (pagination: PaginationState) => void;

  /**
   * Modo servidor: `data` já vem buscada, ordenada e paginada pela API. A tabela só mostra e avisa as
   * mudanças por `onSearchChange`, `onSortingChange` e `onPaginationChange`. Exige `rowCount`.
   */
  manual?: boolean;
  /** Total de registros no servidor (modo `manual`). */
  rowCount?: number;

  /** Mostra a coluna de seleção. */
  selectable?: boolean;
  selection?: RowSelectionState;
  onSelectionChange?: (selection: RowSelectionState) => void;
  /** Ações em lote, mostradas quando há linhas selecionadas. Recebe as linhas selecionadas da página atual. */
  bulkActions?: (rows: T[]) => ReactNode;

  loading?: boolean;
  /** Mensagem de erro no lugar das linhas (com um botão de tentar de novo, por exemplo). */
  error?: ReactNode;
  /** Conteúdo do estado vazio. Padrão: "Nenhum registro encontrado." */
  empty?: ReactNode;
  /** Conteúdo extra na barra de ferramentas (filtros, botão de exportar, botão de novo registro). */
  toolbar?: ReactNode;
  labels?: Partial<DataTableLabels>;
  className?: string;
}

/**
 * Tabela de dados com busca, ordenação, paginação, seleção e ações em lote, no cliente ou no servidor.
 * Não busca dados, não conhece API nem permissão: recebe `data` e devolve eventos.
 */
export function DataTable<T extends RowData>({
  label,
  data,
  columns,
  getRowId,
  searchable = false,
  search,
  onSearchChange,
  sorting,
  onSortingChange,
  pageSize = 10,
  pageSizeOptions,
  pagination,
  onPaginationChange,
  manual = false,
  rowCount,
  selectable = false,
  selection,
  onSelectionChange,
  bulkActions,
  loading = false,
  error,
  empty,
  toolbar,
  labels,
  className,
}: DataTableProps<T>) {
  const t = { ...defaultLabels, ...labels };
  const [searchState, setSearch] = useControlled(search, "", onSearchChange);
  const [sortingState, setSorting] = useControlled<SortingState>(sorting, [], onSortingChange);
  const [paginationState, setPagination] = useControlled<PaginationState>(pagination, { pageIndex: 0, pageSize }, onPaginationChange);
  const [selectionState, setSelection] = useControlled<RowSelectionState>(selection, {}, onSelectionChange);

  const columnDefs = useMemo<Array<ColumnDef<typeof features, T>>>(
    () =>
      columns.map((column) => ({
        id: column.id,
        ...(column.accessor ? { accessorFn: column.accessor } : {}),
        header: () => column.header,
        cell: (context) => (column.cell ? column.cell(context.row.original) : String(context.getValue() ?? "")),
        enableSorting: Boolean(column.sortable && column.accessor),
        enableGlobalFilter: Boolean(column.accessor) && column.searchable !== false,
      })),
    [columns],
  );

  const table = useTable({
    features,
    data,
    columns: columnDefs,
    getRowId: getRowId ? (row) => getRowId(row) : undefined,
    state: { globalFilter: searchState, sorting: sortingState, pagination: paginationState, rowSelection: selectionState },
    onGlobalFilterChange: setSearch,
    onSortingChange: setSorting,
    onPaginationChange: setPagination,
    onRowSelectionChange: setSelection,
    globalFilterFn: "includesString",
    enableRowSelection: selectable,
    manualFiltering: manual,
    manualSorting: manual,
    manualPagination: manual,
    rowCount: manual ? rowCount : undefined,
    autoResetPageIndex: !manual,
  });

  const rows = table.getRowModel().rows;
  const total = manual ? (rowCount ?? data.length) : table.getPrePaginatedRowModel().rows.length;
  const pageCount = Math.max(1, Math.ceil(total / paginationState.pageSize));
  const from = total === 0 ? 0 : paginationState.pageIndex * paginationState.pageSize + 1;
  const to = Math.min(total, from + rows.length - 1);
  const selectedRows = rows.filter((row) => row.getIsSelected()).map((row) => row.original);
  const columnCount = columns.length + (selectable ? 1 : 0);

  return (
    <div data-slot="data-table" className={cn("flex flex-col gap-3 font-uui text-sm text-uui-foreground", className)}>
      {(searchable || toolbar || (selectable && selectedRows.length > 0)) && (
        <div data-slot="data-table-toolbar" className="flex flex-wrap items-center gap-3">
          {searchable && (
            <Input
              type="search"
              size="sm"
              className="max-w-80 flex-[1_1_14rem]"
              aria-label={t.search}
              placeholder={t.search}
              value={searchState}
              onChange={(event) => {
                setSearch(event.target.value);
                // No modo servidor o TanStack não reinicia a página sozinho.
                if (manual) setPagination({ ...paginationState, pageIndex: 0 });
              }}
            />
          )}
          {selectable && selectedRows.length > 0 && (
            <div data-slot="data-table-bulk" className="flex flex-wrap items-center gap-3 text-uui-muted-foreground">
              <span aria-live="polite">{t.selected(selectedRows.length)}</span>
              {bulkActions?.(selectedRows)}
            </div>
          )}
          {toolbar && <div className="ms-auto flex flex-wrap items-center gap-2">{toolbar}</div>}
        </div>
      )}

      <Table label={label} aria-busy={loading || undefined}>
        <TableHeader>
          {table.getHeaderGroups().map((group) => (
            <TableRow key={group.id}>
              {selectable && (
                <TableHead className={checkCell}>
                  <input
                    type="checkbox"
                    aria-label={t.selectAll}
                    checked={table.getIsAllPageRowsSelected()}
                    ref={(element) => {
                      if (element) element.indeterminate = table.getIsSomePageRowsSelected() && !table.getIsAllPageRowsSelected();
                    }}
                    onChange={(event) => table.toggleAllPageRowsSelected(event.target.checked)}
                  />
                </TableHead>
              )}
              {group.headers.map((header) => {
                const column = columns.find((c) => c.id === header.column.id);
                const sorted = header.column.getIsSorted();
                return (
                  <TableHead key={header.id} align={column?.align} aria-sort={sorted === "asc" ? "ascending" : sorted === "desc" ? "descending" : undefined}>
                    {header.column.getCanSort() ? (
                      <button type="button" className={sortButton} data-sorted={sorted || undefined} onClick={header.column.getToggleSortingHandler()}>
                        <table.FlexRender header={header} />
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path className="group-data-[sorted=desc]/sort:hidden" d="M8 10l4-4 4 4" />
                          <path className="group-data-[sorted=asc]/sort:hidden" d="M8 14l4 4 4-4" />
                        </svg>
                        {sorted && <span className="sr-only">, {sorted === "asc" ? t.sortAscending : t.sortDescending}</span>}
                      </button>
                    ) : (
                      <table.FlexRender header={header} />
                    )}
                  </TableHead>
                );
              })}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody data-loading={loading ? "" : undefined} className="transition-opacity duration-(--uui-duration) data-loading:opacity-55">
          {error ? (
            <TableRow>
              <TableCell colSpan={columnCount} className={cn(stateCell, "text-uui-error")} role="alert">
                {error}
              </TableCell>
            </TableRow>
          ) : rows.length === 0 ? (
            <TableRow>
              <TableCell colSpan={columnCount} className={stateCell}>
                {loading ? t.loading : (empty ?? t.empty)}
              </TableCell>
            </TableRow>
          ) : (
            rows.map((row) => (
              <TableRow key={row.id} data-selected={row.getIsSelected() ? "" : undefined}>
                {selectable && (
                  <TableCell className={checkCell}>
                    <input type="checkbox" aria-label={t.selectRow} checked={row.getIsSelected()} onChange={row.getToggleSelectedHandler()} />
                  </TableCell>
                )}
                {row.getAllCells().map((cell) => (
                  <TableCell key={cell.id} align={columns.find((c) => c.id === cell.column.id)?.align}>
                    <table.FlexRender cell={cell} />
                  </TableCell>
                ))}
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>

      {!error && total > 0 && (
        <div data-slot="data-table-footer" className="flex flex-wrap items-center justify-between gap-3 text-uui-muted-foreground">
          <span className="tabular-nums" aria-live="polite">
            {t.range(from, to, total)}
          </span>
          {pageSizeOptions && (
            <label className="inline-flex items-center gap-2">
              {t.rowsPerPage}
              <select
                className="h-uui-control-sm rounded-uui-md border border-uui-input bg-uui-surface-elevated px-2 font-uui text-sm text-uui-foreground focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-uui-ring"
                value={paginationState.pageSize}
                onChange={(event) => setPagination({ pageIndex: 0, pageSize: Number(event.target.value) })}
              >
                {pageSizeOptions.map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
            </label>
          )}
          <Pagination
            page={paginationState.pageIndex + 1}
            pageCount={pageCount}
            onPageChange={(page) => setPagination({ ...paginationState, pageIndex: page - 1 })}
          />
        </div>
      )}
    </div>
  );
}
