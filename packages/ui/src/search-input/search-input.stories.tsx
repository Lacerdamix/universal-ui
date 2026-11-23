import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Field } from "../field/field";
import { SearchInput } from "./search-input";

const meta = {
  title: "Formulários/SearchInput",
  component: SearchInput,
  args: { "aria-label": "Buscar clientes", placeholder: "Buscar clientes" },
  decorators: [(Story) => <div style={{ maxWidth: 360 }}>{Story()}</div>],
} satisfies Meta<typeof SearchInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Padrao: Story = {};
export const ComTexto: Story = { args: { defaultValue: "Ana Souza" } };
export const Invalido: Story = { args: { invalid: true, defaultValue: "a" } };
export const Desabilitado: Story = { args: { disabled: true, defaultValue: "Ana Souza" } };
export const SomenteLeitura: Story = { args: { readOnly: true, defaultValue: "Ana Souza" } };

export const Tamanhos: Story = {
  render: (args) => (
    <div style={{ display: "grid", gap: 12 }}>
      <SearchInput {...args} size="sm" />
      <SearchInput {...args} size="md" />
      <SearchInput {...args} size="lg" />
    </div>
  ),
};

const nomes = ["Ana Souza", "Bruno Lima", "Carla Dias", "Daniel Rocha"];

/** O componente só devolve o texto; quem filtra é a aplicação. */
export const Controlado: Story = {
  render: (args) => {
    const [texto, setTexto] = useState("");
    const achados = nomes.filter((n) => n.toLowerCase().includes(texto.toLowerCase()));
    return (
      <div style={{ display: "grid", gap: 12 }}>
        <SearchInput {...args} value={texto} onChange={(e) => setTexto(e.target.value)} />
        <ul>
          {achados.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      </div>
    );
  },
};

export const NoField: Story = {
  render: (args) => (
    <Field label="Buscar pedido" description="Número do pedido ou nome do cliente.">
      <SearchInput {...args} aria-label={undefined} placeholder={undefined} />
    </Field>
  ),
};
