import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ComponentProps } from "react";
import { Link } from "./link";

const meta = {
  title: "Fundamentais/Link",
  component: Link,
  args: { href: "#pedidos", children: "Ver pedidos" },
} satisfies Meta<typeof Link>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Padrao: Story = {};

/** Abre em nova aba, com ícone e aviso para leitor de tela. */
export const Externo: Story = { args: { href: "https://example.com", external: true, children: "Documentação" } };

export const NoMeioDoTexto: Story = {
  render: () => (
    <p style={{ maxWidth: 420, margin: 0 }}>
      Ao continuar você aceita os <Link href="#termos">termos de uso</Link> e a{" "}
      <Link href="https://example.com/privacidade" external>
        política de privacidade
      </Link>
      .
    </p>
  ),
};

/** Faz o papel do Link de um roteador (React Router, Next.js, TanStack Router). */
function RouterLink({ to, ...props }: { to: string } & Omit<ComponentProps<"a">, "href">) {
  return <a href={`#rota:${to}`} {...props} />;
}

/** Com `render`, quem navega é o link do roteador; o estilo e as props continuam os do Link. */
export const ComRoteador: Story = {
  args: { href: undefined, render: <RouterLink to="/pedidos" />, children: "Pedidos" },
};
