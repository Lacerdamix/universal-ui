import type { Meta, StoryObj } from "@storybook/react-vite";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./table";

const pedidos = [
  { id: "1042", cliente: "Ana Souza", status: "Pago", total: "R$ 189,90" },
  { id: "1043", cliente: "Bruno Lima", status: "Aguardando", total: "R$ 54,00" },
  { id: "1044", cliente: "Carla Dias", status: "Enviado", total: "R$ 1.240,00" },
  { id: "1045", cliente: "Diego Alves", status: "Pago", total: "R$ 310,50" },
];

const meta = {
  title: "Tabelas/Table",
  component: Table,
  args: { label: "Pedidos" },
  render: (args) => (
    <Table {...args}>
      <TableHeader>
        <TableRow>
          <TableHead>Pedido</TableHead>
          <TableHead>Cliente</TableHead>
          <TableHead>Status</TableHead>
          <TableHead align="end">Total</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {pedidos.map((p) => (
          <TableRow key={p.id}>
            <TableCell>#{p.id}</TableCell>
            <TableCell>{p.cliente}</TableCell>
            <TableCell>{p.status}</TableCell>
            <TableCell align="end">{p.total}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
} satisfies Meta<typeof Table>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Padrao: Story = {};
export const Zebrada: Story = { args: { striped: true } };
/** Em tela estreita a tabela rola na horizontal; a página não. Teste no viewport de celular. */
export const CabecalhoFixo: Story = { args: { stickyHeader: true, wrapperProps: { style: { maxHeight: 160 } } } };
