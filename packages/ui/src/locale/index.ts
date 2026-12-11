"use client";
import { useSyncExternalStore } from "react";
import { useConfig } from "../config-provider/context";
import zhCN from "./lang/zh-cn";
import type { CedarI18nMessages } from "./types";
export type * from "./types";
export { default as cedarZhCN } from "./lang/zh-cn";
export { default as cedarEnUS } from "./lang/en-us";

const messages = new Map(Object.entries({ "zh-CN": zhCN }));
const listeners = new Set<() => void>();
let current = "zh-CN";
function notify() { for (const listener of listeners) listener(); }
function subscribe(listener: () => void) { listeners.add(listener); return () => { listeners.delete(listener); }; }
function snapshot() { return messages.get(current) ?? zhCN; }
export function getLocale() { return current; }
export function addI18nMessages(next: CedarI18nMessages, options?: { overwrite?: boolean }) {
  for (const [key, value] of Object.entries(next)) {
    if (!messages.has(key) || options?.overwrite) messages.set(key, value);
  }
  notify();
}
export function useLocale(locale: string) {
  if (!messages.has(locale)) { console.warn(`use ${locale} failed! Please add ${locale} first`); return; }
  current = locale;
  notify();
}
export function useI18n() {
  const global = useSyncExternalStore(subscribe, snapshot, snapshot);
  const i18nMessage = useConfig().locale ?? global;
  return { i18nMessage, locale: i18nMessage.locale, t(key: string, ...args: (string | number)[]) {
    let value: unknown = i18nMessage;
    for (const part of key.split(".")) {
      if (!value || typeof value !== "object" || !Object.hasOwn(value, part)) return key;
      value = (value as Record<string, unknown>)[part];
    }
    return typeof value === "string" ? value.replace(/{(\d+)}/g, (match, index: string) => String(args[Number(index)] ?? match)) : key;
  }};
}
