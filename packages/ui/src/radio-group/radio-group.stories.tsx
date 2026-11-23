import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Radio, RadioGroup } from "./radio-group";

const opcoes = (
  <>
    <Radio value="basico">Básico</Radio>
    <Radio value="pro" description="Inclui relatórios e exportação.">
      Pro
    </Radio>
    <Radio value="equipe">Equipe</Radio>
  </>
);

const meta = {
  title: "Formulários/RadioGroup",
  component: RadioGroup,
  args: { legend: "Plano", defaultValue: "basico", children: opcoes },
  argTypes: { orientation: { control: "inline-radio", options: ["vertical", "horizontal"] } },
} satisfies Meta<typeof RadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Padrao: Story = {};
export const Horizontal: Story = { args: { orientation: "horizontal" } };
export const ComAjuda: Story = { args: { description: "Você pode mudar de plano quando quiser.", required: true } };
export const ComErro: Story = { args: { defaultValue: undefined, error: "Escolha um plano." } };
export const Desabilitado: Story = { args: { disabled: true } };

export const Controlado: Story = {
  render: (args) => {
    const [plano, setPlano] = useState("pro");
    return (
      <div style={{ display: "grid", gap: 12 }}>
        <RadioGroup {...args} defaultValue={undefined} value={plano} onValueChange={setPlano} />
        <output>Escolhido: {plano}</output>
      </div>
    );
  },
};
