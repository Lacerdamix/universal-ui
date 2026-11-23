import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../button/button";
import { Navbar, NavbarLink } from "./navbar";

const meta = {
  title: "Navegação/Navbar",
  component: Navbar,
  parameters: { layout: "fullscreen" },
  args: {
    logo: <a href="#inicio">Boas Novas</a>,
    action: <Button render={<a href="#contato" />}>Fale conosco</Button>,
    children: (
      <>
        <NavbarLink href="#inicio" current>
          Início
        </NavbarLink>
        <NavbarLink href="#sobre">Sobre</NavbarLink>
        <NavbarLink href="#ministerios">Ministérios</NavbarLink>
        <NavbarLink href="#agenda">Agenda</NavbarLink>
      </>
    ),
  },
} satisfies Meta<typeof Navbar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Padrao: Story = {};

/** Em 360px os links e a ação ficam atrás do botão de menu. */
export const Celular: Story = { globals: { viewport: { value: "mobile1", isRotated: false } } };

export const SemAcao: Story = { args: { action: undefined } };

export const Fixa: Story = {
  args: { sticky: true },
  render: (args) => (
    <>
      <Navbar {...args} />
      <div style={{ padding: 16 }}>
        {Array.from({ length: 30 }, (_, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: lista estática de exemplo
          <p key={i}>Role a página: a barra fica presa no topo.</p>
        ))}
      </div>
    </>
  ),
};
