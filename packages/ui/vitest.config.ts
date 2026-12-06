import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./src/test/setup.ts"],
    include: ["src/**/*.test.{ts,tsx}"],
    // Só os temas e os tokens são lidos como texto (`?raw`) para medir contraste; o resto do CSS fica fora dos testes.
    css: { include: [/src\/themes\/.*\.css/, /src\/styles\/tokens\.css/] },
  },
});
