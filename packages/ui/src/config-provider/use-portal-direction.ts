"use client";
import { useCallback, useSyncExternalStore } from "react";
import { anchorDirection, observeAnchorDirection } from "../trigger/anchor-direction";
import { useConfig } from "./context";

const noop = () => {};

export function usePortalDirection(anchor: Element | null, explicit?: string) {
  const { dir: inherited } = useConfig();
  const subscribe = useCallback((change: () => void) => {
    if (!anchor || explicit !== undefined) return noop;
    return observeAnchorDirection(anchor, inherited, change) ?? noop;
  }, [anchor, explicit, inherited]);
  const fallback = () => explicit ?? inherited ?? "ltr";
  return useSyncExternalStore(subscribe,
    () => anchor && explicit === undefined ? anchorDirection(anchor, inherited) : fallback(),
    fallback,
  );
}
