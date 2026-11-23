import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button, IconButton } from "./button";

const meta = {
  title: "Fundamentais/Button",
  component: Button,
  args: { children: "Salvar alterações" },
  argTypes: {
    variant: { control: "select", options: ["primary", "secondary", "outline", "ghost", "danger", "link"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Padrao: Story = {};

export const Variantes: Story = {
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
      <Button>Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="danger">Excluir</Button>
      <Button variant="link">Link</Button>
    </div>
  ),
};

export const Tamanhos: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
      <Button size="sm">Pequeno</Button>
      <Button size="md">Médio</Button>
      <Button size="lg">Grande</Button>
    </div>
  ),
};

export const Estados: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
      <Button disabled>Desabilitado</Button>
      <Button loading>Salvando</Button>
    </div>
  ),
};

export const ComoLink: Story = {
  // biome-ignore lint/a11y/useAnchorContent: o conteúdo do link vem de children
  args: { render: <a href="https://example.com" />, children: "Abrir site", variant: "outline" },
};

export const SoIcone: Story = {
  render: () => (
    <IconButton aria-label="Fechar">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M6 6l12 12M18 6L6 18" />
      </svg>
    </IconButton>
  ),
};
