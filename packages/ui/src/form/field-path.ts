import { cloneDeep } from "lodash-es";

function fieldKeys(field: string) {
  return field.replace(/\[(\w+)\]/g, ".$1").replace(/^\./, "").split(".");
}

export function fieldValue(model: Record<string, unknown> | undefined, field: string) {
  let value: unknown = model;
  for (const key of fieldKeys(field)) {
    if (!value || typeof value !== "object" || !Object.hasOwn(value, key)) return undefined;
    value = (value as Record<string, unknown>)[key];
  }
  return value;
}

/** Copy the path to a draft value without writing through to the controlled model. */
export function withFieldValue(model: Record<string, unknown>, field: string, value: unknown, addPath = false) {
  const keys = fieldKeys(field);
  function replace(parent: unknown, index: number): unknown {
    const key = keys[index];
    if (!key || !parent || typeof parent !== "object") return parent;
    const record = parent as Record<string, unknown>;
    const child = Object.hasOwn(record, key) ? record[key] : undefined;
    if (index + 1 < keys.length && child === undefined && !addPath) return parent;
    const next = index + 1 === keys.length ? value : replace(child === undefined && addPath ? {} : child, index + 1);
    if (!Array.isArray(parent)) return {...record, [key]: next};
    const copy = parent.slice();
    if (key === "length") copy.length = Number(next);
    else Object.defineProperty(copy, key, {value: next, configurable: true, writable: true, enumerable: true});
    return copy;
  }
  return replace(model, 0) as Record<string, unknown>;
}

/** Write into a fresh model graph so cycles and aliases continue to reference the edited node. */
export function withClonedFieldValue(model: Record<string, unknown>, field: string, value: unknown) {
  const draft = cloneDeep(model);
  const keys = fieldKeys(field);
  let target: unknown = draft;
  let source: unknown = model;
  for (const [index, key] of keys.entries()) {
    if (!key || !target || typeof target !== "object") break;
    // Some opaque values are kept by reference by cloneDeep.
    if (target === source) return withFieldValue(draft, field, value, true);
    const record = target as Record<string, unknown>;
    const child = Object.hasOwn(record, key) ? record[key] : undefined;
    const last = index === keys.length - 1;
    if (last || child === undefined) {
      const next = last ? value : {};
      if (Array.isArray(target) && key === "length") target.length = Number(next);
      else Object.defineProperty(record, key, {value: next, configurable: true, writable: true, enumerable: true});
    }
    target = record[key];
    source = source && typeof source === "object" && Object.hasOwn(source, key)
      ? (source as Record<string, unknown>)[key]
      : undefined;
  }
  return draft;
}

// Callable values and custom instances can be legitimate form values.
export function snapshotField(value: unknown, seen = new WeakMap<object, unknown>()): unknown {
  if (value === null || typeof value !== "object") return value;
  if (seen.has(value)) return seen.get(value);
  if (Array.isArray(value) || [null, Object.prototype].includes(Object.getPrototypeOf(value))) {
    const copy = Array.isArray(value) ? new Array(value.length) : Object.create(Object.getPrototypeOf(value));
    seen.set(value, copy);
    for (const [key, child] of Object.entries(value)) {
      Object.defineProperty(copy, key, {value: snapshotField(child, seen), writable: true, enumerable: true, configurable: true});
    }
    return copy;
  }
  if (value instanceof Date) return new Date(value.getTime());
  if (value instanceof Map) {
    const copy = new Map();
    seen.set(value, copy);
    for (const [key, child] of value) copy.set(key, snapshotField(child, seen));
    return copy;
  }
  if (value instanceof Set) {
    const copy = new Set();
    seen.set(value, copy);
    for (const child of value) copy.add(snapshotField(child, seen));
    return copy;
  }
  return value;
}
