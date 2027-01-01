"use client";
import { useMemo, useSyncExternalStore } from "react";
import { useConfig } from "../config-provider/context";
import type { CedarI18nMessages, CedarLang } from "./types";

const messages = new Map<string, CedarLang>();
const listeners = new Set<() => void>();
let current = "zh-CN";

function notify() {
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function snapshot(): CedarLang | undefined {
  return messages.get(current);
}

export function getLocale() {
  return current;
}

export function addI18nMessages(
  next: CedarI18nMessages,
  options?: { overwrite?: boolean },
) {
  for (const [key, value] of Object.entries(next)) {
    if (!messages.has(key) || options?.overwrite) {
      messages.set(key, value);
    }
  }
  notify();
}

export function useLocale(locale: string) {
  if (!messages.has(locale) && locale !== "zh-CN") {
    console.warn(`use ${locale} failed! Please add ${locale} first`);
    return;
  }
  current = locale;
  notify();
}

export function useI18n(defaultSlice?: Partial<CedarLang>) {
  const global = useSyncExternalStore(subscribe, snapshot, snapshot);
  const globalLocale = useSyncExternalStore(subscribe, getLocale, getLocale);
  const configured = useConfig().locale ?? global;
  const i18nMessage = useMemo(
    () =>
      (configured
        ? defaultSlice
          ? { ...defaultSlice, ...configured }
          : configured
        : { locale: globalLocale, ...defaultSlice }) as CedarLang,
    [configured, defaultSlice, globalLocale],
  );
  return {
    i18nMessage,
    locale: i18nMessage.locale || globalLocale,
    t(key: string, ...args: (string | number)[]) {
      let value: unknown = i18nMessage;
      for (const part of key.split(".")) {
        if (!value || typeof value !== "object" || !Object.hasOwn(value, part)) {
          return key;
        }
        value = (value as Record<string, unknown>)[part];
      }
      return typeof value === "string"
        ? value.replace(/{(\d+)}/g, (match, index: string) =>
            String(args[Number(index)] ?? match),
          )
        : key;
    },
  };
}
