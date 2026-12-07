import css from "../themes/kids.css?raw";

// Mede o contraste (WCAG 2.x) dos pares de cor do tema Kids, nos quatro blocos: Família e Ministério, claro e escuro.
// O jsdom não calcula contraste, então os valores são lidos do próprio arquivo do tema.

function bloco(seletor: string): Record<string, string> {
  const inicio = css.indexOf(`${seletor} {`);
  if (inicio < 0) throw new Error(`bloco não encontrado: ${seletor}`);
  const corpo = css.slice(css.indexOf("{", inicio) + 1, css.indexOf("}", inicio));
  const vars: Record<string, string> = {};
  for (const m of corpo.matchAll(/(--[\w-]+):\s*(#[0-9a-fA-F]{6})\s*;/g)) vars[m[1] as string] = m[2] as string;
  return vars;
}

function luminancia(hex: string): number {
  const [r, g, b] = [1, 3, 5]
    .map((i) => Number.parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contraste(a: string, b: string): number {
  const [claro, escuro] = [luminancia(a), luminancia(b)].sort((x, y) => y - x) as [number, number];
  return (claro + 0.05) / (escuro + 0.05);
}

const BRANCO = "#ffffff";
const familia = bloco('[data-theme="kids"]');
const ministerio = { ...familia, ...bloco('[data-theme="kids"][data-kids-mode="ministerio"]') };
const familiaEscuro = { ...familia, ...bloco('[data-theme="kids"][data-mode="dark"]') };
const ministerioEscuro = { ...familiaEscuro, ...bloco('[data-theme="kids"][data-mode="dark"][data-kids-mode="ministerio"]') };

type Par = [nome: string, frente: string | undefined, fundo: string | undefined, minimo: number];

function paresComuns(v: Record<string, string>): Par[] {
  return [
    ["texto do botão sobre a cor principal", v["--uui-primary-foreground"], v["--uui-primary"], 4.5],
    ["texto sobre o fundo", v["--uui-foreground"], v["--uui-background"], 4.5],
    ["texto sobre o cartão elevado", v["--uui-foreground"], v["--uui-surface-elevated"], 4.5],
    ["texto sobre o realce", v["--uui-accent-foreground"], v["--uui-accent"], 4.5],
    ["texto de apoio sobre o fundo", v["--uui-muted-foreground"], v["--uui-background"], 4.5],
    ["texto de apoio sobre o cartão", v["--uui-muted-foreground"], v["--uui-surface"], 4.5],
    ["texto de apoio sobre a faixa suave", v["--uui-muted-foreground"], v["--uui-muted"], 4.5],
    ["borda de controle sobre o fundo", v["--uui-border-strong"], v["--uui-background"], 3],
    ["borda de controle sobre o cartão", v["--uui-border-strong"], v["--uui-surface"], 3],
    ["anel de foco sobre o fundo", v["--uui-focus-ring"], v["--uui-background"], 3],
  ];
}

const casos: [string, Par[]][] = [
  [
    "Família claro",
    [
      ...paresComuns(familia),
      ["cor principal como texto sobre o cartão", familia["--uui-primary"], familia["--uui-surface"], 4.5],
      ["cor principal como texto sobre o realce", familia["--uui-primary"], familia["--uui-accent"], 4.5],
      ["roxo como texto sobre o cartão", familia["--kids-purple"], familia["--uui-surface"], 4.5],
      ["roxo como texto sobre o roxo suave", familia["--kids-purple"], familia["--kids-purple-subtle"], 4.5],
      ["verde como texto sobre o verde suave", familia["--kids-green"], familia["--kids-green-subtle"], 4.5],
      ["azul como texto sobre o azul suave", familia["--kids-blue"], familia["--kids-blue-subtle"], 4.5],
      ["branco sobre o roxo", BRANCO, familia["--kids-purple"], 4.5],
      ["aviso sobre o aviso suave do universal", familia["--uui-warning"], "#fef3c7", 4.5],
    ],
  ],
  [
    "Ministério claro",
    [
      ...paresComuns(ministerio),
      ["cor principal como texto sobre o cartão", ministerio["--uui-primary"], ministerio["--uui-surface"], 4.5],
      ["cor principal como texto sobre o realce", ministerio["--uui-primary"], ministerio["--uui-accent"], 4.5],
    ],
  ],
  [
    "Família escuro",
    [
      ...paresComuns(familiaEscuro),
      ["link sobre o cartão", familiaEscuro["--uui-link"], familiaEscuro["--uui-surface"], 4.5],
      ["texto sobre o roxo suave", familiaEscuro["--uui-foreground"], familiaEscuro["--kids-purple-subtle"], 4.5],
      ["branco sobre o roxo", BRANCO, familiaEscuro["--kids-purple"], 4.5],
    ],
  ],
  ["Ministério escuro", [...paresComuns(ministerioEscuro), ["link sobre o cartão", ministerioEscuro["--uui-link"], ministerioEscuro["--uui-surface"], 4.5]]],
];

describe("tema kids", () => {
  describe.each(casos)("%s", (_modo, pares) => {
    it.each(pares)("%s", (_nome, frente, fundo, minimo) => {
      expect(frente, "cor da frente ausente no tema").toMatch(/^#[0-9a-f]{6}$/i);
      expect(fundo, "cor do fundo ausente no tema").toMatch(/^#[0-9a-f]{6}$/i);
      expect(contraste(frente as string, fundo as string)).toBeGreaterThanOrEqual(minimo);
    });
  });

  it("usa as três cores oficiais", () => {
    expect(familia["--uui-primary"]).toBe("#227640");
    expect(ministerio["--uui-primary"]).toBe("#0069ec");
    expect(familia["--kids-purple"]).toBe("#920fea");
  });

  it("declara a Inter com a pilha do sistema como reserva, sem arquivo de fonte", () => {
    expect(css).toMatch(/--uui-font-sans:\s*"Inter Variable",\s*"Inter",\s*ui-sans-serif, system-ui/);
    expect(css).toMatch(/--uui-font-heading:\s*var\(--uui-font-sans\)/);
    expect(css).not.toMatch(/Aktiv/);
    expect(css).not.toMatch(/@font-face|url\(/);
  });
});
