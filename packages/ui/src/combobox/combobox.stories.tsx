import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Field } from "../field/field";
import { Combobox, type ComboboxOption, type ComboboxSingleProps } from "./combobox";

const estados: ComboboxOption[] = [
  { value: "ac", label: "Acre" },
  { value: "ba", label: "Bahia" },
  { value: "ce", label: "Ceará" },
  { value: "df", label: "Distrito Federal" },
  { value: "es", label: "Espírito Santo" },
  { value: "go", label: "Goiás" },
  { value: "mg", label: "Minas Gerais" },
  { value: "pr", label: "Paraná" },
  { value: "rj", label: "Rio de Janeiro" },
  { value: "rs", label: "Rio Grande do Sul" },
  { value: "sc", label: "Santa Catarina" },
  { value: "sp", label: "São Paulo" },
  { value: "to", label: "Tocantins", disabled: true },
];

// As props são uma união (seleção única ou múltipla); os controles do Storybook seguem a versão de seleção única.
const meta = {
  title: "Formulários/Combobox",
  component: Combobox,
  args: { "aria-label": "Estado", options: estados, placeholder: "Busque um estado" },
  decorators: [(Story) => <div style={{ maxWidth: 360, minHeight: 320 }}>{Story()}</div>],
} satisfies Meta<ComboboxSingleProps>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Padrao: Story = {};
export const ComValor: Story = { args: { defaultValue: "sp" } };
export const Invalido: Story = { args: { invalid: true } };
export const Desabilitado: Story = { args: { disabled: true, defaultValue: "rj" } };
export const SomenteLeitura: Story = { args: { readOnly: true, defaultValue: "rj" } };
export const ListaVazia: Story = { args: { options: [], emptyText: "Nenhum estado cadastrado." } };

export const Tamanhos: Story = {
  render: (args) => (
    <div style={{ display: "grid", gap: 12 }}>
      <Combobox {...args} size="sm" />
      <Combobox {...args} size="md" />
      <Combobox {...args} size="lg" />
    </div>
  ),
};

/** Seleção múltipla: cada escolha vira um chip. Backspace no campo vazio remove o último. */
export const Multiplo: Story = {
  render: () => <Combobox multiple aria-label="Estados atendidos" options={estados} defaultValue={["sp", "rj"]} placeholder="Busque um estado" />,
};

export const MultiploNoField: Story = {
  render: () => {
    const [ufs, setUfs] = useState<string[]>(["mg"]);
    return (
      <Field label="Estados atendidos" description={`${ufs.length} escolhido(s)`} error={ufs.length === 0 ? "Escolha pelo menos um estado." : undefined}>
        <Combobox multiple options={estados} value={ufs} onValueChange={setUfs} placeholder="Busque um estado" />
      </Field>
    );
  },
};

export const NoField: Story = {
  render: (args) => {
    const [uf, setUf] = useState<string | null>(null);
    return (
      <Field label="Estado" required description={uf ? `Sigla: ${uf.toUpperCase()}` : "Digite para filtrar."}>
        <Combobox {...args} aria-label={undefined} value={uf} onValueChange={setUf} defaultValue={undefined} />
      </Field>
    );
  },
};
