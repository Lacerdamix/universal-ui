import type { Meta, StoryObj } from "@storybook/react-vite";
import { Separator } from "./separator";

const meta = {
  title: "Fundamentais/Separator",
  component: Separator,
  argTypes: { orientation: { control: "inline-radio", options: ["horizontal", "vertical"] } },
  decorators: [(Story) => <div style={{ maxWidth: 360 }}>{Story()}</div>],
} satisfies Meta<typeof Separator>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Padrao: Story = {
  render: (args) => (
    <div style={{ display: "grid", gap: 12 }}>
      <span>Dados pessoais</span>
      <Separator {...args} />
      <span>Endereço</span>
    </div>
  ),
};

export const ComRotulo: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 12 }}>
      <span>Entrar com e-mail</span>
      <Separator label="ou" />
      <span>Entrar com conta da empresa</span>
    </div>
  ),
};

/** O vertical estica até a altura do pai flex. */
export const Vertical: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 12, alignItems: "center", height: 24 }}>
      <span>Editar</span>
      <Separator orientation="vertical" />
      <span>Duplicar</span>
      <Separator orientation="vertical" />
      <span>Arquivar</span>
    </div>
  ),
};

export const VerticalComRotulo: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 16, height: 120 }}>
      <span>Coluna A</span>
      <Separator orientation="vertical" label="ou" />
      <span>Coluna B</span>
    </div>
  ),
};
