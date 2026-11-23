"use client";

import { type CSSProperties, type DragEvent, forwardRef, type InputHTMLAttributes, type ReactNode, useId, useImperativeHandle, useRef, useState } from "react";
import { useFieldControl } from "../field/field";
import { cn } from "../utils/cn";
import { cx } from "../utils/cx";
import { useControlled } from "../utils/use-controlled";

export interface FileUploadProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "value" | "defaultValue" | "onChange" | "name" | "children" | "size" | "style"> {
  /** Arquivos escolhidos (controlado). */
  value?: File[];
  /** Chamado com a lista completa a cada arquivo escolhido, solto ou removido. */
  onValueChange?: (files: File[]) => void;
  /** Chamado com os arquivos recusados por não baterem com `accept` ou por excederem um arquivo quando não é `multiple`. */
  onReject?: (files: File[]) => void;
  /** Marca como inválido fora de um `Field`. Dentro de um `Field` com `error` isso é automático. */
  invalid?: boolean;
  /** Texto principal da área de soltar. */
  prompt?: ReactNode;
  /** Texto de apoio (formatos e tamanho aceitos, por exemplo). É só informativo: quem confere é a aplicação. */
  hint?: ReactNode;
  /** Nome da lista de arquivos escolhidos para leitor de tela. */
  listLabel?: string;
  /** Nome do botão de remover de cada arquivo. */
  removeLabel?: (fileName: string) => string;
  style?: CSSProperties;
}

/** Mesma regra do atributo `accept` nativo: extensão (".pdf"), tipo ("application/pdf") ou família ("image/*"). */
function matchesAccept(file: File, accept?: string) {
  if (!accept) return true;
  const name = file.name.toLowerCase();
  const type = file.type.toLowerCase();
  return accept
    .split(",")
    .map((rule) => rule.trim().toLowerCase())
    .filter(Boolean)
    .some((rule) => (rule.startsWith(".") ? name.endsWith(rule) : rule.endsWith("/*") ? type.startsWith(rule.slice(0, -1)) : type === rule));
}

function formatSize(bytes: number) {
  const units = ["B", "kB", "MB", "GB"];
  let value = bytes;
  let unit = 0;
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024;
    unit += 1;
  }
  return `${value.toLocaleString(undefined, { maximumFractionDigits: 1 })} ${units[unit]}`;
}

const sameFile = (a: File, b: File) => a.name === b.name && a.size === b.size && a.lastModified === b.lastModified;

/**
 * Seleção de arquivos por clique, teclado ou arrastar e soltar, com a lista do que foi escolhido e botão de remover.
 * Não envia nada e não participa do envio nativo do formulário: devolve os `File` pelo `onValueChange`
 * e a aplicação decide o que fazer (por exemplo `formData.append`). Com React Hook Form use `Controller`.
 * `className` e `style` vão para o elemento raiz; a ref e os demais atributos (`accept`, `multiple`) vão para o `<input type="file">`.
 */
