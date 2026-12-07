import type { Meta, StoryObj } from "@storybook/react-vite";
import { GroupedList, GroupedListItem, GroupedListSection } from "./grouped-list";

// Ícones de exemplo desenhados aqui: a biblioteca não traz pacote de ícones.
const Porta = (
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 21h16M6 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17" />
    <path d="M14 12h.01" />
  </svg>
);
const Pessoas = (
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="9" cy="8" r="3.5" />
    <path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5a6.5 6.5 0 0 1 3.5 5.5" />
  </svg>
);

const meta = {
  title: "Navegação/GroupedList",
  component: GroupedList,
  parameters: { layout: "padded" },
  render: () => (
    <div style={{ maxWidth: 390 }}>
      <GroupedList>
        <GroupedListSection title="Culto">
          <GroupedListItem icon={Porta} description="Capacidade e faixa etária">
            Salas
          </GroupedListItem>
          <GroupedListItem icon={Porta} meta="3 hoje">
            Reuniões e horários
          </GroupedListItem>
        </GroupedListSection>
        <GroupedListSection title="Pessoas" footer="Etiquetas, auditoria completa e exportação ficam no computador.">
          <GroupedListItem icon={Pessoas}>Famílias</GroupedListItem>
          <GroupedListItem icon={Pessoas} meta="2">
            Possíveis duplicidades
          </GroupedListItem>
          <GroupedListItem icon={Pessoas} disabled description="No computador">
            Editor de etiquetas
          </GroupedListItem>
        </GroupedListSection>
      </GroupedList>
    </div>
  ),
  args: { children: null },
} satisfies Meta<typeof GroupedList>;

export default meta;
type Story = StoryObj<typeof meta>;

/** O menu "Gerir" no celular: substitui o menu lateral do computador. */
export const Padrao: Story = {};
