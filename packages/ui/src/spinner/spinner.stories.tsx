import type { Meta, StoryObj } from "@storybook/react-vite";
import { Spinner } from "./spinner";

const meta = {
  title: "Fundamentais/Spinner",
  component: Spinner,
  argTypes: { size: { control: "inline-radio", options: ["sm", "md", "lg"] } },
} satisfies Meta<typeof Spinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Padrao: Story = {};

export const Tamanhos: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
      <Spinner size="sm" />
      <Spinner size="md" />
      <Spinner size="lg" />
    </div>
  ),
};

export const RotuloProprio: Story = { args: { label: "Enviando arquivo" } };

/** Com texto visível ao lado, o spinner fica escondido do leitor de tela para não repetir. */
export const ComTextoVisivel: Story = {
  render: () => (
    <p style={{ display: "flex", gap: 8, alignItems: "center", margin: 0 }}>
      <Spinner size="sm" aria-hidden="true" />
      Sincronizando pedidos
    </p>
  ),
};

/** Herda a cor do texto em volta. */
export const CorHerdada: Story = {
  render: () => (
    <span style={{ color: "var(--uui-info)" }}>
      <Spinner style={{ color: "inherit" }} />
    </span>
  ),
};
