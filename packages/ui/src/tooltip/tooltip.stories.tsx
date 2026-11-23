import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button, IconButton } from "../button/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./tooltip";

const meta = {
  title: "Fundamentais/Tooltip",
  component: TooltipContent,
  argTypes: {
    side: { control: "inline-radio", options: ["top", "bottom", "left", "right"] },
    align: { control: "inline-radio", options: ["start", "center", "end"] },
  },
  args: { side: "top", align: "center", sideOffset: 8, arrow: true, children: "Copiar link" },
  decorators: [
    (Story) => (
      <div style={{ display: "flex", justifyContent: "center", padding: "4rem" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof TooltipContent>;

export default meta;
type Story = StoryObj<typeof meta>;

const Icone = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

export const Padrao: Story = {
  render: (args) => (
    <Tooltip>
      <TooltipTrigger
        render={
          <IconButton variant="outline" aria-label="Copiar link">
            <Icone d="M9 9h10v10H9zM5 15V5h10" />
          </IconButton>
        }
      />
      <TooltipContent {...args} />
    </Tooltip>
  ),
};

/** Com o provider, depois do primeiro tooltip os vizinhos abrem na hora. */
export const BarraDeFerramentas: Story = {
  render: (args) => (
    <TooltipProvider delay={400} timeout={600}>
      <div style={{ display: "flex", gap: "0.25rem" }}>
        {(
          [
            ["Negrito", "M7 5h6a3.5 3.5 0 010 7H7zM7 12h7a3.5 3.5 0 010 7H7z"],
            ["Itálico", "M10 5h7M7 19h7M14 5l-4 14"],
            ["Sublinhado", "M7 5v6a5 5 0 0010 0V5M5 20h14"],
          ] as const
        ).map(([nome, d]) => (
          <Tooltip key={nome}>
            <TooltipTrigger
              render={
                <IconButton aria-label={nome}>
                  <Icone d={d} />
                </IconButton>
              }
            />
            <TooltipContent {...args}>{nome}</TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  ),
};

export const Posicoes: Story = {
  render: (args) => (
    <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
      {(["top", "bottom", "left", "right"] as const).map((side) => (
        <Tooltip key={side}>
          <TooltipTrigger render={<Button variant="outline" />} delay={0}>
            {side}
          </TooltipTrigger>
          <TooltipContent {...args} side={side}>
            Aparece em {side}
          </TooltipContent>
        </Tooltip>
      ))}
    </div>
  ),
};

/** Texto mais longo quebra em linhas; sem seta. */
export const TextoLongo: Story = {
  args: { arrow: false, children: "Só quem tem permissão de administrador consegue alterar esta configuração." },
  render: (args) => (
    <Tooltip>
      <TooltipTrigger render={<Button variant="outline" />}>Por que está bloqueado?</TooltipTrigger>
      <TooltipContent {...args} />
    </Tooltip>
  ),
};
