import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../button/button";
import { Field } from "../field/field";
import { Input } from "../input/input";
import { ActionBar } from "./action-bar";

const acoes = (
  <>
    <Button variant="outline">Cancelar</Button>
    <Button>Salvar alterações</Button>
  </>
);

const meta = {
  title: "Navegação/ActionBar",
  component: ActionBar,
  args: { children: acoes, info: "3 alterações não salvas" },
  argTypes: { position: { control: "inline-radio", options: ["bottom", "top"] } },
} satisfies Meta<typeof ActionBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Padrao: Story = { args: { sticky: false } };

/** Formulário longo: a barra fica presa na base da área que rola. */
export const FormularioLongo: Story = {
  render: (args) => (
    <form style={{ height: 360, overflow: "auto", border: "1px solid var(--uui-border)" }} onSubmit={(e) => e.preventDefault()}>
      <div style={{ display: "grid", gap: 16, padding: 16 }}>
        {Array.from({ length: 10 }, (_, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: lista estática de exemplo
          <Field key={i} label={`Campo ${i + 1}`}>
            <Input />
          </Field>
        ))}
      </div>
      <ActionBar {...args} />
    </form>
  ),
};

/** No topo: barra de ferramentas presa, por exemplo ações sobre itens selecionados. */
export const NoTopo: Story = {
  args: {
    position: "top",
    label: "Ações em lote",
    info: "2 selecionados",
    children: (
      <>
        <Button variant="outline" size="sm">
          Arquivar
        </Button>
        <Button variant="danger" size="sm">
          Excluir
        </Button>
      </>
    ),
  },
  render: (args) => (
    <div style={{ height: 300, overflow: "auto", border: "1px solid var(--uui-border)" }}>
      <ActionBar {...args} />
      {Array.from({ length: 20 }, (_, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: lista estática de exemplo
        <p key={i} style={{ margin: 16 }}>
          Item {i + 1}
        </p>
      ))}
    </div>
  ),
};

/** Em 360px as ações ocupam a largura toda. */
export const Celular: Story = { args: { sticky: false }, decorators: [(Story) => <div style={{ width: 328 }}>{Story()}</div>] };
