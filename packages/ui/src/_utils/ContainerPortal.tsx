"use client";
import { useLayoutEffect } from "./use-layout-effect";
import { useCallback, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { watchCardOwner } from "../card/owner";
import { placePopupHost } from "../trigger/popup-host";

const subscribe = () => () => {};
const clientSnapshot = () => false;
const serverSnapshot = () => true;

export function useHydrating() {
  return useSyncExternalStore(subscribe, clientSnapshot, serverSnapshot);
}

export function ContainerPortal({ popupContainer, children, onAnchorChange }: { onAnchorChange?: (anchor: HTMLSpanElement | null) => void; popupContainer?: false | HTMLElement | string; children: ReactNode }) {
  const local = popupContainer === false;
  const [anchor, setAnchor] = useState<HTMLSpanElement | null>(null);
  const attachAnchor = useCallback((node: HTMLSpanElement | null) => {
    setAnchor(node);
    onAnchorChange?.(node);
  }, [onAnchorChange]);
  const portal = useRef<HTMLDivElement | null>(null);
  const [host, setHost] = useState<HTMLDivElement | null>(null);
  const hydrating = useHydrating();
  useLayoutEffect(() => {
    if (!anchor) return;
    const element = anchor.ownerDocument.createElement("div");
    element.style.display = "contents";
    portal.current = element;
    return () => { element.remove(); portal.current = null; };
  }, [anchor]);
  useLayoutEffect(() => {
    const element = portal.current;
    if (!element || !anchor) return;
    if (local && !anchor.isConnected && anchor.parentElement) {
      placePopupHost(element, anchor.parentElement, anchor.nextSibling, true);
      setHost(element);
    }
    return watchCardOwner(anchor, doc => {
      let target: Element | DocumentFragment | null;
      if (popupContainer === false) target = anchor.parentNode as Element | DocumentFragment;
      else if (typeof popupContainer === "string") {
        try { target = doc.querySelector(popupContainer); } catch { target = null; }
      } else target = popupContainer ?? null;
      placePopupHost(element, target ?? doc.body, local ? anchor.nextSibling : undefined, true);
      setHost(element);
      return () => {};
    });
  }, [anchor, local, popupContainer]);

  return <><span hidden ref={attachAnchor} />{host ? createPortal(children, host) : hydrating && local ? children : null}</>;
}
