import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
export default defineConfig({
  plugins: [react()],
  base: "./",
  resolve: {
    alias: {
      "@cedar-design/shared-react": fileURLToPath(
        new URL("../cedar-shared/src/index.ts", import.meta.url),
      ),
      "@cedar-design/use-react": fileURLToPath(
        new URL("../cedar-use/src/index.ts", import.meta.url),
      ),
    },
  },
  css: { preprocessorOptions: { less: { javascriptEnabled: true } } },
  build: { outDir: "dist" },
});
