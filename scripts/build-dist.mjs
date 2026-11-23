// Roda depois do tsc, dentro de packages/ui. Faz duas coisas:
// 1. Acrescenta ".js" aos imports relativos do dist (o fonte é sem extensão para o registry poder
//    copiar os arquivos; Node ESM e SSR exigem a extensão).
// 2. Monta o CSS:
//    theme.css   para apps com Tailwind v4: tokens + ponte @theme + @source apontando para este dist.
//    styles.css  para apps sem Tailwind ou com v3: Tailwind já compilado só com as classes usadas, sem camadas.
//    tokens.css e themes/*.css.
import { execFileSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const src = "src";
const dist = "dist";
const read = (p) => readFileSync(p, "utf8");

function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

for (const f of walk(dist).filter((p) => p.endsWith(".js") || p.endsWith(".d.ts"))) {
  const out = read(f).replace(/(\bfrom\s+|\bimport\s+)(["'])(\.{1,2}\/[^"']+?)\2/g, (m, kw, q, spec) =>
    /\.(js|css|json)$/.test(spec) ? m : `${kw}${q}${spec}.js${q}`,
  );
  writeFileSync(f, out);
}

const tokens = read(join(src, "styles/tokens.css"));
const bridge = read(join(src, "styles/theme.css"));
// CSS próprio de componente: só para o que o Tailwind não expressa bem (empilhamento do toast, keyframes).
const extras = readdirSync(src)
  .filter((d) => existsSync(join(src, d, `${d}.css`)))
  .sort()
  .map((d) => `/* ${d} */\n${read(join(src, d, `${d}.css`))}`)
  .join("\n");

writeFileSync(join(dist, "tokens.css"), tokens);
writeFileSync(
  join(dist, "theme.css"),
  `/* @lacerdamix/ui para apps com Tailwind v4. No CSS do app:\n   @import "tailwindcss";\n   @import "@lacerdamix/ui/theme.css"; */\n${tokens}\n${bridge}\n/* Gera as classes que os componentes usam. */\n@source "./";\n${extras}`,
);

// Remove os blocos @layer, mantendo o conteúdo. Sem camada, uma classe da biblioteca vence seletores de
// elemento do app (button { ... }), como acontece com CSS comum.
function unlayer(css) {
  let out = "";
  let i = 0;
  while (i < css.length) {
    const at = css.indexOf("@layer", i);
    if (at === -1) return out + css.slice(i);
    out += css.slice(i, at);
    const semi = css.indexOf(";", at);
    const brace = css.indexOf("{", at);
    if (semi !== -1 && (brace === -1 || semi < brace)) {
      i = semi + 1; // "@layer a, b;"
      continue;
    }
    let depth = 1;
    let j = brace + 1;
    while (depth > 0 && j < css.length) {
      if (css[j] === "{") depth++;
      else if (css[j] === "}") depth--;
      j++;
    }
    out += unlayer(css.slice(brace + 1, j - 1));
    i = j;
  }
  return out;
}

const input = join(dist, ".standalone.css");
writeFileSync(
  input,
  `@import "tailwindcss/theme.css" layer(theme);\n@import "tailwindcss/utilities.css" layer(utilities) source(none);\n@import "${resolve(src, "styles/theme.css")}";\n@source "${resolve(dist)}/**/*.js";\n`,
);
const compiled = join(dist, ".standalone.out.css");
execFileSync("tailwindcss", ["-i", input, "-o", compiled], { stdio: ["ignore", "ignore", "inherit"] });
const standalone = unlayer(read(compiled));
rmSync(input);
rmSync(compiled);
writeFileSync(
  join(dist, "styles.css"),
  `/* @lacerdamix/ui já compilado, para apps sem Tailwind ou com Tailwind v3. Importe uma vez. */\n${tokens}\n${standalone}\n${extras}`,
);

mkdirSync(join(dist, "themes"), { recursive: true });
for (const f of readdirSync(join(src, "themes")).filter((f) => !f.startsWith("_"))) {
  copyFileSync(join(src, "themes", f), join(dist, "themes", f));
}
console.log(`dist: theme.css (Tailwind v4) e styles.css com ${(Buffer.byteLength(read(join(dist, "styles.css"))) / 1024).toFixed(1)} kB (sem Tailwind)`);
