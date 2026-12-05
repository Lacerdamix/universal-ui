import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { SelectCard } from "./select-card";

// Dados inventados para as histórias.
const meta = {
  title: "Formulários/SelectCard",
  component: SelectCard,
  args: { title: "Ana Exemplo", description: "4 anos · Sala 2" },
  argTypes: { type: { control: "inline-radio", options: ["checkbox", "radio"] } },
  decorators: [(Story) => <div style={{ maxWidth: 420 }}>{Story()}</div>],
} satisfies Meta<typeof SelectCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Padrao: Story = {};

export const Marcado: Story = { args: { defaultChecked: true } };

export const Desabilitado: Story = { args: { disabled: true, description: "Já entrou às 9h40" } };

const Iniciais = ({ texto }: { texto: string }) => (
  <span aria-hidden="true" className="grid size-11 place-items-center rounded-full bg-uui-muted font-uui text-sm font-semibold text-uui-muted-foreground">
    {texto}
  </span>
);

/** Check-in de irmãos: vários marcados de uma vez. */
export const VariasEscolhas: Story = {
  render: () => {
    const [marcados, setMarcados] = useState(["ana", "beto"]);
    const alternar = (id: string) => setMarcados((m) => (m.includes(id) ? m.filter((x) => x !== id) : [...m, id]));
    const criancas = [
      { id: "ana", nome: "Ana Exemplo", info: "4 anos · Sala 2" },
      { id: "beto", nome: "Beto Exemplo", info: "7 anos · Sala 4" },
      { id: "caio", nome: "Caio Exemplo", info: "2 anos · Berçário" },
    ];
    return (
      <fieldset style={{ display: "grid", gap: 8, border: 0, padding: 0, margin: 0 }}>
        <legend className="mb-2 font-uui text-sm font-medium text-uui-foreground">Quem vai entrar</legend>
        {criancas.map((c) => (
          <SelectCard
            key={c.id}
            title={c.nome}
            description={c.info}
            media={<Iniciais texto={c.nome.slice(0, 1)} />}
            checked={marcados.includes(c.id)}
            onChange={() => alternar(c.id)}
          />
        ))}
      </fieldset>
    );
  },
};

/** Uma escolha só, como "quem está buscando". */
export const UmaEscolha: Story = {
  render: () => (
    <fieldset style={{ display: "grid", gap: 8, border: 0, padding: 0, margin: 0 }}>
      <legend className="mb-2 font-uui text-sm font-medium text-uui-foreground">Quem está buscando</legend>
      <SelectCard type="radio" name="quem" value="r1" title="Responsável 1" description="Autorização permanente" defaultChecked />
      <SelectCard type="radio" name="quem" value="r2" title="Responsável 2" description="Autorizado só hoje" />
    </fieldset>
  ),
};
