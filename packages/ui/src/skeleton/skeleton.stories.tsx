import type { Meta, StoryObj } from "@storybook/react-vite";
import { Skeleton } from "./skeleton";

const meta = {
  title: "Fundamentais/Skeleton",
  component: Skeleton,
  argTypes: { shape: { control: "inline-radio", options: ["line", "circle", "block"] } },
  decorators: [(Story) => <div style={{ maxWidth: 360 }}>{Story()}</div>],
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Padrao: Story = {};

export const Formas: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 12 }}>
      <Skeleton shape="line" />
      <Skeleton shape="circle" />
      <Skeleton shape="block" />
    </div>
  ),
};

/** Montagem típica: o contêiner avisa o leitor de tela com aria-busy. */
export const CartaoCarregando: Story = {
  render: () => (
    <div aria-busy="true" style={{ display: "flex", gap: 12, alignItems: "center" }}>
      <Skeleton shape="circle" width={48} />
      <div style={{ flex: 1, display: "grid", gap: 8 }}>
        <Skeleton width="60%" />
        <Skeleton width="90%" />
      </div>
    </div>
  ),
};
