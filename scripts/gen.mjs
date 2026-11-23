// Gera, a partir dos meta.json de cada componente:
//   packages/ui/src/index.ts      barrel
//   packages/ui/package.json      campo "exports"
//   packages/ui/manifest.json     manifesto legível por máquina (o que o Claude consulta)
//   docs/COMPONENTS.md            catálogo e matriz de status
//   registry.json                 registry compatível com shadcn
// Com --check não escreve nada: valida os componentes e falha se algo gerado estiver desatualizado.
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = join(root, "packages/ui/src");
const check = process.argv.includes("--check");
const STATUS = ["planejado", "em-desenvolvimento", "experimental", "estavel", "depreciado"];
const read = (p) => readFileSync(p, "utf8");
const errors = [];

const planned = JSON.parse(read(join(root, "catalog-planned.json")));
const plannedIndex = new Map(Object.entries(planned).flatMap(([cat, items]) => items.map((i) => [i, cat])));

// 1. Lê e valida cada componente.
const components = readdirSync(src, { withFileTypes: true })
  .filter((d) => d.isDirectory() && existsSync(join(src, d.name, "meta.json")))
  .map((d) => {
    const name = d.name;
    const dir = join(src, name);
    const meta = { css: false, dependencies: [], uses: [], related: [], covers: [], props: [], ...JSON.parse(read(join(dir, "meta.json"))) };
    const need = (cond, msg) => cond || errors.push(`${name}: ${msg}`);
    need(meta.name === name, `meta.name deve ser "${name}"`);
    need(STATUS.includes(meta.status), `status inválido: ${meta.status}`);
    need(meta.title && meta.description && meta.category, "faltam title, description ou category");
    need(existsSync(join(dir, `${name}.tsx`)), `falta ${name}.tsx`);
    if (meta.css) need(existsSync(join(dir, `${name}.css`)), `falta ${name}.css (ou tire "css": true do meta)`);
    if (!meta.css) need(!existsSync(join(dir, `${name}.css`)), `existe ${name}.css: declare "css": true no meta`);
    // Estável é promessa: sem história e sem teste não entra como estável.
    if (meta.status === "estavel") {
      need(existsSync(join(dir, `${name}.stories.tsx`)), "estável exige história no Storybook");
      need(existsSync(join(dir, `${name}.test.tsx`)), "estável exige teste");
    }
    const code = existsSync(join(dir, `${name}.tsx`)) ? read(join(dir, `${name}.tsx`)) : "";
    for (const e of meta.exports ?? []) {
      need(new RegExp(`export (function|const|type|interface) ${e}\\b`).test(code) || new RegExp(`export \\{[^}]*\\b${e}\\b`).test(code), `não exporta ${e}`);
    }
    need((meta.exports ?? []).length > 0, "meta.exports vazio");
    for (const c of meta.covers) need(plannedIndex.has(c), `covers "${c}" não existe em catalog-planned.json`);
    for (const u of meta.uses) need(existsSync(join(src, u, "meta.json")), `uses "${u}" não é um componente`);
    return meta;
  })
  .sort((a, b) => a.name.localeCompare(b.name));

// 2. Barrel.
const barrel = `// GERADO por scripts/gen.mjs. Não edite.\n${components.map((c) => `export * from "./${c.name}/${c.name}";`).join("\n")}\nexport { cn } from "./utils/cn";\n`;

// 3. exports do package.json.
const pkgPath = join(root, "packages/ui/package.json");
const pkg = JSON.parse(read(pkgPath));
const entry = (p) => ({ types: `./dist/${p}.d.ts`, import: `./dist/${p}.js` });
const themes = readdirSync(join(src, "themes"))
  .filter((f) => f.endsWith(".css") && !f.startsWith("_"))
  .map((f) => f.replace(".css", ""));
pkg.exports = {
  ".": entry("index"),
  ...Object.fromEntries(components.map((c) => [`./${c.name}`, entry(`${c.name}/${c.name}`)])),
  "./theme.css": "./dist/theme.css",
  "./styles.css": "./dist/styles.css",
  "./tokens.css": "./dist/tokens.css",
  ...Object.fromEntries(themes.map((t) => [`./themes/${t}.css`, `./dist/themes/${t}.css`])),
  "./manifest.json": "./manifest.json",
  "./package.json": "./package.json",
};
pkg.files = ["dist", "manifest.json"];
const pkgOut = `${JSON.stringify(pkg, null, 2)}\n`;

// 4. Manifesto.
const covered = new Map(components.flatMap((c) => c.covers.map((item) => [item, c])));
const manifest = {
  package: pkg.name,
  version: pkg.version,
  generatedBy: "scripts/gen.mjs",
  css: {
    tailwind: `@import "tailwindcss"; @import "${pkg.name}/theme.css";`,
    semTailwind: `import "${pkg.name}/styles.css";`,
    themes: themes.map((t) => `${pkg.name}/themes/${t}.css`),
  },
  themes: ["universal", ...themes],
  components: components.map((c) => ({
    name: c.name,
    title: c.title,
    category: c.category,
    status: c.status,
    description: c.description,
    import: `import { ${c.exports.join(", ")} } from "${pkg.name}";`,
    path: `packages/ui/src/${c.name}/${c.name}.tsx`,
    story: `packages/ui/src/${c.name}/${c.name}.stories.tsx`,
    exports: c.exports,
    props: c.props,
    dependencies: c.dependencies,
    uses: c.uses,
    related: c.related,
    covers: c.covers,
    source: c.source ?? null,
  })),
  planned: Object.fromEntries(Object.entries(planned).map(([cat, items]) => [cat, items.filter((i) => !covered.has(i))])),
};
const manifestOut = `${JSON.stringify(manifest, null, 2)}\n`;

