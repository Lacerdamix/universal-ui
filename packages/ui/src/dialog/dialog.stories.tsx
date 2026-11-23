import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../button/button";
import { Field } from "../field/field";
import { Input } from "../input/input";
import { Dialog, DialogBody, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogTitle, DialogTrigger } from "./dialog";

const meta = {
  title: "Fundamentais/Dialog",
  component: DialogContent,
  argTypes: { size: { control: "inline-radio", options: ["sm", "md", "lg"] } },
  args: { size: "md", children: null },
} satisfies Meta<typeof DialogContent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Padrao: Story = {
  render: (args) => (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>Abrir modal</DialogTrigger>
      <DialogContent {...args}>
        <DialogTitle>Convidar pessoa</DialogTitle>
        <DialogDescription>Ela recebe um e-mail com o link de acesso.</DialogDescription>
        <DialogBody>
          <Field label="E-mail">
            <Input type="email" placeholder="pessoa@exemplo.com" />
          </Field>
        </DialogBody>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>Cancelar</DialogClose>
          <DialogClose render={<Button />}>Enviar convite</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
};

/** Conteúdo longo: o corpo rola e título e ações ficam fixos. */
export const ConteudoLongo: Story = {
  render: (args) => (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>Ler termos</DialogTrigger>
      <DialogContent {...args}>
        <DialogTitle>Termos de uso</DialogTitle>
        <DialogBody>
          {Array.from({ length: 30 }, (_, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: lista estática de exemplo
            <p key={i}>Parágrafo {i + 1} de um texto longo, para mostrar a rolagem dentro do modal.</p>
          ))}
        </DialogBody>
        <DialogFooter>
          <DialogClose render={<Button />}>Entendi</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
};
