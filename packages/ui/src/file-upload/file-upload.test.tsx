import { zodResolver } from "@hookform/resolvers/zod";
import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { Field } from "../field/field";
import { expectNoA11yViolations } from "../test/a11y";
import { FileUpload } from "./file-upload";

const pdf = new File(["a".repeat(2048)], "contrato.pdf", { type: "application/pdf" });
const foto = new File(["abc"], "foto.png", { type: "image/png" });
const texto = new File(["oi"], "notas.txt", { type: "text/plain" });

const campo = (name: string | RegExp = /Arraste/) => screen.getByLabelText(name, { selector: "input" }) as HTMLInputElement;
const zona = () => campo().closest("label") as HTMLLabelElement;
const nomes = () =>
  within(screen.getByRole("list", { name: "Arquivos escolhidos" }))
    .getAllByRole("listitem")
    .map((li) => li.querySelector('[data-slot="file-upload-name"]')?.textContent);
const soltar = (files: File[]) => fireEvent.drop(zona(), { dataTransfer: { files } });

describe("FileUpload", () => {
  it("escolhe um arquivo pelo seletor, lista nome e tamanho e devolve o File", async () => {
    const ref = createRef<HTMLInputElement>();
    const onValueChange = vi.fn();
    render(<FileUpload ref={ref} onValueChange={onValueChange} hint="PDF até 10 MB" />);
    expect(ref.current).toBe(campo());
    expect(ref.current?.type).toBe("file");
    expect(screen.queryByRole("list")).toBeNull();
    await userEvent.upload(campo(), pdf);
    expect(onValueChange).toHaveBeenLastCalledWith([pdf]);
    expect(nomes()).toEqual(["contrato.pdf"]);
    expect(screen.getByRole("listitem").textContent).toContain("2 kB");
    expect(document.getElementById(campo().getAttribute("aria-describedby") ?? "")?.textContent).toBe("PDF até 10 MB");
  });

  it("sem multiple, um novo arquivo substitui o anterior", async () => {
    const onValueChange = vi.fn();
    render(<FileUpload onValueChange={onValueChange} />);
    await userEvent.upload(campo(), pdf);
    await userEvent.upload(campo(), foto);
    expect(nomes()).toEqual(["foto.png"]);
    expect(onValueChange).toHaveBeenLastCalledWith([foto]);
  });

  it("com multiple soma os arquivos sem repetir", async () => {
    const onValueChange = vi.fn();
    render(<FileUpload multiple onValueChange={onValueChange} />);
    expect(campo().multiple).toBe(true);
    await userEvent.upload(campo(), [pdf, foto]);
    await userEvent.upload(campo(), [foto, texto]);
    expect(nomes()).toEqual(["contrato.pdf", "foto.png", "notas.txt"]);
    expect(onValueChange).toHaveBeenLastCalledWith([pdf, foto, texto]);
  });

  it("remove pelo botão nomeado, devolve o foco ao campo e deixa escolher o mesmo arquivo de novo", async () => {
    const onValueChange = vi.fn();
    render(<FileUpload multiple onValueChange={onValueChange} />);
    await userEvent.upload(campo(), [pdf, foto]);
    await userEvent.click(screen.getByRole("button", { name: "Remover contrato.pdf" }));
    expect(nomes()).toEqual(["foto.png"]);
    expect(onValueChange).toHaveBeenLastCalledWith([foto]);
    expect(document.activeElement).toBe(campo());
    await userEvent.upload(campo(), pdf);
    expect(nomes()).toEqual(["foto.png", "contrato.pdf"]);
    await userEvent.click(screen.getByRole("button", { name: "Remover foto.png" }));
    await userEvent.click(screen.getByRole("button", { name: "Remover contrato.pdf" }));
    expect(screen.queryByRole("list")).toBeNull();
    expect(onValueChange).toHaveBeenLastCalledWith([]);
  });

  it("aceita arquivos soltos na área e sinaliza o arrasto", () => {
    const onValueChange = vi.fn();
    render(<FileUpload multiple onValueChange={onValueChange} />);
    fireEvent.dragOver(zona(), { dataTransfer: { files: [] } });
    expect(zona().hasAttribute("data-dragging")).toBe(true);
    fireEvent.dragLeave(zona());
    expect(zona().hasAttribute("data-dragging")).toBe(false);
    fireEvent.dragOver(zona(), { dataTransfer: { files: [] } });
    soltar([pdf, foto]);
    expect(zona().hasAttribute("data-dragging")).toBe(false);
    expect(nomes()).toEqual(["contrato.pdf", "foto.png"]);
    expect(onValueChange).toHaveBeenLastCalledWith([pdf, foto]);
  });

  it("recusa o que não bate com accept (extensão, tipo ou família) e o excedente sem multiple", () => {
    const onValueChange = vi.fn();
    const onReject = vi.fn();
    const { rerender } = render(<FileUpload multiple accept=".pdf, image/*" onValueChange={onValueChange} onReject={onReject} />);
    expect(campo().accept).toBe(".pdf, image/*");
    soltar([pdf, foto, texto]);
    expect(nomes()).toEqual(["contrato.pdf", "foto.png"]);
    expect(onReject).toHaveBeenLastCalledWith([texto]);
    soltar([texto]);
    expect(onValueChange).toHaveBeenCalledTimes(1);

    rerender(<FileUpload accept="text/plain" onValueChange={onValueChange} onReject={onReject} />);
    soltar([texto, pdf, new File(["x"], "outro.txt", { type: "text/plain" })]);
    expect(onValueChange).toHaveBeenLastCalledWith([texto]);
    expect(onReject.mock.lastCall?.[0].map((f: File) => f.name)).toEqual(["contrato.pdf", "outro.txt"]);
  });

  it("pelo teclado o campo recebe foco e o botão de remover é acionado com Enter", async () => {
    render(<FileUpload />);
    await userEvent.upload(campo(), pdf);
    campo().blur();
    await userEvent.tab();
    expect(document.activeElement).toBe(campo());
    await userEvent.tab();
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Remover contrato.pdf" }));
    await userEvent.keyboard("{Enter}");
    expect(screen.queryByRole("list")).toBeNull();
  });

  it("no modo controlado mostra o value e só muda quando ele muda", async () => {
    const onValueChange = vi.fn();
    const { rerender } = render(
      <FileUpload value={[pdf]} onValueChange={onValueChange} prompt="Solte o comprovante" removeLabel={(n) => `Tirar ${n}`} listLabel="Anexos" />,
    );
    expect(screen.getByLabelText("Solte o comprovante")).toBeTruthy();
    expect(within(screen.getByRole("list", { name: "Anexos" })).getByText("contrato.pdf")).toBeTruthy();
    await userEvent.click(screen.getByRole("button", { name: "Tirar contrato.pdf" }));
    expect(onValueChange).toHaveBeenLastCalledWith([]);
    expect(screen.getByText("contrato.pdf")).toBeTruthy();
    rerender(<FileUpload value={[]} onValueChange={onValueChange} />);
    expect(screen.queryByRole("list")).toBeNull();
  });

  it("desabilitado não aceita seleção, soltura nem remoção", async () => {
    const onValueChange = vi.fn();
    render(<FileUpload value={[pdf]} disabled onValueChange={onValueChange} />);
    expect(campo().disabled).toBe(true);
    await userEvent.upload(campo(), foto);
    fireEvent.dragOver(zona(), { dataTransfer: { files: [] } });
    expect(zona().hasAttribute("data-dragging")).toBe(false);
    soltar([foto]);
    await userEvent.click(screen.getByRole("button", { name: "Remover contrato.pdf" }));
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("liga-se ao Field (nome, descrição, erro, obrigatório, desabilitado)", () => {
    const { rerender } = render(
      <Field label="Comprovante" description="Envie o recibo." error="Anexe o comprovante." required>
        <FileUpload hint="PDF ou imagem" />
      </Field>,
    );
    const input = campo(/Comprovante/);
    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(input.getAttribute("aria-required")).toBe("true");
    expect(input.required).toBe(false); // o required nativo travaria o envio: o input é esvaziado a cada escolha
    const textos = (input.getAttribute("aria-describedby") ?? "").split(" ").map((id) => document.getElementById(id)?.textContent);
    expect(textos).toEqual(["Envie o recibo.", "Anexe o comprovante.", "PDF ou imagem"]);
    expect(input.closest("label")?.hasAttribute("data-invalid")).toBe(true);
    rerender(
      <Field label="Comprovante" disabled>
        <FileUpload />
      </Field>,
    );
    expect(campo(/Comprovante/).disabled).toBe(true);
  });

  it("funciona com Controller do React Hook Form e erro do Zod", async () => {
    const schema = z.object({ anexos: z.array(z.instanceof(File)).min(1, "Anexe pelo menos um arquivo.") });
    const onValid = vi.fn();
    function Form() {
      const { control, handleSubmit, formState } = useForm({ resolver: zodResolver(schema), defaultValues: { anexos: [] as File[] } });
      return (
        <form onSubmit={handleSubmit(onValid)} noValidate>
          <Field label="Anexos" error={formState.errors.anexos?.message}>
            <Controller
              name="anexos"
              control={control}
              render={({ field }) => <FileUpload ref={field.ref} multiple value={field.value} onValueChange={field.onChange} />}
            />
          </Field>
          <button type="submit">Enviar</button>
        </form>
      );
    }
    render(<Form />);
    await userEvent.click(screen.getByRole("button", { name: "Enviar" }));
    expect((await screen.findByRole("alert")).textContent).toBe("Anexe pelo menos um arquivo.");
    expect(document.activeElement).toBe(campo(/Anexos/)); // o RHF foca o campo inválido pela ref
    await userEvent.upload(campo(/Anexos/), [pdf, foto]);
    await userEvent.click(screen.getByRole("button", { name: "Enviar" }));
    await vi.waitFor(() => expect(onValid).toHaveBeenCalledTimes(1));
    expect(onValid.mock.calls[0]?.[0]).toEqual({ anexos: [pdf, foto] });
  });

  it("não tem violação de acessibilidade, vazio e com arquivos", async () => {
    function Exemplo() {
      const [files, setFiles] = useState<File[]>([]);
      return (
        <>
          <Field label="Comprovante" description="Envie o recibo." error="Anexe o comprovante.">
            <FileUpload multiple value={files} onValueChange={setFiles} hint="PDF ou imagem" />
          </Field>
          <FileUpload aria-label="Foto de perfil" accept="image/*" />
        </>
      );
    }
    const { container } = render(<Exemplo />);
    await expectNoA11yViolations(container);
    await userEvent.upload(campo(/Comprovante/), [pdf, foto]);
    await expectNoA11yViolations(container);
  });
});
