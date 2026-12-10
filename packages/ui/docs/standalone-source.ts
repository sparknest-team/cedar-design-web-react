import AutoImport from "unplugin-auto-import/vite";
import { createStandaloneDemoSource } from "@sparknest/ui-doc-preview-react/vite";
import { CedarResolver } from "../../resolver/index.cjs";

function publicExportName(from: string, name: string) {
  if (!name.startsWith("_") || !name.endsWith("Component")) return name;
  if (from.endsWith("/message")) return "MessageComponent";
  if (from.endsWith("/notification")) return "NotificationComponent";
  return name.slice(1, -9);
}

function publicCedarResolver() {
  const resolve = CedarResolver();
  return (identifier: string) => {
    const resolved = resolve(identifier);
    if (!resolved) return resolved;
    return { ...resolved, name: publicExportName(resolved.from, resolved.name) };
  };
}

export const standaloneSource = createStandaloneDemoSource(() => AutoImport({
  resolvers: [publicCedarResolver()], injectAtEnd: false, dts: false,
}));
