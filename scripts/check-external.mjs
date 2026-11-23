// Prova que um projeto FORA do workspace consegue instalar e usar o pacote:
// empacota (pnpm pack), instala o .tgz com npm num diretório temporário com React 18,
// importa pelo Node (ESM puro, como no SSR), renderiza no servidor, confere o CSS e o manifesto,
// e compila o CSS de um app com Tailwind v4 para provar que o @source do pacote funciona via node_modules.
// Uso: node scripts/check-external.mjs   (precisa de rede para baixar react)
import { execSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dir = mkdtempSync(join(tmpdir(), "uui-externo-"));
const run = (cmd, cwd) => execSync(cmd, { cwd, stdio: ["ignore", "pipe", "pipe"] }).toString();

try {
  run(`pnpm pack --pack-destination "${dir}"`, join(root, "packages/ui"));
  const tgz = run("ls *.tgz", dir).trim();
  writeFileSync(join(dir, "package.json"), JSON.stringify({ name: "consumidor-externo", private: true, type: "module" }));
  run(`npm install --no-audit --no-fund --silent react@18 react-dom@18 "./${tgz}"`, dir);

  writeFileSync(
    join(dir, "check.mjs"),
    `import { createElement as h } from "react";
import { renderToString } from "react-dom/server";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import * as ui from "@lacerdamix/ui";
import { Button as ButtonDirect } from "@lacerdamix/ui/button";
import manifest from "@lacerdamix/ui/manifest.json" with { type: "json" };

const assert = (ok, msg) => { if (!ok) { console.error("✗ " + msg); process.exit(1); } };
const css = (spec) => readFileSync(fileURLToPath(import.meta.resolve(spec)), "utf8");

for (const c of manifest.components) for (const e of c.exports) assert(e in ui, "export ausente no pacote: " + e);
assert(ButtonDirect === ui.Button, "o import por subcaminho deve ser o mesmo módulo");

const html = renderToString(
  h("form", null,
    h(ui.Field, { label: "E-mail", error: "Inválido" }, h(ui.Input, { defaultValue: "x" })),
    h(ui.Button, { type: "submit" }, "Salvar"),
    h(ui.DataTable, { label: "Itens", data: [{ id: "1", nome: "Caneca" }], columns: [{ id: "nome", header: "Nome", accessor: (r) => r.nome }] }),
  ),
);
assert(html.includes('data-slot="button"') && html.includes("bg-uui-primary") && html.includes("Salvar"), "Button não renderizou no servidor");
assert(html.includes('aria-invalid="true"'), "Field não ligou o erro ao Input");
assert(html.includes("Caneca"), "DataTable não renderizou as linhas");

// Sem Tailwind: o CSS já compilado traz tokens e as classes dos componentes, sem camadas.
const all = css("@lacerdamix/ui/styles.css");
assert(all.includes("--uui-primary") && all.includes(".bg-uui-primary") && all.includes(".h-uui-control"), "styles.css sem tokens ou sem as classes dos componentes");
assert(!all.includes("@layer"), "styles.css não pode ter @layer (o CSS do app venceria as classes)");
assert(!all.includes("-webkit-text-size-adjust"), "styles.css não pode trazer o reset (preflight) do Tailwind");
// Com Tailwind v4: theme.css aponta o @source para o próprio pacote.
const theme = css("@lacerdamix/ui/theme.css");
assert(theme.includes("@theme inline") && theme.includes('@source "./"'), "theme.css sem @theme ou sem @source");
assert(css("@lacerdamix/ui/themes/bn.css").includes('[data-theme="bn"]'), "tema bn ausente");

const react = JSON.parse(readFileSync(new URL("./node_modules/react/package.json", import.meta.url), "utf8")).version;
console.log("ok: " + manifest.components.length + " componentes importados e renderizados no servidor com React " + react);
`,
  );
  process.stdout.write(run("node check.mjs", dir));

  // App com Tailwind v4: o Tailwind DO APP, lendo o pacote instalado em node_modules, precisa gerar as classes.
  run("npm install --no-audit --no-fund --silent tailwindcss@4 @tailwindcss/cli@4", dir);
  writeFileSync(join(dir, "app.css"), '@import "tailwindcss";\n@import "@lacerdamix/ui/theme.css";\n');
  run("npx tailwindcss -i app.css -o out.css", dir);
  const out = readFileSync(join(dir, "out.css"), "utf8");
  for (const cls of [".bg-uui-primary", ".h-uui-control", ".rounded-uui-md", "outline-uui-ring:focus-visible"]) {
    if (!out.includes(cls)) throw new Error(`o Tailwind do app não gerou ${cls} a partir do pacote`);
  }
  console.log("ok: o Tailwind v4 do app gerou as classes dos componentes a partir de node_modules");
} catch (error) {
  console.error(error.stdout?.toString() ?? "", error.stderr?.toString() ?? error.message);
  process.exitCode = 1;
} finally {
  rmSync(dir, { recursive: true, force: true });
}
