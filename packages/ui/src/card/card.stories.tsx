import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../button/button";
import { Field } from "../field/field";
import { Input } from "../input/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./card";

const meta = {
  title: "Fundamentais/Card",
  component: Card,
  decorators: [(Story) => <div style={{ maxWidth: 400 }}>{Story()}</div>],
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Padrao: Story = {
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <CardTitle>Plano Equipe</CardTitle>
        <CardDescription>Até 10 pessoas, com suporte por e-mail.</CardDescription>
      </CardHeader>
      <CardContent>Renova em 12 de dezembro. Você pode mudar de plano quando quiser.</CardContent>
      <CardFooter>
        <Button variant="outline">Cancelar plano</Button>
        <Button>Mudar de plano</Button>
      </CardFooter>
    </Card>
  ),
};

export const SoConteudo: Story = {
  render: (args) => (
    <Card {...args}>
      <CardContent>Um cartão pode ter só o corpo.</CardContent>
    </Card>
  ),
};

/** O nível do título acompanha a página: aqui é um h2. */
export const ComFormulario: Story = {
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        {/* biome-ignore lint/a11y/useHeadingContent: o conteúdo vem dos filhos de CardTitle */}
        <CardTitle render={<h2 />}>Convidar pessoa</CardTitle>
        <CardDescription>Ela recebe um e-mail com o link de acesso.</CardDescription>
      </CardHeader>
      <CardContent>
        <Field label="E-mail">
          <Input type="email" placeholder="pessoa@exemplo.com" />
        </Field>
      </CardContent>
      <CardFooter>
        <Button>Enviar convite</Button>
      </CardFooter>
    </Card>
  ),
};
