export const componentSizes = ["xs", "sm", "md", "lg", "xl"] as const;
export type ComponentSize = (typeof componentSizes)[number];
export const semanticStatuses = [
  "default",
  "primary",
  "secondary",
  "tertiary",
  "info",
  "success",
  "warning",
  "danger",
] as const;
export type SemanticStatus = (typeof semanticStatuses)[number];
export function createNamespace(block: string) {
  const base = `c-${block}`;
  return {
    name: `cedar-${block}`,
    n: (element = "") =>
      !element
        ? base
        : element.startsWith("--")
          ? base + element
          : `${base}__${element}`,
  };
}
export function elevationClass(value: boolean | number | undefined = true) {
  return value === false
    ? undefined
    : `c-elevation--${value === true ? 2 : Math.min(24, Math.max(0, Math.round(Number(value) || 0)))}`;
}
