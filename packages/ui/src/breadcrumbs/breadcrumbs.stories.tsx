import type { Meta, StoryObj } from "@storybook/react-vite";
import { BreadcrumbItem, Breadcrumbs } from "./breadcrumbs";

const meta = {
  title: "Navegação/Breadcrumbs",
  component: Breadcrumbs,
  args: { children: null },
} satisfies Meta<typeof Breadcrumbs>;

export default meta;
type Story = StoryObj<typeof meta>;

const trilha = (
  <>
    <BreadcrumbItem href="#">Início</BreadcrumbItem>
    <BreadcrumbItem href="#">Cadastros</BreadcrumbItem>
    <BreadcrumbItem href="#">Pessoas</BreadcrumbItem>
    <BreadcrumbItem href="#">Voluntários</BreadcrumbItem>
    <BreadcrumbItem current>Maria Aparecida</BreadcrumbItem>
  </>
);

export const Padrao: Story = { args: { children: trilha } };

export const Curta: Story = {
  args: {
    children: (
      <>
        <BreadcrumbItem href="#">Início</BreadcrumbItem>
        <BreadcrumbItem current>Configurações</BreadcrumbItem>
      </>
    ),
  },
};

/** Em contêiner estreito os itens do meio viram "…". Clique para revelar. */
export const Estreita: Story = {
  args: { children: trilha },
  decorators: [(Story) => <div style={{ width: 328 }}>{Story()}</div>],
};

export const SeparadorProprio: Story = { args: { children: trilha, separator: "/" } };
