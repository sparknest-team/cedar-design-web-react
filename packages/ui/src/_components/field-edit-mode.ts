import { componentSizes, createNamespace, type ComponentSize } from "../_utils/constant";

export const fieldEditModeProp = { type: String, default: undefined, validator: (mode: string) => ["direct", "click", "dblclick"].includes(mode) } as const;

export function fieldReadClass(
  size?: unknown,
  formSize?: ComponentSize,
  config?: { prefixCls?: string; size?: ComponentSize },
  extraClassName?: string,
) {
  const { n } = createNamespace("field-presentation", config?.prefixCls);
  const resolvedSize = componentSizes.find(item => item === size) ?? formSize ?? config?.size ?? "md";
  return [n("read"), n("read--size-" + resolvedSize), extraClassName].filter(Boolean).join(" ");
}
