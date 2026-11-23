import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Button } from "../button/button";
import { Stepper } from "./stepper";

const steps = [
  { label: "Dados pessoais", description: "Nome e contato" },
  { label: "Endereço" },
  { label: "Ministério", description: "Onde quer servir" },
  { label: "Revisão" },
];

const meta = {
  title: "Navegação/Stepper",
  component: Stepper,
  args: { steps, current: 1 },
  argTypes: { orientation: { control: "inline-radio", options: ["horizontal", "vertical"] } },
} satisfies Meta<typeof Stepper>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Padrao: Story = {};

export const Vertical: Story = { args: { orientation: "vertical" } };

export const TudoConcluido: Story = { args: { current: steps.length } };

/** Em 360px só a etapa atual mostra o rótulo. */
export const Celular: Story = { decorators: [(Story) => <div style={{ width: 328 }}>{Story()}</div>] };

/** Com `onStepClick`, as etapas concluídas viram botões para voltar. */
export const Navegavel: Story = {
  render: (args) => {
    const [current, setCurrent] = useState(2);
    return (
      <div style={{ display: "grid", gap: 24 }}>
        <Stepper {...args} current={current} onStepClick={setCurrent} />
        <div style={{ display: "flex", gap: 12 }}>
          <Button variant="outline" disabled={current === 0} onClick={() => setCurrent(current - 1)}>
            Voltar
          </Button>
          <Button disabled={current >= steps.length} onClick={() => setCurrent(current + 1)}>
            Avançar
          </Button>
        </div>
      </div>
    );
  },
};
