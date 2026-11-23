import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../button/button";
import { ToastProvider, toast } from "./toast";

const meta = {
  title: "Fundamentais/Toast",
  component: ToastProvider,
  argTypes: {
    position: { control: "select", options: ["top-left", "top-center", "top-right", "bottom-left", "bottom-center", "bottom-right"] },
  },
  args: { position: "bottom-right", limit: 3, duration: 5000 },
  decorators: [
    (Story) => (
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", minHeight: "16rem", alignContent: "flex-start" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ToastProvider>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Um provider na raiz e `toast()` de qualquer lugar. */
export const Padrao: Story = {
  render: (args) => (
    <ToastProvider {...args}>
      <Button variant="outline" onClick={() => toast("Rascunho salvo", { description: "Suas alterações ficam guardadas neste dispositivo." })}>
        Mostrar toast
      </Button>
    </ToastProvider>
  ),
};

/** Cada tipo tem cor e ícone próprios. Erro interrompe o leitor de tela; os outros esperam a vez. */
export const Tipos: Story = {
  render: (args) => (
    <ToastProvider {...args}>
      <Button variant="outline" onClick={() => toast.success("Pedido criado", { description: "Número 1042." })}>
        Sucesso
      </Button>
      <Button variant="outline" onClick={() => toast.error("Não foi possível salvar", { description: "Verifique a conexão e tente de novo." })}>
        Erro
      </Button>
      <Button variant="outline" onClick={() => toast.warning("Estoque baixo", { description: "Restam 3 unidades." })}>
        Aviso
      </Button>
      <Button variant="outline" onClick={() => toast.info("Nova versão disponível")}>
        Info
      </Button>
    </ToastProvider>
  ),
};

/** Ação dentro do toast: desfazer fecha o toast e chama o `onClick`. */
export const ComAcao: Story = {
  render: (args) => (
    <ToastProvider {...args}>
      <Button
        variant="outline"
        onClick={() => toast("Conversa arquivada", { action: { label: "Desfazer", onClick: () => toast.success("Conversa restaurada") } })}
      >
        Arquivar conversa
      </Button>
    </ToastProvider>
  ),
};

/** Dispare vários: a pilha recolhe atrás do mais novo e abre ao passar o mouse ou focar com F6. */
export const Empilhamento: Story = {
  args: { limit: 4 },
  render: (args) => {
    let n = 0;
    return (
      <ToastProvider {...args}>
        <Button
          variant="outline"
          onClick={() => {
            n += 1;
            toast(`Notificação ${n}`, {
              description: n % 2 ? "Texto curto." : "Um texto mais longo, que ocupa duas linhas para mostrar toasts de alturas diferentes na pilha.",
            });
          }}
        >
          Empilhar mais um
        </Button>
        <Button variant="ghost" onClick={() => toast.dismiss()}>
          Fechar todos
        </Button>
      </ToastProvider>
    );
  },
};

/** Um toast só acompanha a chamada: carregando, depois sucesso ou erro. */
export const Promessa: Story = {
  render: (args) => (
    <ToastProvider {...args}>
      <Button
        variant="outline"
        onClick={() =>
          void toast.promise(new Promise<number>((resolve) => setTimeout(() => resolve(128), 1500)), {
            loading: "Importando planilha",
            success: (linhas) => `${linhas} linhas importadas`,
            error: "A importação falhou",
          })
        }
      >
        Importar
      </Button>
    </ToastProvider>
  ),
};

/** `duration: 0` mantém o toast até a pessoa fechar. */
export const SemTempo: Story = {
  render: (args) => (
    <ToastProvider {...args}>
      <Button
        variant="outline"
        onClick={() => toast.warning("Sua sessão expira em 2 minutos", { duration: 0, action: { label: "Continuar", onClick: () => {} } })}
      >
        Mostrar aviso fixo
      </Button>
    </ToastProvider>
  ),
};
