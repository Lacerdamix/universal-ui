import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Field } from "../field/field";
import { NumberInput } from "./number-input";

const meta = {
  title: "Formulários/NumberInput",
  component: NumberInput,
  args: { "aria-label": "Quantidade", defaultValue: 1 },
  decorators: [(Story) => <div style={{ maxWidth: 220 }}>{Story()}</div>],
} satisfies Meta<typeof NumberInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Padrao: Story = {};
export const MinimoMaximoEPasso: Story = { args: { min: 0, max: 100, step: 10, defaultValue: 50 } };
export const Decimal: Story = { args: { "aria-label": "Preço", defaultValue: 1234.5, step: 0.5, locale: "pt-BR", format: { minimumFractionDigits: 2 } } };
export const Invalido: Story = { args: { invalid: true, defaultValue: 0 } };
export const Desabilitado: Story = { args: { disabled: true } };
export const SomenteLeitura: Story = { args: { readOnly: true } };

export const Tamanhos: Story = {
  render: (args) => (
    <div style={{ display: "grid", gap: 12 }}>
      <NumberInput {...args} size="sm" />
      <NumberInput {...args} size="md" />
      <NumberInput {...args} size="lg" />
    </div>
  ),
};

export const Controlado: Story = {
  render: (args) => {
    const [valor, setValor] = useState<number | null>(3);
    return (
      <Field label="Quantidade" description={`Valor atual: ${valor ?? "vazio"}`} error={valor === null ? "Informe a quantidade." : undefined}>
        <NumberInput {...args} aria-label={undefined} defaultValue={undefined} value={valor} onValueChange={setValor} min={1} max={10} />
      </Field>
    );
  },
};
