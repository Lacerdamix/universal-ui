import type { Meta, StoryObj } from "@storybook/react-vite";
import { Input } from "./input";

const meta = {
  title: "Formulários/Input",
  component: Input,
  args: { "aria-label": "Nome", placeholder: "Digite aqui" },
  decorators: [(Story) => <div style={{ maxWidth: 360 }}>{Story()}</div>],
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Padrao: Story = {};
export const Invalido: Story = { args: { invalid: true, defaultValue: "valor errado" } };
export const Desabilitado: Story = { args: { disabled: true, defaultValue: "Não editável" } };
export const SomenteLeitura: Story = { args: { readOnly: true, defaultValue: "Somente leitura" } };

export const Tamanhos: Story = {
  render: (args) => (
    <div style={{ display: "grid", gap: 12 }}>
      <Input {...args} size="sm" placeholder="Pequeno" />
      <Input {...args} size="md" placeholder="Médio" />
      <Input {...args} size="lg" placeholder="Grande" />
    </div>
  ),
};
