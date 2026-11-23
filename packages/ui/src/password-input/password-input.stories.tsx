import type { Meta, StoryObj } from "@storybook/react-vite";
import { Field } from "../field/field";
import { PasswordInput } from "./password-input";

const meta = {
  title: "Formulários/PasswordInput",
  component: PasswordInput,
  args: { "aria-label": "Senha", autoComplete: "current-password" },
  decorators: [(Story) => <div style={{ maxWidth: 360 }}>{Story()}</div>],
} satisfies Meta<typeof PasswordInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Padrao: Story = {};
export const ComValor: Story = { args: { defaultValue: "segredo-123" } };
export const Invalido: Story = { args: { invalid: true, defaultValue: "123" } };
export const Desabilitado: Story = { args: { disabled: true, defaultValue: "segredo-123" } };
export const SomenteLeitura: Story = { args: { readOnly: true, defaultValue: "segredo-123" } };

export const Tamanhos: Story = {
  render: (args) => (
    <div style={{ display: "grid", gap: 12 }}>
      <PasswordInput {...args} size="sm" />
      <PasswordInput {...args} size="md" />
      <PasswordInput {...args} size="lg" />
    </div>
  ),
};

export const NoField: Story = {
  render: (args) => (
    <Field label="Nova senha" description="Pelo menos 8 caracteres." required>
      <PasswordInput {...args} aria-label={undefined} autoComplete="new-password" />
    </Field>
  ),
};
