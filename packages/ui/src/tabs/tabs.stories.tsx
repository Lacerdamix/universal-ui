import type { Meta, StoryObj } from "@storybook/react-vite";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./tabs";

const meta = {
  title: "Fundamentais/Tabs",
  component: Tabs,
  argTypes: { orientation: { control: "inline-radio", options: ["horizontal", "vertical"] } },
  args: { orientation: "horizontal", defaultValue: "geral" },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Padrao: Story = {
  render: (args) => (
    <Tabs {...args}>
      <TabsList aria-label="Configurações da conta">
        <TabsTrigger value="geral">Geral</TabsTrigger>
        <TabsTrigger value="seguranca">Segurança</TabsTrigger>
        <TabsTrigger value="cobranca">Cobrança</TabsTrigger>
        <TabsTrigger value="api" disabled>
          API
        </TabsTrigger>
      </TabsList>
      <TabsContent value="geral">Nome, e-mail e idioma da conta.</TabsContent>
      <TabsContent value="seguranca">Senha e verificação em duas etapas.</TabsContent>
      <TabsContent value="cobranca">Plano atual, faturas e forma de pagamento.</TabsContent>
      <TabsContent value="api">Chaves de API.</TabsContent>
    </Tabs>
  ),
};

export const Vertical: Story = {
  args: { orientation: "vertical" },
  render: Padrao.render,
};

/** Muitas abas numa tela estreita: a lista rola de lado em vez de quebrar. */
export const RolagemNoCelular: Story = {
  args: { defaultValue: "jan" },
  render: (args) => (
    <div style={{ maxWidth: "20rem" }}>
      <Tabs {...args}>
        <TabsList aria-label="Mês">
          {["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"].map((mes) => (
            <TabsTrigger key={mes} value={mes}>
              {mes.toUpperCase()}
            </TabsTrigger>
          ))}
        </TabsList>
        {["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"].map((mes) => (
          <TabsContent key={mes} value={mes}>
            Lançamentos de {mes}.
          </TabsContent>
        ))}
      </Tabs>
    </div>
  ),
};

/** A aba ativa ao receber o foco pelas setas, sem precisar de Enter. */
export const AtivaAoFocar: Story = {
  render: (args) => (
    <Tabs {...args}>
      <TabsList activateOnFocus aria-label="Período">
        <TabsTrigger value="geral">Hoje</TabsTrigger>
        <TabsTrigger value="semana">Semana</TabsTrigger>
        <TabsTrigger value="mes">Mês</TabsTrigger>
      </TabsList>
      <TabsContent value="geral">Vendas de hoje.</TabsContent>
      <TabsContent value="semana">Vendas da semana.</TabsContent>
      <TabsContent value="mes">Vendas do mês.</TabsContent>
    </Tabs>
  ),
};
