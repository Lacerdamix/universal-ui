import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../button/button";
import { EmptyState, ErrorState, LoadingState } from "./empty-state";

const caixa = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 13l3-8h12l3 8v6H3z" />
    <path d="M3 13h5l1 2h6l1-2h5" />
  </svg>
);

const meta = {
  title: "Fundamentais/EmptyState",
  component: EmptyState,
  args: {
    icon: caixa,
    title: "Nenhum pedido ainda",
    description: "Quando alguém comprar, o pedido aparece aqui.",
    action: <Button>Criar pedido</Button>,
  },
} satisfies Meta<typeof EmptyState>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Padrao: Story = {};

export const SoTitulo: Story = { args: { icon: undefined, description: undefined, action: undefined, title: "Nenhum resultado" } };

/** Busca sem resultado: a ação desfaz o filtro. */
export const SemResultado: Story = {
  args: {
    title: "Nenhum resultado para “nota fiscal”",
    description: "Confira a ortografia ou tire algum filtro.",
    action: <Button variant="outline">Limpar filtros</Button>,
  },
};

export const Erro: Story = {
  render: () => <ErrorState description="Não conseguimos carregar os pedidos." onRetry={() => {}} />,
};

export const ErroSemTentarDeNovo: Story = {
  render: () => <ErrorState title="Você não tem acesso a esta página" description="Peça a liberação a quem administra a conta." />,
};

export const Carregando: Story = {
  render: () => <LoadingState />,
};

export const CarregandoComTexto: Story = {
  render: () => <LoadingState label="Buscando pedidos…" />,
};
