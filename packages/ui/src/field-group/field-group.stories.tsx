import type { Meta, StoryObj } from "@storybook/react-vite";
import { Field } from "../field/field";
import { Input } from "../input/input";
import { FieldGroup } from "./field-group";

const campos = (
  <>
    <Field label="CEP">
      <Input inputMode="numeric" autoComplete="postal-code" />
    </Field>
    <Field label="Rua">
      <Input autoComplete="address-line1" />
    </Field>
    <Field label="Número">
      <Input inputMode="numeric" />
    </Field>
    <Field label="Complemento">
      <Input autoComplete="address-line2" />
    </Field>
    <Field label="Cidade">
      <Input autoComplete="address-level2" />
    </Field>
    <Field label="Estado">
      <Input autoComplete="address-level1" />
    </Field>
  </>
);

const meta = {
  title: "Formulários/FieldGroup",
  component: FieldGroup,
  args: { legend: "Endereço de entrega", description: "Usado na nota fiscal e na etiqueta de envio.", children: campos },
  argTypes: { columns: { control: "inline-radio", options: [1, 2, 3, 4] } },
} satisfies Meta<typeof FieldGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Padrao: Story = {};
export const UmaColuna: Story = { args: { columns: 1 } };
export const TresColunas: Story = { args: { columns: 3 } };
export const QuatroColunas: Story = { args: { columns: 4 } };
export const SemDescricao: Story = { args: { description: undefined } };
export const LegendOculto: Story = { args: { hideLegend: true, description: undefined } };
export const Desabilitado: Story = { args: { disabled: true } };

/** A grade responde à largura do grupo: dentro de uma coluna estreita os campos empilham, mesmo em tela larga. */
export const EmEspacoEstreito: Story = {
  decorators: [(Story) => <div style={{ maxWidth: 320 }}>{Story()}</div>],
};

export const CampoNaLinhaInteira: Story = {
  args: {
    legend: "Contato",
    description: undefined,
    children: (
      <>
        <Field label="Nome">
          <Input autoComplete="given-name" />
        </Field>
        <Field label="Sobrenome">
          <Input autoComplete="family-name" />
        </Field>
        <Field label="E-mail" style={{ gridColumn: "1 / -1" }}>
          <Input type="email" autoComplete="email" />
        </Field>
      </>
    ),
  },
};
