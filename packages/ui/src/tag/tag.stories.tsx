import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Chip, Tag } from "./tag";

const meta = {
  title: "Fundamentais/Tag",
  component: Tag,
  args: { children: "Financeiro" },
  argTypes: { size: { control: "inline-radio", options: ["sm", "md"] } },
} satisfies Meta<typeof Tag>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Padrao: Story = {};

export const Tamanhos: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
      <Tag size="sm">Pequena</Tag>
      <Tag size="md">Média</Tag>
    </div>
  ),
};

/** A aplicação guarda a lista; o chip só avisa que pediram para remover. */
export const ChipsRemoviveis: Story = {
  render: () => {
    const [itens, setItens] = useState(["Design", "Front-end", "Acessibilidade"]);
    return (
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {itens.map((item) => (
          <Chip key={item} onRemove={() => setItens((atual) => atual.filter((i) => i !== item))}>
            {item}
          </Chip>
        ))}
      </div>
    );
  },
};

export const ChipsSelecionaveis: Story = {
  render: () => (
    // biome-ignore lint/a11y/useSemanticElements: grupo de filtros, não um fieldset de formulário
    <div role="group" aria-label="Filtrar por situação" style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      <Chip defaultSelected>Abertos</Chip>
      <Chip defaultSelected={false}>Fechados</Chip>
      <Chip defaultSelected={false} disabled>
        Arquivados
      </Chip>
    </div>
  ),
};

export const ChipSelecionavelERemovivel: Story = {
  render: () => (
    <Chip defaultSelected onRemove={() => {}}>
      Cliente: Ana
    </Chip>
  ),
};
