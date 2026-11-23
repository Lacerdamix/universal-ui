import type { Meta, StoryObj } from "@storybook/react-vite";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "./hover-card";

const meta = {
  title: "Fundamentais/Hover Card",
  component: HoverCardContent,
  argTypes: {
    side: { control: "inline-radio", options: ["top", "bottom", "left", "right"] },
    align: { control: "inline-radio", options: ["start", "center", "end"] },
  },
  args: { side: "bottom", align: "center", sideOffset: 8, arrow: false },
  decorators: [
    (Story) => (
      <div style={{ padding: "6rem 1rem", maxWidth: "32rem" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof HoverCardContent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Padrao: Story = {
  render: (args) => (
    <p style={{ margin: 0 }}>
      Pedido aprovado por{" "}
      <HoverCard>
        <HoverCardTrigger href="#perfil-maria">Maria Souza</HoverCardTrigger>
        <HoverCardContent {...args}>
          <strong>Maria Souza</strong>
          <p style={{ margin: "0.25rem 0 0" }}>Gerente comercial. Na equipe desde 2021, responde pelos pedidos da região Sul.</p>
        </HoverCardContent>
      </HoverCard>{" "}
      na terça-feira.
    </p>
  ),
};

export const ComSeta: Story = {
  args: { arrow: true, side: "top" },
  render: Padrao.render,
};

/** Sem atraso para abrir: bom para listas densas, em que a pessoa compara vários itens. */
export const SemAtraso: Story = {
  render: (args) => (
    <HoverCard>
      <HoverCardTrigger href="#pedido-1042" delay={0}>
        Pedido 1042
      </HoverCardTrigger>
      <HoverCardContent {...args} align="start">
        3 itens, total de R$ 1.280,00. Entrega prevista para 28 de novembro.
      </HoverCardContent>
    </HoverCard>
  ),
};
