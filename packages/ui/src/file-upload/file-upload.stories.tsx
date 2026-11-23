import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Field } from "../field/field";
import { FileUpload } from "./file-upload";

const meta = {
  title: "Formulários/FileUpload",
  component: FileUpload,
  args: { hint: "PDF ou imagem, até 10 MB" },
  decorators: [(Story) => <div style={{ maxWidth: 420 }}>{Story()}</div>],
} satisfies Meta<typeof FileUpload>;

export default meta;
type Story = StoryObj<typeof meta>;

const exemplo = [
  new File(["a".repeat(184_320)], "contrato-assinado.pdf", { type: "application/pdf" }),
  new File(["a".repeat(2_400_000)], "foto-do-documento.png", { type: "image/png" }),
];

export const Padrao: Story = {};
export const VariosArquivos: Story = { args: { multiple: true } };
export const SoImagens: Story = { args: { accept: "image/*", multiple: true, hint: "Só imagens. Outros formatos são recusados." } };
export const ComArquivos: Story = { args: { multiple: true, value: exemplo } };
export const Invalido: Story = { args: { invalid: true } };
export const Desabilitado: Story = { args: { disabled: true, multiple: true, value: exemplo } };

/** O componente devolve os File e avisa o que recusou; limite de tamanho e envio são da aplicação. */
export const NoField: Story = {
  render: (args) => {
    const [arquivos, setArquivos] = useState<File[]>([]);
    const [recusados, setRecusados] = useState<string[]>([]);
    return (
      <Field
        label="Comprovantes"
        required
        description={`${arquivos.length} arquivo(s) escolhido(s).`}
        error={recusados.length > 0 ? `Formato não aceito: ${recusados.join(", ")}` : undefined}
      >
        <FileUpload
          {...args}
          multiple
          accept=".pdf,image/*"
          value={arquivos}
          onValueChange={(files) => {
            setArquivos(files);
            setRecusados([]);
          }}
          onReject={(files) => setRecusados(files.map((f) => f.name))}
        />
      </Field>
    );
  },
};
