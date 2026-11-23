import type { Meta, StoryObj } from "@storybook/react-vite";
import { ScrollArea } from "./scroll-area";

const meta = {
  title: "Fundamentais/Scroll Area",
  component: ScrollArea,
  argTypes: { orientation: { control: "inline-radio", options: ["vertical", "horizontal", "both"] } },
  args: { orientation: "vertical" },
} satisfies Meta<typeof ScrollArea>;

export default meta;
type Story = StoryObj<typeof meta>;

const caixa = {
  width: "20rem",
  maxWidth: "100%",
  border: "1px solid var(--uui-border)",
  borderRadius: "var(--uui-radius-lg)",
  fontFamily: "var(--uui-font-sans)",
  fontSize: "var(--uui-text-sm)",
} as const;

const etiqueta = {
  padding: "0.25rem 0.75rem",
  border: "1px solid var(--uui-border)",
  borderRadius: "var(--uui-radius-full)",
  whiteSpace: "nowrap",
} as const;

/** Passe o mouse ou role para ver a barra. */
export const Padrao: Story = {
  render: (args) => (
    <ScrollArea {...args} label="Histórico de alterações" style={{ ...caixa, height: "12rem" }}>
      <div style={{ padding: "0.75rem 1rem" }}>
        {Array.from({ length: 30 }, (_, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: lista estática de exemplo
          <p key={i} style={{ margin: "0 0 0.5rem" }}>
            Alteração {i + 1}: situação atualizada.
          </p>
        ))}
      </div>
    </ScrollArea>
  ),
};

/** Conteúdo mais largo que a área: rola de lado. */
export const Horizontal: Story = {
  args: { orientation: "horizontal" },
  render: (args) => (
    <ScrollArea {...args} label="Etiquetas" style={caixa}>
      <div style={{ display: "flex", gap: "0.5rem", padding: "0.75rem 1rem 1rem", width: "max-content" }}>
        {Array.from({ length: 16 }, (_, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: lista estática de exemplo
          <span key={i} style={etiqueta}>
            Etiqueta {i + 1}
          </span>
        ))}
      </div>
    </ScrollArea>
  ),
};

export const DuasDirecoes: Story = {
  args: { orientation: "both" },
  render: (args) => (
    <ScrollArea {...args} label="Planilha" style={{ ...caixa, height: "12rem" }}>
      <div style={{ width: "48rem", padding: "0.75rem 1rem" }}>
        {Array.from({ length: 20 }, (_, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: lista estática de exemplo
          <p key={i} style={{ margin: "0 0 0.5rem", whiteSpace: "nowrap" }}>
            Linha {i + 1}: uma linha comprida, mais larga do que a área visível, para rolar também na horizontal.
          </p>
        ))}
      </div>
    </ScrollArea>
  ),
};

/** Com `max-height` a área acompanha o conteúdo curto e só rola quando ele passa do limite. */
export const AlturaMaxima: Story = {
  render: (args) => (
    <ScrollArea {...args} style={{ ...caixa, maxHeight: "10rem" }}>
      <div style={{ padding: "0.75rem 1rem" }}>Pouco conteúdo: sem barra e sem altura sobrando.</div>
    </ScrollArea>
  ),
};
