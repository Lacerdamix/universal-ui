import { zodResolver } from "@hookform/resolvers/zod";
import {
  Button,
  DataTable,
  type DataTableColumn,
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
  Field,
  Input,
} from "@lacerdamix/ui";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

interface Voluntario {
  id: string;
  nome: string;
  email: string;
  equipe: string;
}

// Dados e regras ficam no app. A biblioteca só recebe dados e devolve eventos.
const inicial: Voluntario[] = [
  { id: "1", nome: "Ana Souza", email: "ana@exemplo.com", equipe: "Recepção" },
  { id: "2", nome: "Bruno Lima", email: "bruno@exemplo.com", equipe: "Louvor" },
  { id: "3", nome: "Carla Dias", email: "carla@exemplo.com", equipe: "Mídia" },
  { id: "4", nome: "Diego Alves", email: "diego@exemplo.com", equipe: "Kids" },
  { id: "5", nome: "Elisa Ramos", email: "elisa@exemplo.com", equipe: "Recepção" },
  { id: "6", nome: "Fábio Nunes", email: "fabio@exemplo.com", equipe: "Mídia" },
  { id: "7", nome: "Gabi Torres", email: "gabi@exemplo.com", equipe: "Louvor" },
];

const columns: Array<DataTableColumn<Voluntario>> = [
  { id: "nome", header: "Nome", accessor: (v) => v.nome, sortable: true },
  { id: "email", header: "E-mail", accessor: (v) => v.email },
  { id: "equipe", header: "Equipe", accessor: (v) => v.equipe, sortable: true },
];

const schema = z.object({
  nome: z.string().min(2, "Informe o nome completo."),
  email: z.email("Informe um e-mail válido."),
  equipe: z.string().min(1, "Informe a equipe."),
});
type Form = z.infer<typeof schema>;

const controlLabel = "grid gap-1 text-xs text-uui-muted-foreground";
const controlSelect = "h-uui-control-sm rounded-uui-md border border-uui-input bg-uui-surface-elevated text-sm text-uui-foreground";

function useRootAttribute(name: "theme" | "mode" | "density", initial: string) {
  const [value, setValue] = useState(initial);
  useEffect(() => {
    document.documentElement.dataset[name] = value;
  }, [name, value]);
  return [value, setValue] as const;
}

export function App() {
  const [theme, setTheme] = useRootAttribute("theme", "universal");
  const [mode, setMode] = useRootAttribute("mode", "light");
  const [density, setDensity] = useRootAttribute("density", "default");
  const [voluntarios, setVoluntarios] = useState(inicial);
  const [aberto, setAberto] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<Form>({ resolver: zodResolver(schema) });

  const salvar = handleSubmit((dados) => {
    setVoluntarios((lista) => [...lista, { id: String(Date.now()), ...dados }]);
    reset();
    setAberto(false);
  });

  return (
    <main className="mx-auto max-w-5xl p-4">
      <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="m-0 font-uui-display text-2xl font-uui-heading">Voluntários</h1>
          <p className="mt-1 text-uui-muted-foreground">App consumidor: mesmo código, três identidades.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <label className={controlLabel}>
            Tema
            <select className={controlSelect} value={theme} onChange={(e) => setTheme(e.target.value)}>
              <option value="universal">Universal</option>
              <option value="bn">BN Institutional</option>
              <option value="exemplo">Exemplo (fictício)</option>
            </select>
          </label>
          <label className={controlLabel}>
            Modo
            <select className={controlSelect} value={mode} onChange={(e) => setMode(e.target.value)}>
              <option value="light">Claro</option>
              <option value="dark">Escuro</option>
            </select>
          </label>
          <label className={controlLabel}>
            Densidade
            <select className={controlSelect} value={density} onChange={(e) => setDensity(e.target.value)}>
              <option value="comfortable">Comfortable</option>
              <option value="default">Default</option>
              <option value="compact">Compact</option>
            </select>
          </label>
        </div>
      </header>

      <DataTable
        label="Voluntários"
        data={voluntarios}
        columns={columns}
        getRowId={(v) => v.id}
        searchable
        selectable
        pageSize={5}
        bulkActions={(rows) => (
          <Button size="sm" variant="danger" onClick={() => setVoluntarios((lista) => lista.filter((v) => !rows.includes(v)))}>
            Remover
          </Button>
        )}
        toolbar={
          <Button size="sm" onClick={() => setAberto(true)}>
            Novo voluntário
          </Button>
        }
      />

      <Dialog open={aberto} onOpenChange={setAberto}>
        <DialogContent>
          <DialogTitle>Novo voluntário</DialogTitle>
          <DialogDescription>Os dados ficam só nesta página de demonstração.</DialogDescription>
          <form onSubmit={salvar} noValidate>
            <DialogBody className="grid gap-4">
              <Field label="Nome" required error={errors.nome?.message}>
                <Input autoComplete="name" {...register("nome")} />
              </Field>
              <Field label="E-mail" required error={errors.email?.message}>
                <Input type="email" autoComplete="email" {...register("email")} />
              </Field>
              <Field label="Equipe" required error={errors.equipe?.message}>
                <Input {...register("equipe")} />
              </Field>
            </DialogBody>
            <DialogFooter className="mt-4">
              <DialogClose render={<Button variant="outline" />}>Cancelar</DialogClose>
              <Button type="submit">Salvar</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </main>
  );
}