// 5. COMPONENTS.md.
const total = plannedIndex.size;
const done = [...covered.values()].filter((c) => c.status === "estavel").length;
const byCat = Object.groupBy(components, (c) => c.category);
let md = `# Componentes\n\nGERADO por \`pnpm gen\` a partir dos \`meta.json\`. Não edite à mão.\n\n`;
md += `**${components.length} componentes implementados**, cobrindo ${covered.size} dos ${total} itens do catálogo pedido (${done} como estável).\n\n`;
md += `Status possíveis: planejado, em-desenvolvimento, experimental, estavel, depreciado. Só é "estavel" o que tem código, história e teste (o \`pnpm gen --check\` barra o resto).\n\n## Implementados\n`;
for (const [cat, list] of Object.entries(byCat).sort()) {
  md += `\n### ${cat}\n\n| Componente | Status | Exports | Para que serve |\n|---|---|---|---|\n`;
  for (const c of list) md += `| [${c.title}](../packages/ui/src/${c.name}/${c.name}.tsx) | ${c.status} | \`${c.exports.join("`, `")}\` | ${c.description} |\n`;
}
md += `\n## Matriz de status do catálogo completo\n`;
for (const [cat, items] of Object.entries(planned)) {
  const ok = items.filter((i) => covered.has(i)).length;
  md += `\n### ${cat} (${ok}/${items.length})\n\n| Item | Status | Onde |\n|---|---|---|\n`;
  for (const i of items) {
    const c = covered.get(i);
    md += c ? `| ${i} | ${c.status} | \`${c.exports[0]}\` em \`${c.name}\` |\n` : `| ${i} | planejado | |\n`;
  }
}

// 6. Registry (formato shadcn). Os arquivos mantêm o mesmo layout relativo ao serem copiados,
//    então os imports relativos entre componentes continuam valendo no projeto de destino.
const file = (rel, type = "registry:file") => ({ path: `packages/ui/src/${rel}`, type, target: `components/uui/${rel}` });
const registry = {
  $schema: "https://ui.shadcn.com/schema/registry.json",
  name: "universal-ui",
  homepage: "https://example.invalid/universal-ui",
  items: [
    {
      name: "tokens",
      type: "registry:file",
      title: "Tokens e temas",
      description: "Tokens --uui-*, ponte para o Tailwind v4, temas e utilitários (cn). Todo componente depende deste item.",
      dependencies: ["clsx", "tailwind-merge"],
      files: [
        file("styles/tokens.css"),
        file("styles/theme.css"),
        ...themes.map((t) => file(`themes/${t}.css`)),
        ...readdirSync(join(src, "utils"))
          .filter((f) => !f.includes(".test."))
          .map((f) => file(`utils/${f}`)),
      ],
      docs: 'Requer Tailwind v4. No CSS global do app: @import "tailwindcss"; e depois @import dos arquivos components/uui/styles/tokens.css, components/uui/styles/theme.css e do tema (components/uui/themes/<tema>.css).',
    },
    ...components.map((c) => ({
      name: c.name,
      type: "registry:component",
      title: c.title,
      description: c.description,
      dependencies: c.dependencies,
      // Itens do próprio registry são referenciados pelo namespace configurado no components.json do consumidor.
      registryDependencies: ["@uui/tokens", ...c.uses.map((u) => `@uui/${u}`)],
      categories: [c.category],
      files: [file(`${c.name}/${c.name}.tsx`, "registry:component"), ...(c.css ? [file(`${c.name}/${c.name}.css`)] : [])],
      docs: c.css ? `Importe também components/uui/${c.name}/${c.name}.css no CSS global.` : undefined,
      meta: { status: c.status },
    })),
  ],
};
const registryOut = `${JSON.stringify(registry, null, 2)}\n`;

// 7. Escreve ou confere.
const outputs = [
  [join(src, "index.ts"), barrel],
  [pkgPath, pkgOut],
  [join(root, "packages/ui/manifest.json"), manifestOut],
  [join(root, "docs/COMPONENTS.md"), md],
  [join(root, "registry.json"), registryOut],
];
for (const [path, content] of outputs) {
  if (check) {
    if (!existsSync(path) || read(path) !== content) errors.push(`${path.replace(`${root}/`, "")} está desatualizado: rode "pnpm gen"`);
  } else writeFileSync(path, content);
}

if (errors.length) {
  console.error(errors.map((e) => `✗ ${e}`).join("\n"));
  process.exit(1);
}
console.log(`${check ? "ok" : "gerado"}: ${components.length} componentes, ${covered.size}/${total} itens do catálogo cobertos.`);
