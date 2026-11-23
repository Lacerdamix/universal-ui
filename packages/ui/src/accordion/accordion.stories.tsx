import type { Meta, StoryObj } from "@storybook/react-vite";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./accordion";

const meta = {
  title: "Fundamentais/Accordion",
  component: Accordion,
  args: { multiple: false, disabled: false },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: "32rem" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

const perguntas = [
  ["entrega", "Qual é o prazo de entrega?", "De 3 a 7 dias úteis para capitais e até 12 dias úteis para as demais cidades."],
  ["troca", "Posso trocar um produto?", "Sim, em até 30 dias depois do recebimento, desde que o produto esteja sem uso e na embalagem original."],
  ["pagamento", "Quais formas de pagamento vocês aceitam?", "Pix, boleto e cartão de crédito em até 12 vezes."],
] as const;

/** Simples: abrir uma seção fecha a outra. */
export const Padrao: Story = {
  args: { defaultValue: ["entrega"] },
  render: (args) => (
    <Accordion {...args}>
      {perguntas.map(([value, pergunta, resposta]) => (
        <AccordionItem key={value} value={value}>
          <AccordionTrigger>{pergunta}</AccordionTrigger>
          <AccordionContent>{resposta}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  ),
};

/** Múltiplo: várias seções abertas ao mesmo tempo. */
export const Multiplo: Story = {
  args: { multiple: true, defaultValue: ["entrega", "troca"] },
  render: Padrao.render,
};

export const ItemDesabilitado: Story = {
  render: (args) => (
    <Accordion {...args}>
      <AccordionItem value="dados">
        <AccordionTrigger>Dados da empresa</AccordionTrigger>
        <AccordionContent>Razão social, CNPJ e endereço.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="fiscal" disabled>
        <AccordionTrigger>Configuração fiscal (indisponível no seu plano)</AccordionTrigger>
        <AccordionContent>Regime tributário e certificados.</AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
};
