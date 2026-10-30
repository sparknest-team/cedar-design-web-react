import { defineConfig } from "vitest/config";
import { fileURLToPath } from "node:url";
export default defineConfig({
  server: { host: "127.0.0.1" },
  resolve: {
    alias: {
      "@cedar-design/shared-react": fileURLToPath(
        new URL("./packages/cedar-shared/src/index.ts", import.meta.url),
      ),
      "@cedar-design/use-react": fileURLToPath(
        new URL("./packages/cedar-use/src/index.ts", import.meta.url),
      ),
    },
  },
  test: {
    environment: "jsdom",
    include: ["packages/**/__tests__/*.test.tsx"],
    maxWorkers: 1,
    minWorkers: 1,
  },
});
