import type { Meta, StoryObj } from "@storybook/react-vite";
import { type ComponentProps, useState } from "react";
import { BottomNavigation, BottomNavigationItem } from "./bottom-navigation";

const meta = {
  title: "Navegação/BottomNavigation",
  component: BottomNavigation,
  args: { position: "static", children: null },
  argTypes: { position: { control: "inline-radio", options: ["fixed", "static"] } },
  decorators: [(Story) => <div style={{ maxWidth: 360 }}>{Story()}</div>],
} satisfies Meta<typeof BottomNavigation>;

export default meta;
type Story = StoryObj<typeof meta>;

const Icone = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

const destinos = [
  { id: "inicio", rotulo: "Início", d: "M3 11l9-8 9 8v10h-6v-6H9v6H3z" },
  { id: "agenda", rotulo: "Agenda", d: "M4 6h16v15H4zM4 10h16M8 3v4M16 3v4" },
  { id: "grupos", rotulo: "Grupos", d: "M4 5h7v7H4zM13 5h7v7h-7zM4 14h7v6H4zM13 14h7v6h-7z" },
  { id: "avisos", rotulo: "Avisos", d: "M6 16V11a6 6 0 0112 0v5l2 2H4zM10 21h4", selo: 3 },
  { id: "perfil", rotulo: "Perfil", d: "M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0" },
];

function Exemplo({ quantos, ...args }: { quantos: number } & Partial<ComponentProps<typeof BottomNavigation>>) {
  const [atual, setAtual] = useState("inicio");
  return (
    <BottomNavigation {...args}>
      {destinos.slice(0, quantos).map((d) => (
        <BottomNavigationItem key={d.id} href={`#${d.id}`} icon={<Icone d={d.d} />} badge={d.selo} current={atual === d.id} onClick={() => setAtual(d.id)}>
          {d.rotulo}
        </BottomNavigationItem>
      ))}
    </BottomNavigation>
  );
}

export const Padrao: Story = { render: (args) => <Exemplo {...args} quantos={5} /> };

export const TresDestinos: Story = { render: (args) => <Exemplo {...args} quantos={3} /> };

/** Presa na base da tela, como numa aplicação de verdade. */
export const Fixa: Story = {
  args: { position: "fixed" },
  parameters: { layout: "fullscreen" },
  globals: { viewport: { value: "mobile1", isRotated: false } },
  render: (args) => (
    <div style={{ padding: 16, paddingBottom: "calc(var(--uui-bottom-navigation-height) + 16px)" }}>
      {Array.from({ length: 20 }, (_, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: lista estática de exemplo
        <p key={i}>Conteúdo rolável {i + 1}</p>
      ))}
      <Exemplo {...args} quantos={4} />
    </div>
  ),
};
