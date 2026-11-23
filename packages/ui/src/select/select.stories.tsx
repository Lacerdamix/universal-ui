import type { Meta, StoryObj } from "@storybook/react-vite";
import { Field } from "../field/field";
import { Select } from "./select";

const opcoes = (
  <>
    <option value="sp">São Paulo</option>
    <option value="rj">Rio de Janeiro</option>
    <option value="mg">Minas Gerais</option>
    <option value="es">Espírito Santo</option>
  </>
);

const meta = {
  title: "Formulários/Select",
  component: Select,
  args: { "aria-label": "Estado", placeholder: "Escolha um estado", children: opcoes },
  decorators: [(Story) => <div style={{ maxWidth: 360 }}>{Story()}</div>],
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Padrao: Story = {};
export const ComValor: Story = { args: { defaultValue: "rj" } };
export const Invalido: Story = { args: { invalid: true } };
export const Desabilitado: Story = { args: { disabled: true, defaultValue: "sp" } };

export const Agrupado: Story = {
  args: {
    placeholder: "Escolha uma cidade",
    children: (
      <>
        <optgroup label="Sudeste">
          <option value="sao-paulo">São Paulo</option>
          <option value="belo-horizonte">Belo Horizonte</option>
        </optgroup>
        <optgroup label="Sul">
          <option value="curitiba">Curitiba</option>
          <option value="porto-alegre">Porto Alegre</option>
        </optgroup>
      </>
    ),
  },
};

export const Tamanhos: Story = {
  render: (args) => (
    <div style={{ display: "grid", gap: 12 }}>
      <Select {...args} size="sm" />
      <Select {...args} size="md" />
      <Select {...args} size="lg" />
    </div>
  ),
};

export const NoField: Story = {
  render: (args) => (
    <Field label="Estado" required error="Escolha um estado.">
      <Select {...args} aria-label={undefined} />
    </Field>
  ),
};
