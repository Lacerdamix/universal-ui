import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../button/button";
import { Alert } from "./alert";

const meta = {
  title: "Fundamentais/Alert",
  component: Alert,
  args: { title: "Fatura disponível", children: "A fatura de novembro já pode ser consultada." },
  argTypes: { variant: { control: "inline-radio", options: ["info", "success", "warning", "error"] } },
  decorators: [(Story) => <div style={{ maxWidth: 560 }}>{Story()}</div>],
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Padrao: Story = {};

/** Cada variante tem um ícone de silhueta própria, além da cor. */
export const Variantes: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 12 }}>
      <Alert variant="info" title="Manutenção programada">
        O sistema fica fora do ar no domingo, das 2h às 4h.
      </Alert>
      <Alert variant="success" title="Pagamento confirmado">
        O recibo foi enviado para o seu e-mail.
      </Alert>
      <Alert variant="warning" title="Plano perto do limite">
        Você usou 90% do armazenamento.
      </Alert>
      <Alert variant="error" title="Não foi possível salvar">
        Confira a conexão e tente de novo.
      </Alert>
    </div>
  ),
};

export const SoDescricao: Story = { args: { title: undefined } };

export const ComAcao: Story = {
  args: {
    variant: "warning",
    title: "Plano perto do limite",
    children: "Você usou 90% do armazenamento.",
    action: (
      <Button size="sm" variant="outline">
        Ver planos
      </Button>
    ),
  },
};

/** Some ao clicar no X e avisa a aplicação por onDismiss. */
export const Dispensavel: Story = { args: { dismissible: true } };

export const AcaoEDispensavel: Story = {
  args: {
    variant: "error",
    title: "Não foi possível salvar",
    children: "Confira a conexão e tente de novo.",
    dismissible: true,
    action: (
      <Button size="sm" variant="outline">
        Tentar de novo
      </Button>
    ),
  },
};
