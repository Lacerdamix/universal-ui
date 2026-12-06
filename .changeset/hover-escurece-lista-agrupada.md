---
"@lacerdamix/ui": minor
---

Componentes novos, como `experimental`: `ModeToggle variant="button"` (um botão na cor principal; cada toque passa ao próximo modo) e `GroupedList` (lista agrupada de navegação, como os Ajustes do celular).

Correções de acessibilidade:
- Hover dos botões cheios (`Button` primary e danger, `ButtonGroup` pressionado, `ModeToggle variant="button"`) agora afasta o fundo da cor do texto em vez de deixá-lo transparente, pelos tokens novos `--uui-primary-hover` e `--uui-error-hover` (claro escurece, escuro clareia; os temas `kids` e `bn` escurecem nos dois modos). Antes, branco sobre o azul do Kids caía para 3,96:1 em hover. O contraste em repouso e em hover é conferido em todos os temas.
- `ModeToggle` com um `value` que não está em `options` não aparece mais como se fosse o primeiro modo: some e avisa com `console.error`.
- `GroupedListItem` com `render` (link) e `disabled` vira um link sem `href`, fora do Tab e sem clique, com `aria-disabled`.
- Botão de fechar de `Dialog`, `Drawer` e `Toast` com área de toque de 44 px (antes 32 px), com o ícone no mesmo lugar.
