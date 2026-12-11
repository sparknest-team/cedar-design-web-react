import { getCheckedStateByCheck, isNodeCheckable } from "../tree/check-state";
import type { Row, TreeFieldNames, TreeNodeData, TreeNodeValue } from "../tree/model";

export interface TreeSelectLabelValue {
  value: TreeNodeValue;
  label: string | number;
}
export type TreeSelectValue = null | TreeNodeValue | TreeNodeValue[] | TreeSelectLabelValue | TreeSelectLabelValue[];
export type FallbackOption = boolean | ((key: TreeNodeValue) => TreeNodeData);
interface SelectionOptions {
  multiple?: boolean;
  treeCheckable?: boolean;
  treeCheckStrictly?: boolean;
  fieldNames?: TreeFieldNames;
  fallbackOption?: FallbackOption;
  emptyValues?: readonly unknown[];
}

export function resolveSelection(
  value: TreeSelectValue | undefined, rows: ReadonlyMap<TreeNodeValue, Row>, options: SelectionOptions,
  previous: readonly TreeSelectLabelValue[] = [],
  defaultLabels?: ReadonlyMap<TreeNodeValue, TreeSelectLabelValue>,
) {
  const empty = options.emptyValues ?? [undefined, null, ""];
  const input = value == null ? [] : Array.isArray(value) ? value : [value];
  const valid = input.filter(item => !empty.includes(typeof item === "object" ? item.value : item));
  const multi = options.multiple || options.treeCheckable;
  const selected = multi ? valid : valid.slice(0, 1);
  const keys: TreeNodeValue[] = [];
  const labels: TreeSelectLabelValue[] = [];
  const removable = new Set<TreeNodeValue>();
  const prior = new Map(previous.map(item => [item.value, item]));
  const field = options.fieldNames?.label ?? "label";
  for (const item of selected) {
    const key = typeof item === "object" ? item.value : item;
    keys.push(key);
    const node = rows.get(key);
    const fallback = node ? undefined : typeof options.fallbackOption === "function"
      ? options.fallbackOption(key) : options.fallbackOption;
    if (fallback === false) continue;
    const text = node?.data[field] ?? (typeof fallback === "object" ? fallback[field] : undefined);
    const original = typeof item === "object" ? item : defaultLabels?.get(key);
    const label = original?.label ??
      (typeof text === "string" || typeof text === "number" ? text : undefined) ?? prior.get(key)?.label ?? key;
    labels.push({...prior.get(key), ...original, value:key, label});
    if (!node || (options.treeCheckable ? isNodeCheckable(node) : !node.disabled && node.selectable)) removable.add(key);
  }
  function clearKeys() {
    if (!multi) return [];
    return labels.filter(item => !removable.has(item.value)).map(item => item.value);
  }
  function removeKey(key: TreeNodeValue) {
    if (!removable.has(key)) return keys;
    const node = rows.get(key);
    if (node && options.treeCheckable) {
      return getCheckedStateByCheck({node, checked:false, checkedValues:keys, indeterminateKeys:[],
        checkStrictly:options.treeCheckStrictly})[0];
    }
    return keys.filter(selectedKey => selectedKey !== key);
  }
  return {keys, labels, removable, clearKeys, removeKey};
}
