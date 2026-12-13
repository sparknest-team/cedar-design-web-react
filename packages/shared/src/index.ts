export const componentSizes = ["xs", "sm", "md", "lg", "xl"] as const;
export type ComponentSize = (typeof componentSizes)[number];
export const controlShapes = ["default", "rounded", "pill"] as const;
export type ControlShape = (typeof controlShapes)[number];
export const buttonShapes = ["default", "rounded", "pill", "circle"] as const;
export type ButtonShape = (typeof buttonShapes)[number];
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
export function createNamespace(block: string, prefix = "c") {
  const base = `${prefix}-${block}`;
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
export function elevationClass(value: boolean | number | undefined = true, prefix = "c") {
  return value === false
    ? undefined
    : `${prefix}-elevation--${value === true ? 2 : Math.min(24, Math.max(0, Math.round(Number(value) || 0)))}`;
}
export { floor, toNumber } from "./number";
export { motion, type MotionState } from "./motion";
