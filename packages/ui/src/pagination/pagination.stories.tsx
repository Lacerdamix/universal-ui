import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Pagination } from "./pagination";

const meta = {
  title: "Navegação/Pagination",
  component: Pagination,
  args: { page: 1, pageCount: 12, onPageChange: () => {} },
  render: (args) => {
    const [page, setPage] = useState(args.page);
    return <Pagination {...args} page={page} onPageChange={setPage} />;
  },
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Padrao: Story = {};
export const NoMeio: Story = { args: { page: 6 } };
export const PoucasPaginas: Story = { args: { pageCount: 3 } };
export const MaisVizinhas: Story = { args: { page: 6, siblings: 2 } };
