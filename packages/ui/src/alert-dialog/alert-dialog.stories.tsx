import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Button } from "../button/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "./alert-dialog";

const meta = {
  title: "Fundamentais/Alert Dialog",
  component: AlertDialogContent,
  argTypes: { size: { control: "inline-radio", options: ["sm", "md", "lg"] } },
  args: { size: "sm", children: null },
} satisfies Meta<typeof AlertDialogContent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Padrao: Story = {
  render: (args) => (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="outline" />}>Sair sem salvar</AlertDialogTrigger>
      <AlertDialogContent {...args}>
        <AlertDialogTitle>Descartar alterações?</AlertDialogTitle>
        <AlertDialogDescription>O que você editou neste formulário será perdido.</AlertDialogDescription>
        <AlertDialogFooter>
          <AlertDialogCancel>Continuar editando</AlertDialogCancel>
          <AlertDialogAction>Descartar</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
};

/** Ação destrutiva: botão vermelho e texto que diz o que será apagado. */
export const Destrutivo: Story = {
  render: (args) => (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="danger" />}>Excluir cliente</AlertDialogTrigger>
      <AlertDialogContent {...args}>
        <AlertDialogTitle>Excluir o cliente Maria Souza?</AlertDialogTitle>
        <AlertDialogDescription>Os pedidos e o histórico dela também serão apagados. Essa ação não pode ser desfeita.</AlertDialogDescription>
        <AlertDialogFooter>
          <AlertDialogCancel />
          <AlertDialogAction variant="danger">Excluir</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
};

/** Controlado: a janela fica aberta enquanto a ação assíncrona roda. */
export const AcaoAssincrona: Story = {
  render: function Render(args) {
    const [open, setOpen] = useState(false);
    const [saving, setSaving] = useState(false);
    return (
      <AlertDialog open={open} onOpenChange={(next) => !saving && setOpen(next)}>
        <AlertDialogTrigger render={<Button />}>Publicar</AlertDialogTrigger>
        <AlertDialogContent {...args}>
          <AlertDialogTitle>Publicar a página?</AlertDialogTitle>
          <AlertDialogDescription>Ela fica visível para todos assim que for publicada.</AlertDialogDescription>
          <AlertDialogFooter>
            <AlertDialogCancel />
            <Button
              loading={saving}
              onClick={() => {
                setSaving(true);
                setTimeout(() => {
                  setSaving(false);
                  setOpen(false);
                }, 1200);
              }}
            >
              Publicar
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    );
  },
};
