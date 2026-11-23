import type { Meta, StoryObj } from "@storybook/react-vite";
import { Sparkline } from "./sparkline";

const meta = {
  title: "Dashboards/Sparkline",
  component: Sparkline,
  args: { data: [12, 18, 14, 22, 19, 27, 31], label: "Visitantes dos últimos 7 dias, em alta: de 12 para 31" },
  decorators: [(Story) => <div style={{ width: 160 }}>{Story()}</div>],
} satisfies Meta<typeof Sparkline>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Padrao: Story = {};

export const ComArea: Story = { args: { area: true } };

/** A cor vem de `color`; a altura, de `--uui-sparkline-height`. */
export const CorEAltura: Story = {
  args: { area: true, data: [30, 28, 29, 22, 24, 17, 15], label: "Cancelamentos dos últimos 7 dias, em queda: de 30 para 15" },
  render: (args) => <Sparkline {...args} style={{ color: "var(--uui-success)", ["--uui-sparkline-height" as string]: "4rem" }} />,
};

export const SerieConstante: Story = { args: { data: [5, 5, 5, 5], label: "Estoque estável em 5 unidades" } };

export const SemDados: Story = { args: { data: [], label: "Sem dados no período" } };
