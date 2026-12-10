"use client";
import { createContext, useContext, useMemo, useSyncExternalStore, type ReactNode } from "react";
import type { CedarLang } from "../locale/types";
import type { ComponentSize } from "../_utils/constant";

export interface ConfigValues {
  locale?: CedarLang;
  size?: ComponentSize;
  prefixCls?: string;
  dir?: "ltr" | "rtl";
  updateAtScroll?: boolean;
  scrollToClose?: boolean;
  renderEmpty?: (scope: { component: string }) => ReactNode;
  loading?: ReactNode;
}
const empty: ConfigValues = {};
const defaults: ConfigValues = { prefixCls: "c", updateAtScroll: false, scrollToClose: false };
export const ConfigContext = createContext<ConfigValues>(empty);

export function mergeConfig(parent: ConfigValues, local: ConfigValues): ConfigValues {
  return { ...parent, ...Object.fromEntries(Object.entries(local).filter(([, value]) => value !== undefined)) };
}

// Each outermost provider owns a separate registry, including during SSR.
export function createConfigScope() {
  const providers = new Map<symbol, ConfigValues>();
  const listeners = new Set<() => void>();
  let current = empty;
  function publish() {
    const next = Array.from(providers.values()).at(-1) ?? empty;
    if (next === current) return;
    current = next;
    for (const listener of listeners) listener();
  }
  return {
    snapshot: () => current,
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => { listeners.delete(listener); };
    },
    set(owner: symbol, value: ConfigValues) { providers.set(owner, value); publish(); },
    remove(owner: symbol) { providers.delete(owner); publish(); },
  };
}
export const AppConfigContext = createContext<ReturnType<typeof createConfigScope> | null>(null);
const noSubscription = () => () => {};
const noConfig = () => empty;
export function useConfig() {
  const scope = useContext(AppConfigContext);
  const global = useSyncExternalStore(scope?.subscribe ?? noSubscription, scope?.snapshot ?? noConfig, noConfig);
  const local = useContext(ConfigContext);
  return useMemo(() => mergeConfig(mergeConfig(defaults, global), local), [global, local]);
}
