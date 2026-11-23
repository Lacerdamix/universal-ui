import type { Meta, StoryObj } from "@storybook/react-vite";
import { Avatar, AvatarGroup } from "./avatar";

/** Imagem embutida para a história não depender de rede. */
const foto = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="gray"/><circle cx="20" cy="15" r="7" fill="white"/><path d="M6 40a14 14 0 0128 0z" fill="white"/></svg>',
)}`;

const meta = {
  title: "Fundamentais/Avatar",
  component: Avatar,
  args: { name: "Ana Maria Souza" },
  argTypes: { size: { control: "inline-radio", options: ["sm", "md", "lg"] } },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Sem imagem: mostra as iniciais do nome. */
export const Padrao: Story = {};

export const ComImagem: Story = { args: { src: foto } };

/** O endereço não carrega, então as iniciais assumem. */
export const ImagemQuebrada: Story = { args: { src: "/nao-existe.png" } };

export const Tamanhos: Story = {
  render: (args) => (
    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
      <Avatar {...args} size="sm" />
      <Avatar {...args} size="md" />
      <Avatar {...args} size="lg" />
    </div>
  ),
};

export const Grupo: Story = {
  render: () => (
    <AvatarGroup max={3} aria-label="Participantes">
      <Avatar name="Ana Souza" src={foto} />
      <Avatar name="Bruno Lima" />
      <Avatar name="Carla Dias" />
      <Avatar name="Diego Reis" />
      <Avatar name="Elisa Prado" />
    </AvatarGroup>
  ),
};
