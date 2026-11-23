import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../button/button";
import { Field } from "../field/field";
import { Input } from "../input/input";
import { Drawer, DrawerBody, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerTitle, DrawerTrigger } from "./drawer";

const meta = {
  title: "Fundamentais/Drawer",
  component: Drawer,
  argTypes: { side: { control: "inline-radio", options: ["right", "left", "bottom"] } },
  args: { side: "right" },
} satisfies Meta<typeof Drawer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Padrao: Story = {
  render: (args) => (
    <Drawer {...args}>
      <DrawerTrigger render={<Button variant="outline" />}>Editar cliente</DrawerTrigger>
      <DrawerContent>
        <DrawerTitle>Editar cliente</DrawerTitle>
        <DrawerDescription>As alterações valem para os próximos pedidos.</DrawerDescription>
        <DrawerBody>
          <div style={{ display: "grid", gap: "1rem" }}>
            <Field label="Nome">
              <Input defaultValue="Maria Souza" />
            </Field>
            <Field label="E-mail">
              <Input type="email" defaultValue="maria@exemplo.com" />
            </Field>
          </div>
        </DrawerBody>
        <DrawerFooter>
          <DrawerClose render={<Button variant="outline" />}>Cancelar</DrawerClose>
          <DrawerClose render={<Button />}>Salvar</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  ),
};

export const Esquerda: Story = {
  args: { side: "left" },
  render: (args) => (
    <Drawer {...args}>
      <DrawerTrigger render={<Button variant="outline" />}>Abrir filtros</DrawerTrigger>
      <DrawerContent size="sm">
        <DrawerTitle>Filtros</DrawerTitle>
        <DrawerBody>Período, situação e vendedor.</DrawerBody>
        <DrawerFooter>
          <DrawerClose render={<Button />}>Aplicar</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  ),
};

/** Folha inferior: para o celular. Arraste para baixo para fechar. */
export const FolhaInferior: Story = {
  args: { side: "bottom" },
  render: (args) => (
    <Drawer {...args}>
      <DrawerTrigger render={<Button variant="outline" />}>Compartilhar</DrawerTrigger>
      <DrawerContent closeLabel={null}>
        <DrawerTitle>Compartilhar pedido</DrawerTitle>
        <DrawerDescription>Escolha como enviar o resumo do pedido 1042.</DrawerDescription>
        <DrawerFooter>
          <DrawerClose render={<Button variant="outline" />}>Copiar link</DrawerClose>
          <DrawerClose render={<Button />}>Enviar por e-mail</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  ),
};

/** Conteúdo longo: o corpo rola e título e rodapé ficam fixos. */
export const ConteudoLongo: Story = {
  render: (args) => (
    <Drawer {...args}>
      <DrawerTrigger render={<Button variant="outline" />}>Ver histórico</DrawerTrigger>
      <DrawerContent size="lg">
        <DrawerTitle>Histórico do pedido</DrawerTitle>
        <DrawerBody>
          {Array.from({ length: 40 }, (_, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: lista estática de exemplo
            <p key={i}>Evento {i + 1}: situação atualizada.</p>
          ))}
        </DrawerBody>
        <DrawerFooter>
          <DrawerClose render={<Button />}>Fechar</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  ),
};
