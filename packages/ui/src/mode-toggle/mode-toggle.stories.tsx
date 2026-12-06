import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { ModeToggle, type ModeToggleOption } from "./mode-toggle";

// Ícones de exemplo desenhados aqui: a biblioteca não traz pacote de ícones.
const Casa = (
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" />
  </svg>
);
const Cracha = (
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <circle cx="9" cy="12" r="2.5" />
    <path d="M14 10h4M14 14h3" />
  </svg>
);

const modos: ModeToggleOption[] = [
  { value: "familia", label: "Família", icon: Casa },
  { value: "ministerio", label: "Ministério", icon: Cracha },
];

const meta = {
  title: "Navegação/ModeToggle",
  component: ModeToggle,
  args: { options: modos, value: "familia", onValueChange: () => {}, variant: "full" },
  argTypes: { variant: { control: "inline-radio", options: ["full", "compact", "button"] } },
  render: (args) => {
    const [valor, setValor] = useState(args.value);
    return (
      <div style={{ maxWidth: 360 }}>
        <ModeToggle {...args} value={valor} onValueChange={setValor} />
      </div>
    );
  },
} satisfies Meta<typeof ModeToggle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Padrao: Story = {};

/** Para a barra do topo do celular: o modo inativo mostra só o ícone. */
export const Compacto: Story = { args: { variant: "compact" } };

/** Botão simples na cor do modo: mostra o modo atual e troca a cada toque. Com o tema por modo, a cor diz onde a pessoa está. */
export const Botao: Story = { args: { variant: "button" } };

export const SemIcones: Story = {
  args: { options: modos.map(({ value, label }) => ({ value, label })) },
};

/** Quem tem um modo só não vê o alternador: a área fica vazia. */
export const UmModoSo: Story = { args: { options: [modos[0] as ModeToggleOption] } };
