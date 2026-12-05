import type { Preview } from "@storybook/react-vite";
import "../src/styles/storybook.css";

// CSS próprio de componente (raro: só o que o Tailwind não expressa bem).
import.meta.glob(["../src/*/*.css", "!../src/styles/*", "!../src/themes/*"], { eager: true });

// Tema, modo e densidade ficam na barra do Storybook e valem para todas as histórias.
const preview: Preview = {
  tags: ["autodocs"],
  globalTypes: {
    theme: {
      description: "Tema (identidade)",
      toolbar: {
        title: "Tema",
        icon: "paintbrush",
        items: [
          { value: "universal", title: "Universal" },
          { value: "bn", title: "BN Institutional" },
          { value: "exemplo", title: "Exemplo (fictício)" },
          { value: "kids", title: "BN Kids" },
        ],
        dynamicTitle: true,
      },
    },
    mode: {
      description: "Claro ou escuro",
      toolbar: {
        title: "Modo",
        icon: "mirror",
        items: [
          { value: "light", title: "Claro" },
          { value: "dark", title: "Escuro" },
        ],
        dynamicTitle: true,
      },
    },
    density: {
      description: "Densidade",
      toolbar: {
        title: "Densidade",
        icon: "component",
        items: [
          { value: "comfortable", title: "Comfortable" },
          { value: "default", title: "Default" },
          { value: "compact", title: "Compact" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: "universal", mode: "light", density: "default" },
  decorators: [
    (Story, context) => {
      // No <html> para que popups em portal (dialog, menu, toast) herdem o tema.
      const root = document.documentElement;
      root.dataset.theme = context.globals.theme;
      root.dataset.mode = context.globals.mode;
      root.dataset.density = context.globals.density;
      document.body.style.background = "var(--uui-background)";
      document.body.style.color = "var(--uui-foreground)";
      document.body.style.fontFamily = "var(--uui-font-sans)";
      return <Story />;
    },
  ],
  parameters: {
    layout: "padded",
    controls: { expanded: true },
  },
};

export default preview;
