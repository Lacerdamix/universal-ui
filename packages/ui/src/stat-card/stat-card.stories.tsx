import type { Meta, StoryObj } from "@storybook/react-vite";
import { Sparkline } from "../sparkline/sparkline";
import { StatCard, TrendIndicator } from "./stat-card";

const meta = {
  title: "Dashboards/StatCard",
  component: StatCard,
  args: {
    label: "Receita do mês",
    value: "R$ 48.920",
    trend: <TrendIndicator value={12.5} />,
    comparison: "em relação a outubro",
  },
  decorators: [(Story) => <div style={{ maxWidth: 280 }}>{Story()}</div>],
} satisfies Meta<typeof StatCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Padrao: Story = {};

export const ComGrafico: Story = {
  args: { chart: <Sparkline data={[31, 35, 33, 40, 38, 45, 49]} label="Receita das últimas 7 semanas, em alta" area /> },
};

/** Queda que é boa notícia: `invert` troca a cor, não a seta. */
export const QuedaBoa: Story = {
  args: { label: "Cancelamentos", value: "18", trend: <TrendIndicator value={-25} invert />, comparison: "em relação a outubro" },
};

export const Carregando: Story = { args: { loading: true } };

export const SoValor: Story = { args: { trend: undefined, comparison: undefined, label: "Voluntários ativos", value: "1.284" } };

export const Variacoes: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 16 }}>
      <TrendIndicator value={8.2} />
      <TrendIndicator value={-3.4} />
      <TrendIndicator value={0} />
      <TrendIndicator value={-12} invert />
      <TrendIndicator value={1500} format={(v) => `+R$ ${v}`} />
    </div>
  ),
};
