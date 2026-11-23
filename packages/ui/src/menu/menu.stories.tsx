import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Button, IconButton } from "../button/button";
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuItem,
  MenuLabel,
  MenuLinkItem,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuShortcut,
  MenuTrigger,
} from "./menu";

const meta = {
  title: "Navegação/Menu",
  component: MenuContent,
  argTypes: {
    side: { control: "inline-radio", options: ["top", "bottom", "left", "right"] },
    align: { control: "inline-radio", options: ["start", "center", "end"] },
  },
  args: { side: "bottom", align: "start", sideOffset: 4 },
  decorators: [
    (Story) => (
      <div style={{ minHeight: "20rem" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof MenuContent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Padrao: Story = {
  render: (args) => (
    <Menu>
      <MenuTrigger render={<Button variant="outline" />}>Ações</MenuTrigger>
      <MenuContent {...args}>
        <MenuItem>
          Editar <MenuShortcut>⌘E</MenuShortcut>
        </MenuItem>
        <MenuItem>
          Duplicar <MenuShortcut>⌘D</MenuShortcut>
        </MenuItem>
        <MenuItem disabled>Arquivar</MenuItem>
        <MenuSeparator />
        <MenuItem variant="danger">
          Excluir <MenuShortcut>⌫</MenuShortcut>
        </MenuItem>
      </MenuContent>
    </Menu>
  ),
};

/** Grupos com rótulo e links de navegação, como num menu de usuário. */
export const GruposELinks: Story = {
  args: { align: "end" },
  render: (args) => (
    <Menu>
      <MenuTrigger
        render={
          <IconButton variant="outline" aria-label="Menu da conta">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M5 12h.01M12 12h.01M19 12h.01" />
            </svg>
          </IconButton>
        }
      />
      <MenuContent {...args}>
        <MenuGroup>
          <MenuLabel>Conta</MenuLabel>
          <MenuLinkItem href="#perfil">Perfil</MenuLinkItem>
          <MenuLinkItem href="#cobranca">Cobrança</MenuLinkItem>
        </MenuGroup>
        <MenuSeparator />
        <MenuGroup>
          <MenuLabel>Equipe</MenuLabel>
          <MenuItem>Convidar pessoas</MenuItem>
          <MenuItem>Trocar de equipe</MenuItem>
        </MenuGroup>
        <MenuSeparator />
        <MenuItem variant="danger">Sair</MenuItem>
      </MenuContent>
    </Menu>
  ),
};

/** Checkbox e radio não fecham o menu. `inset` alinha os itens comuns com eles. */
export const CheckboxERadio: Story = {
  render: function Render(args) {
    const [ordem, setOrdem] = useState("data");
    const [arquivados, setArquivados] = useState(false);
    return (
      <Menu>
        <MenuTrigger render={<Button variant="outline" />}>Exibição</MenuTrigger>
        <MenuContent {...args}>
          <MenuCheckboxItem checked={arquivados} onCheckedChange={setArquivados}>
            Mostrar arquivados
          </MenuCheckboxItem>
          <MenuCheckboxItem defaultChecked>Agrupar por cliente</MenuCheckboxItem>
          <MenuSeparator />
          <MenuRadioGroup value={ordem} onValueChange={setOrdem}>
            <MenuLabel inset>Ordenar por</MenuLabel>
            <MenuRadioItem value="data">Data</MenuRadioItem>
            <MenuRadioItem value="valor">Valor</MenuRadioItem>
            <MenuRadioItem value="cliente">Cliente</MenuRadioItem>
          </MenuRadioGroup>
          <MenuSeparator />
          <MenuItem inset>Restaurar padrão</MenuItem>
        </MenuContent>
      </Menu>
    );
  },
};
