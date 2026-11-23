import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Field } from "../field/field";
import { OtpInput } from "./otp-input";

const meta = {
  title: "Formulários/OtpInput",
  component: OtpInput,
  args: { "aria-label": "Código de verificação" },
  argTypes: {
    validationType: { control: "select", options: ["numeric", "alpha", "alphanumeric", "none"] },
    size: { control: "inline-radio", options: ["md", "lg"] },
  },
} satisfies Meta<typeof OtpInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Padrao: Story = {};
export const QuatroCasas: Story = { args: { length: 4, size: "lg" } };
export const Alfanumerico: Story = { args: { validationType: "alphanumeric", defaultValue: "a1b" } };
export const Mascarado: Story = { args: { mask: true, defaultValue: "1234" } };
export const Invalido: Story = { args: { invalid: true, defaultValue: "123456" } };
export const Desabilitado: Story = { args: { disabled: true, defaultValue: "123" } };
export const SomenteLeitura: Story = { args: { readOnly: true, defaultValue: "123456" } };

/** O componente só avisa quando o código está completo; conferir é com a aplicação. */
export const NoField: Story = {
  render: (args) => {
    const [completo, setCompleto] = useState<string | null>(null);
    return (
      <Field label="Código de verificação" description={completo ? `Código completo: ${completo}` : "Enviamos 6 dígitos por SMS. Você pode colar o código."}>
        <OtpInput {...args} aria-label={undefined} onValueChange={() => setCompleto(null)} onValueComplete={setCompleto} />
      </Field>
    );
  },
};
