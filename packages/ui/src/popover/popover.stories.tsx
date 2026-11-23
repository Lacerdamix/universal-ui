import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button, IconButton } from "../button/button";
import { Field } from "../field/field";
import { Input } from "../input/input";
import { Popover, PopoverClose, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger } from "./popover";

const meta = {
  title: "Fundamentais/Popover",
  component: PopoverContent,
  argTypes: {
    side: { control: "inline-radio", options: ["top", "bottom", "left", "right"] },
    align: { control: "inline-radio", options: ["start", "center", "end"] },
  },
  args: { side: "bottom", align: "center", sideOffset: 8, arrow: false, children: null },
  decorators: [
    (Story) => (
      <div style={{ display: "flex", justifyContent: "center", padding: "6rem 1rem" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof PopoverContent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Padrao: Story = {
  render: (args) => (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>Notificações</PopoverTrigger>
      <PopoverContent {...args}>
        <PopoverTitle>Notificações</PopoverTitle>
        <PopoverDescription>Você está em dia. Nada novo por aqui.</PopoverDescription>
      </PopoverContent>
    </Popover>
  ),
};

export const ComSeta: Story = {
  args: { arrow: true },
  render: Padrao.render,
};

/** Conteúdo interativo: o foco entra no primeiro campo e volta ao gatilho ao fechar. */
export const ComFormulario: Story = {
  args: { align: "start" },
  render: (args) => (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>Renomear</PopoverTrigger>
      <PopoverContent {...args}>
        <PopoverTitle>Renomear arquivo</PopoverTitle>
        <Field label="Nome">
          <Input defaultValue="relatorio-2026.pdf" />
        </Field>
        <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.5rem" }}>
          <PopoverClose render={<Button variant="outline" size="sm" />}>Cancelar</PopoverClose>
          <PopoverClose render={<Button size="sm" />}>Salvar</PopoverClose>
        </div>
      </PopoverContent>
    </Popover>
  ),
};

/** Sem título: o nome acessível vem de `aria-label`. Abre também ao passar o mouse, e continua funcionando no toque. */
export const AjudaSemTitulo: Story = {
  args: { arrow: true, side: "top" },
  render: (args) => (
    <Popover>
      <PopoverTrigger
        openOnHover
        render={
          <IconButton variant="outline" size="sm" aria-label="O que é o CNPJ?">
            ?
          </IconButton>
        }
      />
      <PopoverContent {...args} aria-label="Ajuda sobre o CNPJ">
        O CNPJ tem 14 dígitos e identifica a empresa na Receita Federal.
      </PopoverContent>
    </Popover>
  ),
};
