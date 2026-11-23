import type { Meta, StoryObj } from "@storybook/react-vite";
import { Field } from "../field/field";
import { Textarea } from "./textarea";

const meta = {
  title: "Formulários/Textarea",
  component: Textarea,
  args: { "aria-label": "Observações", placeholder: "Escreva aqui" },
  decorators: [(Story) => <div style={{ maxWidth: 420 }}>{Story()}</div>],
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Padrao: Story = {};
export const AutoAltura: Story = {
  args: { autoResize: true, defaultValue: "Cresce conforme você digita.\nExperimente quebrar várias linhas.", style: { maxHeight: 240 } },
};
export const Invalido: Story = { args: { invalid: true, defaultValue: "texto com problema" } };
export const Desabilitado: Story = { args: { disabled: true, defaultValue: "Não editável" } };
export const SomenteLeitura: Story = { args: { readOnly: true, defaultValue: "Somente leitura" } };

export const NoField: Story = {
  render: (args) => (
    <Field label="Observações" description="Até 500 caracteres." error="Informe o motivo.">
      <Textarea {...args} aria-label={undefined} />
    </Field>
  ),
};
