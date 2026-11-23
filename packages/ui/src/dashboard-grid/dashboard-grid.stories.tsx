import type { Meta, StoryObj } from "@storybook/react-vite";
import { Sparkline } from "../sparkline/sparkline";
import { StatCard, TrendIndicator } from "../stat-card/stat-card";
import { DashboardGrid, DashboardGridItem } from "./dashboard-grid";

const meta = {
  title: "Dashboards/DashboardGrid",
  component: DashboardGrid,
  args: { columns: 4 },
  argTypes: { columns: { control: { type: "number", min: 2, max: 6 } } },
} satisfies Meta<typeof DashboardGrid>;

export default meta;
type Story = StoryObj<typeof meta>;

const painel = { padding: 16, border: "1px solid var(--uui-border)", borderRadius: "var(--uui-radius-lg)", minHeight: 160 };

const conteudo = (
  <>
    <DashboardGridItem>
      <StatCard label="Receita do mês" value="R$ 48.920" trend={<TrendIndicator value={12.5} />} comparison="vs. outubro" />
    </DashboardGridItem>
    <DashboardGridItem>
      <StatCard label="Novos membros" value="37" trend={<TrendIndicator value={-4} />} comparison="vs. outubro" />
    </DashboardGridItem>
    <DashboardGridItem>
      <StatCard label="Cancelamentos" value="18" trend={<TrendIndicator value={-25} invert />} comparison="vs. outubro" />
    </DashboardGridItem>
    <DashboardGridItem>
      <StatCard label="Voluntários ativos" value="1.284" trend={<TrendIndicator value={0} />} comparison="vs. outubro" />
    </DashboardGridItem>
    <DashboardGridItem colSpan={3} rowSpan={2}>
      <div style={painel}>
        Presença por culto (colSpan 3, rowSpan 2)
        <Sparkline data={[220, 260, 240, 310, 290, 340, 380]} label="Presença nos últimos 7 cultos, em alta" area />
      </div>
    </DashboardGridItem>
    <DashboardGridItem>
      <div style={painel}>Próximos eventos</div>
    </DashboardGridItem>
    <DashboardGridItem>
      <div style={painel}>Aniversariantes</div>
    </DashboardGridItem>
    <DashboardGridItem colSpan="full">
      <div style={painel}>Atividade recente (colSpan full)</div>
    </DashboardGridItem>
  </>
);

/** Redimensione a janela: 4 colunas, depois 2, depois 1. */
export const Padrao: Story = { args: { children: conteudo } };

export const TresColunas: Story = { args: { columns: 3, children: conteudo } };

/** Dentro de um painel estreito a grade se ajusta ao painel, não à tela. */
export const Celular: Story = {
  args: { children: conteudo },
  decorators: [(Story) => <div style={{ width: 328 }}>{Story()}</div>],
};
