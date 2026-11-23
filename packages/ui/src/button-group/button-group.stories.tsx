import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Button } from "../button/button";
import { ButtonGroup, ToggleButton } from "./button-group";

const meta = {
  title: "Fundamentais/ButtonGroup",
  component: ButtonGroup,
  args: { "aria-label": "Ações do pedido" },
  argTypes: { orientation: { control: "inline-radio", options: ["horizontal", "vertical"] } },
} satisfies Meta<typeof ButtonGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Padrao: Story = {
  render: (args) => (
    <ButtonGroup {...args}>
      <Button variant="outline">Editar</Button>
      <Button variant="outline">Duplicar</Button>
      <Button variant="outline">Arquivar</Button>
    </ButtonGroup>
  ),
};

export const Preenchido: Story = {
  render: (args) => (
    <ButtonGroup {...args}>
      <Button>Salvar</Button>
      <Button>Salvar e novo</Button>
    </ButtonGroup>
  ),
};

export const Vertical: Story = {
  args: { orientation: "vertical" },
  render: (args) => (
    <ButtonGroup {...args}>
      <Button variant="outline">Editar</Button>
      <Button variant="outline">Duplicar</Button>
      <Button variant="outline">Arquivar</Button>
    </ButtonGroup>
  ),
};

/** Cada botão liga e desliga por conta própria. */
export const Alternaveis: Story = {
  args: { "aria-label": "Formatação" },
  render: (args) => (
    <ButtonGroup {...args}>
      <ToggleButton defaultPressed>Negrito</ToggleButton>
      <ToggleButton>Itálico</ToggleButton>
      <ToggleButton disabled>Sublinhado</ToggleButton>
    </ButtonGroup>
  ),
};

/** Escolha única: a aplicação guarda qual está ligado. */
export const EscolhaUnica: Story = {
  args: { "aria-label": "Visualização" },
  render: (args) => {
    const [modo, setModo] = useState("lista");
    return (
      <ButtonGroup {...args}>
        {["lista", "grade", "mapa"].map((item) => (
          <ToggleButton key={item} pressed={modo === item} onPressedChange={() => setModo(item)}>
            {item[0]?.toUpperCase() + item.slice(1)}
          </ToggleButton>
        ))}
      </ButtonGroup>
    );
  },
};

export const ToggleSozinho: Story = {
  render: () => <ToggleButton>Favorito</ToggleButton>,
};
