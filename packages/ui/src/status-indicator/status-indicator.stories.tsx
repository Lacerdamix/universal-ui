import type { Meta, StoryObj } from "@storybook/react-vite";
import { StatusIndicator } from "./status-indicator";

const meta = {
  title: "Fundamentais/StatusIndicator",
  component: StatusIndicator,
  args: { status: "active" },
  argTypes: { status: { control: "inline-radio", options: ["active", "pending", "inactive", "error"] } },
} satisfies Meta<typeof StatusIndicator>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Sem texto, usa o nome padrão do estado. */
export const Padrao: Story = {};

/** Cada estado tem uma forma própria, além da cor. */
export const Estados: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 8 }}>
      <StatusIndicator status="active" />
      <StatusIndicator status="pending" />
      <StatusIndicator status="inactive" />
      <StatusIndicator status="error" />
    </div>
  ),
};

export const TextoProprio: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 8 }}>
      <StatusIndicator status="active">Publicado</StatusIndicator>
      <StatusIndicator status="pending">Aguardando aprovação</StatusIndicator>
      <StatusIndicator status="inactive">Arquivado</StatusIndicator>
      <StatusIndicator status="error">Falha na sincronização</StatusIndicator>
    </div>
  ),
};
