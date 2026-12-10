import AutoImport from "unplugin-auto-import/vite";
import { CedarResolver } from "./packages/resolver/index.cjs";
import { defineConfig } from "vitest/config";
import { fileURLToPath } from "node:url";
import { uiSourceEntries } from "./packages/ui/source-entries.ts";
export default defineConfig({
  plugins: [AutoImport({ resolvers: [CedarResolver()], include: [/\.tsx$/], dts: false }),uiSourceEntries],
  server: { host: "127.0.0.1" },
  resolve: {
    dedupe: ["react", "react-dom"],
    alias: {
      "@cedar-design/icons-react/style.css": fileURLToPath(new URL("./packages/icons/style.css", import.meta.url)),
      "@cedar-design/icons-react": fileURLToPath(new URL("./packages/icons/src", import.meta.url)),
      "@cedar-design/shared-react": fileURLToPath(
        new URL("./packages/shared/src/index.ts", import.meta.url),
      ),
      "@cedar-design/use-react": fileURLToPath(
        new URL("./packages/use/src/index.ts", import.meta.url),
      ),
    },
  },
  test: {
    environment: "jsdom",
    server: { deps: { inline: ["@sparknest/ui-doc-preview-react"] } },
    include: ["packages/**/__tests__/*.test.tsx"],
    maxWorkers: 1,
  },
});
