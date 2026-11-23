import type { Meta, StoryObj } from "@storybook/react-vite";
import { BreadcrumbItem, Breadcrumbs } from "../breadcrumbs/breadcrumbs";
import { Button } from "../button/button";
import { PageHeader, SectionHeader } from "./page-header";

const meta = {
  title: "Navegação/PageHeader",
  component: PageHeader,
  args: { title: "Voluntários", description: "Pessoas que servem nos ministérios, com escala e contato." },
} satisfies Meta<typeof PageHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

const acoes = (
  <>
    <Button variant="outline">Exportar</Button>
    <Button>Novo voluntário</Button>
  </>
);

const trilha = (
  <Breadcrumbs>
    <BreadcrumbItem href="#">Início</BreadcrumbItem>
    <BreadcrumbItem href="#">Cadastros</BreadcrumbItem>
    <BreadcrumbItem current>Voluntários</BreadcrumbItem>
  </Breadcrumbs>
);

export const Padrao: Story = { args: { actions: acoes, breadcrumbs: trilha } };

export const SoTitulo: Story = { args: { description: undefined } };

/** Em 360px as ações descem para a linha de baixo. */
export const Celular: Story = {
  args: { actions: acoes, breadcrumbs: trilha },
  decorators: [(Story) => <div style={{ width: 328 }}>{Story()}</div>],
};

export const Secao: Story = {
  render: () => (
    <SectionHeader
      title="Escala do mês"
      description="Quem serve em cada culto."
      actions={
        <Button variant="outline" size="sm">
          Editar escala
        </Button>
      }
    />
  ),
};
