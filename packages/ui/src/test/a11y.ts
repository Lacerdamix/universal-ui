import axe from "axe-core";

/** Falha o teste se o axe achar violação. Contraste de cor não é avaliado no jsdom. */
export async function expectNoA11yViolations(node: Element = document.body): Promise<void> {
  const { violations } = await axe.run(node, {
    rules: { "color-contrast": { enabled: false }, region: { enabled: false } },
  });
  const resumo = violations.map((v) => `${v.id}: ${v.help} (${v.nodes.length})`).join("\n");
  expect(resumo).toBe("");
}
