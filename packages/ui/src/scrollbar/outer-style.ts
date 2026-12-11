import type { CSSProperties } from "react";

type StyleObject = CSSProperties & { [key: `${string}-${string}`]: string | number | undefined };
export type ScrollbarOuterStyle = StyleObject | string | false | null | undefined | readonly ScrollbarOuterStyle[];

function reactName(name: string) {
  if (name.startsWith("--")) return name;
  return name.replace(/^-ms-/, "ms-").replace(/-([a-z])/g, (_, letter: string) => letter.toUpperCase());
}

// Tokenize declaration boundaries without splitting quoted strings or CSS functions.
function appendText(text: string, styles: Record<string, string | number | undefined>) {
  let token = "", name = "", quote = "", depth = 0;
  for (let i = 0; i <= text.length; i++) {
    const char = text[i];
    if (i === text.length || (!quote && !depth && char === ";")) {
      if (name) styles[reactName(name)] = token.trim();
      name = token = "";
    } else if (char === "\\" && i + 1 < text.length) {
      token += char + text[++i];
    } else if (quote) {
      token += char;
      if (char === quote) quote = "";
    } else if (char === "/" && text[i + 1] === "*") {
      const end = text.indexOf("*/", i + 2);
      i = end < 0 ? text.length - 1 : end + 1;
    } else if (char === ":" && !name && !depth) {
      name = token.trim();
      token = "";
    } else {
      if (char === '"' || char === "'") quote = char;
      if (char === "(" || char === "[" || char === "{") depth++;
      if (char === ")" || char === "]" || char === "}") depth = Math.max(0, depth - 1);
      token += char;
    }
  }
}

export function outerStyles(value: ScrollbarOuterStyle): CSSProperties {
  const styles: Record<string, string | number | undefined> = Object.create(null);
  function append(part: ScrollbarOuterStyle) {
    if (!part) return;
    if (typeof part === "string") appendText(part, styles);
    else if (Array.isArray(part)) part.forEach(append);
    else for (const [key, item] of Object.entries(part)) styles[reactName(key)] = item;
  }
  append(value);
  return styles;
}

// React serializes priorities on the server. CSSOM requires a separate priority on the client.
export function applyPriorities(node: HTMLElement | null, styles: CSSProperties) {
  if (!node) return;
  for (const [key, value] of Object.entries(styles)) {
    if (typeof value !== "string" || !/\s*!important\s*$/i.test(value)) continue;
    const name = key.startsWith("--") ? key : key.replace(/^ms([A-Z])/, "Ms$1").replace(/[A-Z]/g, char => "-" + char.toLowerCase());
    node.style.setProperty(name, value.replace(/\s*!important\s*$/i, ""), "important");
  }
}
