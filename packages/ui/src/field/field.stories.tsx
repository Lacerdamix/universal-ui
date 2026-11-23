import { zodResolver } from "@hookform/resolvers/zod";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "../button/button";
import { Input } from "../input/input";
import { Field } from "./field";

const meta = {
  title: "Formulários/Field",
  component: Field,
  args: { label: "E-mail", children: <Input type="email" placeholder="voce@exemplo.com" /> },
  decorators: [(Story) => <div style={{ maxWidth: 360 }}>{Story()}</div>],
} satisfies Meta<typeof Field>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Padrao: Story = {};
export const ComAjuda: Story = { args: { description: "Usamos só para avisos da sua conta." } };
export const Obrigatorio: Story = { args: { required: true } };
export const ComErro: Story = { args: { error: "Informe um e-mail válido." } };
export const Desabilitado: Story = { args: { disabled: true } };

const schema = z.object({
  nome: z.string().min(2, "Informe o nome completo."),
  email: z.email("Informe um e-mail válido."),
});

/** Formulário pequeno com React Hook Form e Zod. A biblioteca só mostra o erro; quem valida é o schema. */
export const ComReactHookForm: Story = {
  render: () => {
    const [enviado, setEnviado] = useState<string | null>(null);
    const {
      register,
      handleSubmit,
      formState: { errors, isSubmitting },
    } = useForm({ resolver: zodResolver(schema) });
    return (
      <form onSubmit={handleSubmit((dados) => setEnviado(JSON.stringify(dados)))} noValidate style={{ display: "grid", gap: 16 }}>
        <Field label="Nome" required error={errors.nome?.message}>
          <Input autoComplete="name" {...register("nome")} />
        </Field>
        <Field label="E-mail" required error={errors.email?.message} description="Usamos só para avisos da sua conta.">
          <Input type="email" autoComplete="email" {...register("email")} />
        </Field>
        <Button type="submit" loading={isSubmitting}>
          Cadastrar
        </Button>
        {enviado && <output>Enviado: {enviado}</output>}
      </form>
    );
  },
};