export const FileUpload = forwardRef<HTMLInputElement, FileUploadProps>(function FileUpload(
  {
    value,
    onValueChange,
    onReject,
    invalid,
    prompt,
    hint,
    listLabel = "Arquivos escolhidos",
    removeLabel = (fileName) => `Remover ${fileName}`,
    accept,
    multiple = false,
    disabled: disabledProp,
    required: requiredProp,
    id: idProp,
    className,
    style,
    "aria-describedby": describedBy,
    ...props
  },
  ref,
) {
  const { required: fieldRequired, ...field } = useFieldControl();
  const ownId = useId();
  const id = idProp ?? field.id ?? ownId;
  const hintId = `${ownId}-hint`;
  const disabled = disabledProp ?? field.disabled ?? false;
  const inner = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => inner.current as HTMLInputElement, []);
  const [files, setFiles] = useControlled<File[]>(value, [], onValueChange);
  const [dragging, setDragging] = useState(false);
  const defaultPrompt = multiple ? "Arraste arquivos para cá ou clique para escolher" : "Arraste um arquivo para cá ou clique para escolher";

  function add(incoming: File[]) {
    const accepted = incoming.filter((file) => matchesAccept(file, accept));
    const kept = multiple ? accepted : accepted.slice(0, 1);
    const rejected = incoming.filter((file) => !kept.includes(file));
    if (rejected.length > 0) onReject?.(rejected);
    if (kept.length === 0) return;
    // Sem `multiple` o novo arquivo substitui o anterior; com ele, soma sem repetir.
    setFiles(multiple ? [...files, ...kept.filter((file) => !files.some((existing) => sameFile(existing, file)))] : kept);
  }

  function onDrop(event: DragEvent<HTMLLabelElement>) {
    event.preventDefault(); // sem isso o navegador abre o arquivo no lugar da página
    setDragging(false);
    if (!disabled) add(Array.from(event.dataTransfer.files));
  }

  return (
    <div data-slot="file-upload" className={cn("grid w-full gap-2 font-uui text-uui-foreground", className)} style={style}>
      <label
        data-slot="file-upload-zone"
        className={cn(
          "relative box-border flex min-h-[calc(var(--uui-control-height)*3)] cursor-pointer flex-col items-center justify-center gap-1 p-4 text-center",
          "rounded-uui-lg border border-dashed border-uui-input bg-uui-surface",
          "transition-[background-color,border-color] duration-(--uui-duration-fast) ease-uui hover:not-data-disabled:border-uui-foreground",
          // O foco está no input invisível; o contorno aparece na área inteira.
          "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-uui-ring",
          // Arquivo sobre a área: a borda vira contínua, além de mudar a cor.
          "data-dragging:border-solid data-dragging:border-uui-primary data-dragging:bg-uui-accent",
          "data-invalid:border-uui-error data-invalid:has-focus-visible:outline-uui-error",
          "data-disabled:cursor-not-allowed data-disabled:bg-uui-muted data-disabled:text-uui-muted-foreground",
        )}
        data-dragging={dragging ? "" : undefined}
        data-disabled={disabled ? "" : undefined}
        data-invalid={invalid || field["aria-invalid"] ? "" : undefined}
        onDragOver={(event) => {
          event.preventDefault(); // marca a área como destino válido de soltura
          if (!disabled) setDragging(true);
        }}
        onDragLeave={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setDragging(false);
        }}
        onDrop={onDrop}
      >
        {/* O input fica invisível mas focável: clique, Enter e Espaço abrem o seletor do sistema. */}
        {/* biome-ignore lint/a11y/useAriaPropsSupportedByRole: o required nativo não serve aqui (o input é esvaziado a cada escolha) */}
        <input
          ref={inner}
          type="file"
          data-slot="file-upload-input"
          className="sr-only"
          {...field}
          id={id}
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          // Só aria-required: o input é esvaziado a cada escolha, então o `required` nativo travaria o envio.
          aria-required={requiredProp ?? fieldRequired ?? undefined}
          aria-invalid={invalid || field["aria-invalid"] || undefined}
          aria-describedby={cx(describedBy, field["aria-describedby"], hint ? hintId : null) || undefined}
          {...props}
          onChange={(event) => {
            add(Array.from(event.target.files ?? []));
            event.target.value = ""; // permite escolher de novo o mesmo arquivo depois de removê-lo
          }}
        />
        <svg
          data-slot="file-upload-icon"
          className="size-6 text-uui-muted-foreground"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 16V4M7 9l5-5 5 5M4 16v3a1 1 0 001 1h14a1 1 0 001-1v-3" />
        </svg>
        <span data-slot="file-upload-prompt" className="text-sm font-medium leading-normal">
          {prompt ?? defaultPrompt}
        </span>
        {hint && (
          <span data-slot="file-upload-hint" className="text-xs leading-normal text-uui-muted-foreground" id={hintId}>
            {hint}
          </span>
        )}
      </label>
      {files.length > 0 && (
        <ul data-slot="file-upload-list" className="m-0 grid list-none gap-1 p-0" aria-label={listLabel}>
          {files.map((file) => (
            <li
              key={`${file.name}-${file.size}-${file.lastModified}`}
              data-slot="file-upload-item"
              className="flex min-h-uui-control items-center gap-2 rounded-uui-md border border-uui-border bg-uui-surface-elevated pr-1 pl-uui-control-x text-sm leading-normal"
            >
              <span data-slot="file-upload-name" className="min-w-0 flex-1 truncate">
                {file.name}
              </span>
              <span data-slot="file-upload-size" className="flex-none text-uui-muted-foreground tabular-nums">
                {formatSize(file.size)}
              </span>
              <button
                type="button"
                data-slot="file-upload-remove"
                className={cn(
                  "m-0 inline-flex size-uui-control-sm flex-none cursor-pointer items-center justify-center rounded-uui-md border-0 bg-transparent p-0 text-uui-muted-foreground [&_svg]:size-4",
                  "hover:not-disabled:bg-uui-accent hover:not-disabled:text-uui-foreground disabled:cursor-not-allowed disabled:opacity-50",
                  "focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-uui-ring",
                )}
                aria-label={removeLabel(file.name)}
                disabled={disabled}
                onClick={() => {
                  setFiles(files.filter((existing) => existing !== file));
                  inner.current?.focus(); // o botão some junto com o item: o foco volta para o campo
                }}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
});
