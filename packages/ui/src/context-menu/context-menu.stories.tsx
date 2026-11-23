import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from "./context-menu";

const meta = {
  title: "Navegação/Context Menu",
  component: ContextMenu,
  args: { disabled: false },
} satisfies Meta<typeof ContextMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

const area = {
  display: "grid",
  placeItems: "center",
  height: "10rem",
  border: "1px dashed var(--uui-border-strong)",
  borderRadius: "var(--uui-radius-lg)",
  color: "var(--uui-muted-foreground)",
  fontFamily: "var(--uui-font-sans)",
  fontSize: "var(--uui-text-sm)",
} as const;

/** Clique com o botão direito na área. Pelo teclado: foque a área e use a tecla de menu ou Shift+F10. */
export const Padrao: Story = {
  render: (args) => (
    <ContextMenu {...args}>
      <ContextMenuTrigger tabIndex={0} style={area}>
        Clique com o botão direito aqui
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>
          Abrir <ContextMenuShortcut>↵</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>
          Renomear <ContextMenuShortcut>F2</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem disabled>Mover para</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem variant="danger">
          Excluir <ContextMenuShortcut>⌫</ContextMenuShortcut>
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  ),
};

export const CheckboxERadio: Story = {
  render: function Render(args) {
    const [grade, setGrade] = useState(true);
    const [zoom, setZoom] = useState("100");
    return (
      <ContextMenu {...args}>
        <ContextMenuTrigger tabIndex={0} style={area}>
          Área do quadro
        </ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuCheckboxItem checked={grade} onCheckedChange={setGrade}>
            Mostrar grade
          </ContextMenuCheckboxItem>
          <ContextMenuSeparator />
          <ContextMenuRadioGroup value={zoom} onValueChange={setZoom}>
            <ContextMenuLabel inset>Zoom</ContextMenuLabel>
            <ContextMenuRadioItem value="50">50%</ContextMenuRadioItem>
            <ContextMenuRadioItem value="100">100%</ContextMenuRadioItem>
            <ContextMenuRadioItem value="200">200%</ContextMenuRadioItem>
          </ContextMenuRadioGroup>
          <ContextMenuSeparator />
          <ContextMenuGroup>
            <ContextMenuLabel inset>Quadro</ContextMenuLabel>
            <ContextMenuItem inset>Centralizar</ContextMenuItem>
          </ContextMenuGroup>
        </ContextMenuContent>
      </ContextMenu>
    );
  },
};
