import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Field } from "../field/field";
import { Checkbox } from "./checkbox";

const meta = {
  title: "Formulários/Checkbox",
  component: Checkbox,
  args: { children: "Aceito os termos de uso" },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Padrao: Story = {};
export const Marcado: Story = { args: { defaultChecked: true } };
export const ComDescricao: Story = { args: { children: "Receber novidades", description: "No máximo um e-mail por semana." } };
export const Invalido: Story = { args: { invalid: true } };
export const Desabilitado: Story = {
  render: (args) => (
    <div style={{ display: "grid", gap: 8 }}>
      <Checkbox {...args} disabled />
      <Checkbox {...args} disabled defaultChecked />
    </div>
  ),
};

const itens = ["Financeiro", "Estoque", "Vendas"];

/** O estado misto é da aplicação: aqui ele aparece quando só parte dos itens está marcada. */
export const Indeterminado: Story = {
  render: () => {
    const [marcados, setMarcados] = useState<string[]>(["Estoque"]);
    const todos = marcados.length === itens.length;
    return (
      <div style={{ display: "grid", gap: 8 }}>
        <Checkbox checked={todos} indeterminate={marcados.length > 0 && !todos} onChange={() => setMarcados(todos ? [] : itens)}>
          Todos os módulos
        </Checkbox>
        <div style={{ display: "grid", gap: 8, paddingLeft: 28 }}>
          {itens.map((item) => (
            <Checkbox
              key={item}
              checked={marcados.includes(item)}
              onChange={(e) => setMarcados(e.target.checked ? [...marcados, item] : marcados.filter((m) => m !== item))}
            >
              {item}
            </Checkbox>
          ))}
        </div>
      </div>
    );
  },
};

export const NoField: Story = {
  render: () => (
    <Field label="Termos de uso" error="Aceite os termos para continuar.">
      <Checkbox>Li e aceito</Checkbox>
    </Field>
  ),
};
