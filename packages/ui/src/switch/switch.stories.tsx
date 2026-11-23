import type { Meta, StoryObj } from "@storybook/react-vite";
import { Field } from "../field/field";
import { Switch } from "./switch";

const meta = {
  title: "Formulários/Switch",
  component: Switch,
  args: { children: "Receber notificações" },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Padrao: Story = {};
export const Ligado: Story = { args: { defaultChecked: true } };
export const ComDescricao: Story = { args: { description: "Avisamos a cada novo pedido." } };
export const Invalido: Story = { args: { invalid: true } };
export const Desabilitado: Story = {
  render: (args) => (
    <div style={{ display: "grid", gap: 8 }}>
      <Switch {...args} disabled />
      <Switch {...args} disabled defaultChecked />
    </div>
  ),
};

/** Sem children, o nome vem do Field. */
export const NoField: Story = {
  render: () => (
    <Field label="Modo de manutenção" description="Bloqueia o acesso de quem não é administrador.">
      <Switch />
    </Field>
  ),
};
