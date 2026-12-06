import tokens from "../styles/tokens.css?raw";
import bn from "../themes/bn.css?raw";
import exemplo from "../themes/exemplo.css?raw";
import kids from "../themes/kids.css?raw";

// Contraste do texto dos botões cheios em repouso e em hover (Button primary e danger, ButtonGroup pressionado,
// ModeToggle variant="button"), em todos os temas e modos. O jsdom não calcula hover nem cor, então as variáveis
// são lidas dos arquivos CSS e o color-mix é resolvido aqui, no mesmo espaço (srgb) que o navegador usa.

type Estado = { tema?: string; modo: "claro" | "escuro"; kidsModo?: string };
type Bloco = { atributos: [string, string][]; vars: Record<string, string> };

function blocos(css: string): Bloco[] {
  const limpo = css.replace(/\/\*[\s\S]*?\*\//g, "");
  return [...limpo.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map((m) => {
    const seletor = m[1] as string;
    const atributos = [...seletor.matchAll(/\[(data-[\w-]+)="([^"]+)"\]/g)].map((a) => [a[1], a[2]] as [string, string]);
    const vars: Record<string, string> = {};
    for (const v of (m[2] as string).matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) vars[v[1] as string] = (v[2] as string).trim();
    return { atributos, vars };
  });
}

const TODOS = [...blocos(tokens), ...blocos(exemplo), ...blocos(bn), ...blocos(kids)];

function vale(bloco: Bloco, e: Estado): boolean {
  return bloco.atributos.every(([nome, valor]) => {
    if (nome === "data-theme") return valor === e.tema;
    if (nome === "data-mode") return valor === "dark" && e.modo === "escuro";
    if (nome === "data-kids-mode") return valor === e.kidsModo;
    return false;
  });
}

/** Cascata: os blocos que valem, do menos para o mais específico (empate fica na ordem do arquivo). */
function variaveis(e: Estado): Record<string, string> {
  const validos = TODOS.filter((b) => vale(b, e));
  validos.sort((a, b) => a.atributos.length - b.atributos.length);
  return Object.assign({}, ...validos.map((b) => b.vars));
}

type Rgb = [number, number, number];

function argumentos(texto: string): string[] {
  const partes: string[] = [];
  let nivel = 0;
  let atual = "";
  for (const c of texto) {
    if (c === "(") nivel++;
    if (c === ")") nivel--;
    if (c === "," && nivel === 0) {
      partes.push(atual.trim());
      atual = "";
    } else atual += c;
  }
  partes.push(atual.trim());
  return partes;
}

function cor(valor: string, vars: Record<string, string>): Rgb {
  const v = valor.trim();
  if (v === "black") return [0, 0, 0];
  if (v === "white") return [255, 255, 255];
  const hex = v.match(/^#([0-9a-f]{6})$/i);
  if (hex) return [0, 2, 4].map((i) => Number.parseInt((hex[1] as string).slice(i, i + 2), 16)) as Rgb;
  const ref = v.match(/^var\((--[\w-]+)\)$/);
  if (ref) {
    const alvo = vars[ref[1] as string];
    if (alvo == null) throw new Error(`variável ausente: ${ref[1]}`);
    return cor(alvo, vars);
  }
  const mix = v.match(/^color-mix\(in srgb,\s*([\s\S]+)\)$/);
  if (mix) {
    const [a, b] = argumentos(mix[1] as string).map((arg) => {
      const pct = arg.match(/^([\s\S]+?)\s+(\d+(?:\.\d+)?)%$/);
      return pct ? { cor: cor(pct[1] as string, vars), peso: Number(pct[2]) / 100 } : { cor: cor(arg, vars), peso: null };
    }) as [{ cor: Rgb; peso: number | null }, { cor: Rgb; peso: number | null }];
    const pa = a.peso ?? (b.peso == null ? 0.5 : 1 - b.peso);
    return a.cor.map((c, i) => c * pa + (b.cor[i] as number) * (1 - pa)) as Rgb;
  }
  throw new Error(`cor que o teste não sabe ler: ${v}`);
}

function luminancia([r, g, b]: Rgb): number {
  const [lr, lg, lb] = [r, g, b].map((c) => c / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)) as Rgb;
  return 0.2126 * lr + 0.7152 * lg + 0.0722 * lb;
}

function contraste(a: Rgb, b: Rgb): number {
  const [claro, escuro] = [luminancia(a), luminancia(b)].sort((x, y) => y - x) as [number, number];
  return (claro + 0.05) / (escuro + 0.05);
}

const estados: [string, Estado][] = [
  ["universal claro", { modo: "claro" }],
  ["universal escuro", { modo: "escuro" }],
  ["exemplo claro", { tema: "exemplo", modo: "claro" }],
  ["exemplo escuro", { tema: "exemplo", modo: "escuro" }],
  ["BN claro", { tema: "bn", modo: "claro" }],
  ["BN escuro", { tema: "bn", modo: "escuro" }],
  ["Kids Família claro", { tema: "kids", modo: "claro" }],
  ["Kids Família escuro", { tema: "kids", modo: "escuro" }],
  ["Kids Ministério claro", { tema: "kids", modo: "claro", kidsModo: "ministerio" }],
  ["Kids Ministério escuro", { tema: "kids", modo: "escuro", kidsModo: "ministerio" }],
];

const pares = [
  ["principal", "--uui-primary-foreground", "--uui-primary", "--uui-primary-hover"],
  ["perigo", "--uui-error-foreground", "--uui-error", "--uui-error-hover"],
] as const;

describe("hover dos botões cheios", () => {
  describe.each(estados)("%s", (_nome, estado) => {
    const vars = variaveis(estado);
    it.each(pares)("%s: texto passa 4,5:1 em repouso e em hover, e o hover não perde contraste", (_par, frente, fundo, hover) => {
      const texto = cor(`var(${frente})`, vars);
      const repouso = contraste(texto, cor(`var(${fundo})`, vars));
      const emHover = contraste(texto, cor(`var(${hover})`, vars));
      expect(repouso).toBeGreaterThanOrEqual(4.5);
      expect(emHover).toBeGreaterThanOrEqual(4.5);
      expect(emHover).toBeGreaterThanOrEqual(repouso);
    });
  });

  it("os números do parecer: Ministério e Família em hover passam de 4,5:1 (antes 3,96 e 4,23)", () => {
    const branco: Rgb = [255, 255, 255];
    const ministerio = variaveis({ tema: "kids", modo: "claro", kidsModo: "ministerio" });
    const familia = variaveis({ tema: "kids", modo: "claro" });
    expect(contraste(branco, cor("var(--uui-primary-hover)", ministerio))).toBeGreaterThan(5.5);
    expect(contraste(branco, cor("var(--uui-primary-hover)", familia))).toBeGreaterThan(5.5);
  });
});
