import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "./badge";

const meta = {
  title: "Fundamentais/Badge",
  component: Badge,
  args: { children: "Novo" },
  argTypes: {
    variant: { control: "select", options: ["neutral", "primary", "success", "warning", "error", "info"] },
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Padrao: Story = {};

export const Variantes: Story = {
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
      <Badge>Rascunho</Badge>
      <Badge variant="primary">12</Badge>
      <Badge variant="success">Pago</Badge>
      <Badge variant="warning">Pendente</Badge>
      <Badge variant="error">Vencido</Badge>
      <Badge variant="info">Em análise</Badge>
    </div>
  ),
};

export const ComPonto: Story = {
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
      <Badge dot variant="success">
        Online
      </Badge>
      <Badge dot variant="warning">
        Ausente
      </Badge>
      <Badge dot>Offline</Badge>
    </div>
  ),
};
