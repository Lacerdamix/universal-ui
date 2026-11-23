import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Field } from "../field/field";
import { Slider } from "./slider";

const meta = {
  title: "Formulários/Slider",
  component: Slider,
  args: { "aria-label": "Volume", defaultValue: 40 },
  decorators: [(Story) => <div style={{ maxWidth: 360 }}>{Story()}</div>],
} satisfies Meta<typeof Slider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Padrao: Story = {};
export const ComValor: Story = { args: { showValue: true, format: { style: "unit", unit: "percent" } } };
export const ComPasso: Story = { args: { step: 10, showValue: true } };
export const Intervalo: Story = { args: { "aria-label": "Faixa de idade", defaultValue: [18, 45], showValue: true } };
export const Invalido: Story = { args: { invalid: true, defaultValue: 90 } };
export const Desabilitado: Story = { args: { disabled: true, showValue: true } };

/** Intervalo de preço dentro de um Field: o label nomeia o grupo e cada polegar diz se é o mínimo ou o máximo. */
export const FaixaDePreco: Story = {
  render: () => {
    const [faixa, setFaixa] = useState<readonly number[]>([200, 800]);
    return (
      <Field label="Faixa de preço" description={`De R$ ${faixa[0]} a R$ ${faixa[1]}`}>
        <Slider
          value={faixa}
          onValueChange={setFaixa}
          min={0}
          max={1000}
          step={50}
          minStepsBetweenValues={1}
          showValue
          locale="pt-BR"
          format={{ style: "currency", currency: "BRL", maximumFractionDigits: 0 }}
        />
      </Field>
    );
  },
};
