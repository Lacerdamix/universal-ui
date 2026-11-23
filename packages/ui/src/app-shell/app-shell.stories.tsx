import type { Meta, StoryObj } from "@storybook/react-vite";
import { type ComponentProps, useState } from "react";
import { Button } from "../button/button";
import { AppShell, Sidebar, SidebarFooter, SidebarGroup, SidebarHeader, SidebarItem, SidebarNav, Topbar } from "./app-shell";

const meta = {
  title: "Navegação/AppShell",
  component: AppShell,
  parameters: { layout: "fullscreen" },
  args: { children: null },
} satisfies Meta<typeof AppShell>;

export default meta;
type Story = StoryObj<typeof meta>;

const Icone = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

const itens = [
  {
    grupo: "Geral",
    itens: [
      { id: "inicio", rotulo: "Início", d: "M3 11l9-8 9 8v10h-6v-6H9v6H3z" },
      { id: "agenda", rotulo: "Agenda", d: "M4 6h16v15H4zM4 10h16M8 3v4M16 3v4" },
    ],
  },
  {
    grupo: "Cadastros",
    itens: [
      { id: "pessoas", rotulo: "Pessoas", d: "M16 20v-2a4 4 0 00-8 0v2M12 11a4 4 0 100-8 4 4 0 000 8z", sufixo: "128" },
      { id: "grupos", rotulo: "Grupos", d: "M4 5h7v7H4zM13 5h7v7h-7zM4 14h7v6H4zM13 14h7v6h-7z" },
      { id: "relatorios", rotulo: "Relatórios", d: "M5 20V10M12 20V4M19 20v-7" },
    ],
  },
];

function Menu({ atual, onNavegar }: { atual: string; onNavegar: (id: string) => void }) {
  return (
    <Sidebar>
      <SidebarHeader>
        <Icone d="M12 3l9 5v8l-9 5-9-5V8z" />
        <strong>Vereda</strong>
      </SidebarHeader>
      <SidebarNav>
        {itens.map((grupo) => (
          <SidebarGroup key={grupo.grupo} label={grupo.grupo}>
            {grupo.itens.map((item) => (
              <SidebarItem
                key={item.id}
                href={`#${item.id}`}
                icon={<Icone d={item.d} />}
                suffix={"sufixo" in item ? item.sufixo : undefined}
                current={atual === item.id}
                onClick={() => onNavegar(item.id)}
              >
                {item.rotulo}
              </SidebarItem>
            ))}
          </SidebarGroup>
        ))}
      </SidebarNav>
      <SidebarFooter>
        <Icone d="M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0" />
        <span>Maria Aparecida</span>
      </SidebarFooter>
    </Sidebar>
  );
}

function Exemplo(args: Partial<ComponentProps<typeof AppShell>>) {
  const [atual, setAtual] = useState("pessoas");
  const rotulo = itens.flatMap((g) => g.itens).find((i) => i.id === atual)?.rotulo;
  return (
    <AppShell
      {...args}
      sidebar={<Menu atual={atual} onNavegar={setAtual} />}
      topbar={
        <Topbar
          actions={
            <Button variant="outline" size="sm">
              Sair
            </Button>
          }
        >
          {rotulo}
        </Topbar>
      }
    >
      <h1 style={{ marginTop: 0 }}>{rotulo}</h1>
      {Array.from({ length: 12 }, (_, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: lista estática de exemplo
        <p key={i}>Conteúdo da página. Aperte Tab logo ao carregar para ver o link "Pular para o conteúdo".</p>
      ))}
    </AppShell>
  );
}

/** No desktop o botão da barra recolhe o menu para só ícones. Estreite a janela para ver o painel do celular. */
export const Padrao: Story = { render: (args) => <Exemplo {...args} /> };

export const Recolhido: Story = { args: { defaultCollapsed: true }, render: (args) => <Exemplo {...args} /> };

/** Em 360px o menu lateral vira painel deslizante, aberto pelo botão de menu. */
export const Celular: Story = {
  globals: { viewport: { value: "mobile1", isRotated: false } },
  render: (args) => <Exemplo {...args} />,
};

/** Aplicação sem menu lateral: só barra do topo e conteúdo. */
export const SemMenuLateral: Story = {
  render: () => (
    <AppShell topbar={<Topbar actions={<Button size="sm">Entrar</Button>}>Portal</Topbar>}>
      <h1 style={{ marginTop: 0 }}>Portal</h1>
      <p>Conteúdo.</p>
    </AppShell>
  ),
};
