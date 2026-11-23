import type { Meta, StoryObj } from "@storybook/react-vite";
import { CircularProgress, Progress } from "./progress";

const meta = {
  title: "Fundamentais/Progress",
  component: Progress,
  args: { label: "Enviando arquivo", value: 40, showValue: true },
  argTypes: { value: { control: { type: "range", min: 0, max: 100 } } },
  decorators: [(Story) => <div style={{ maxWidth: 360 }}>{Story()}</div>],
} satisfies Meta<typeof Progress>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Padrao: Story = {};

/** Sem `value`, o prazo é desconhecido. */
export const Indeterminado: Story = { args: { value: undefined, label: "Processando" } };

/** Sem rótulo visível, o nome vem de aria-label. */
export const SemRotulo: Story = { args: { label: undefined, showValue: false, "aria-label": "Envio do arquivo" } };

export const ValorFormatado: Story = {
  args: { label: "Etapas concluídas", value: 3, max: 5, formatValue: (value, max) => `${value} de ${max}` },
};

export const Circular: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
      <CircularProgress value={25} size="sm" aria-label="Uso de disco" />
      <CircularProgress value={60} showValue aria-label="Uso de memória" />
      <CircularProgress value={85} size="lg" showValue aria-label="Meta do mês" />
    </div>
  ),
};

export const CircularIndeterminado: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
      <CircularProgress size="sm" aria-label="Carregando" />
      <CircularProgress aria-label="Carregando" />
      <CircularProgress size="lg" aria-label="Carregando" />
    </div>
  ),
};
