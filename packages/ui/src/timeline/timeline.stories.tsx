import type { Meta, StoryObj } from "@storybook/react-vite";
import { Timeline, TimelineItem } from "./timeline";

const meta = {
  title: "Workflows/Timeline",
  component: Timeline,
  args: { children: null },
  decorators: [(Story) => <div style={{ maxWidth: 480 }}>{Story()}</div>],
} satisfies Meta<typeof Timeline>;

export default meta;
type Story = StoryObj<typeof meta>;

const Icone = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

export const Padrao: Story = {
  render: (args) => (
    <Timeline {...args} aria-label="Histórico do pedido">
      <TimelineItem title="Pedido entregue" time="14:05" dateTime="2026-11-20T14:05" tone="success" icon={<Icone d="M5 12.5l4.5 4.5L19 7.5" />}>
        Recebido por Maria na portaria.
      </TimelineItem>
      <TimelineItem
        title="Saiu para entrega"
        time="09:40"
        dateTime="2026-11-20T09:40"
        tone="info"
        icon={<Icone d="M3 7h11v9H3zM14 10h4l3 3v3h-7zM7 19a2 2 0 100-4 2 2 0 000 4zM17 19a2 2 0 100-4 2 2 0 000 4z" />}
      />
      <TimelineItem title="Pagamento recusado" time="Ontem, 18:12" dateTime="2026-11-19T18:12" tone="error" icon={<Icone d="M6 6l12 12M18 6L6 18" />}>
        O cartão foi recusado. Um novo pagamento foi feito em seguida.
      </TimelineItem>
      <TimelineItem title="Pedido criado" time="Ontem, 18:10" dateTime="2026-11-19T18:10" />
    </Timeline>
  ),
};

/** Sem ícones: marcadores em ponto. */
export const Simples: Story = {
  render: (args) => (
    <Timeline {...args} aria-label="Histórico do cadastro">
      <TimelineItem title="Cadastro atualizado" time="há 2 horas" />
      <TimelineItem title="Entrou no ministério de louvor" time="12 de nov." />
      <TimelineItem title="Cadastro criado" time="3 de out." />
    </Timeline>
  ),
};

/** Feed de atividades: o marcador recebe as iniciais (ou a foto) de quem fez, e o título conta o que foi feito. */
export const FeedDeAtividades: Story = {
  render: (args) => (
    <Timeline {...args} aria-label="Atividade recente">
      <TimelineItem
        icon="MA"
        time="há 5 min"
        title={
          <>
            <strong>Maria Aparecida</strong> comentou na tarefa <a href="#tarefa">Escala de dezembro</a>
          </>
        }
      >
        “Consegui cobrir o domingo, dia 14.”
      </TimelineItem>
      <TimelineItem
        icon="JP"
        time="há 1 hora"
        title={
          <>
            <strong>João Pedro</strong> concluiu <a href="#tarefa">Conferir som</a>
          </>
        }
      />
      <TimelineItem
        icon="RS"
        time="ontem"
        title={
          <>
            <strong>Rute Silva</strong> criou o grupo <a href="#grupo">Casais</a>
          </>
        }
      />
    </Timeline>
  ),
};
