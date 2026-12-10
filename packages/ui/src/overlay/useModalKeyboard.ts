import { useLayoutEffect } from "../_utils/use-layout-effect";
import { useRef, type RefObject } from "react";
import type { OverlayInstance } from "./Overlay";
import { canRestoreFocus, resolveFocusedElement } from "../_utils/focusable";
import { cycleCardTab } from "../card/tab-scope";
import { watchCardOwner } from "../card/owner";

const focusOrigins = new WeakMap<HTMLElement, readonly HTMLElement[]>();

function collectOrigins(focused: Element | null) {
  const origins = focused && "focus" in focused ? [focused as HTMLElement] : [];
  for (let node = focused; node; node = node.parentElement ?? (node.getRootNode() as ShadowRoot).host ?? null) {
    const inherited = focusOrigins.get(node as HTMLElement);
    if (inherited) {
      origins.push(...inherited);
      break;
    }
  }
  return origins;
}

function readFocus(panel: HTMLElement, owner: Document) {
  const root = panel.getRootNode() as Document | ShadowRoot;
  let focused = root.activeElement ?? owner.activeElement;
  let document = owner;
  try {
    for (let frame = document.defaultView?.frameElement; frame; frame = document.defaultView?.frameElement) {
      document = frame.ownerDocument;
      if (document.activeElement !== frame) focused = document.activeElement;
    }
  } catch {
    // Only follow accessible ancestor documents.
  }
  return resolveFocusedElement(focused);
}

function isUnclaimed(element: Element | null) {
  return !element || element === element.ownerDocument.body || element === element.ownerDocument.documentElement;
}

export function useModalKeyboard(
  shown: boolean,
  panel: HTMLElement | null,
  layer: RefObject<OverlayInstance | null>,
  closeOnRouteChange: boolean | undefined,
  request: (action: "close", event: Event) => void,
) {
  const focusSession = useRef<{ origins?: readonly HTMLElement[] } | null>(null);
  const latest = useRef({closeOnRouteChange, request});
  useLayoutEffect(() => { latest.current = {closeOnRouteChange, request}; });
  useLayoutEffect(() => {
    if (!shown) return;
    focusSession.current = {};
    return () => { focusSession.current = null; };
  }, [shown]);
  useLayoutEffect(() => {
    const session = focusSession.current;
    if (!shown || !panel || !session) return;
    let onMove: (() => void) | undefined;
    return watchCardOwner(panel, owner => {
      let live = true;
      const view = owner.defaultView;
      const focusIfUnclaimed = () => {
        if (live && panel.ownerDocument === owner && focusSession.current === session && isUnclaimed(readFocus(panel, owner))) {
          panel.focus({preventScroll:true});
        }
      };
      onMove = () => queueMicrotask(focusIfUnclaimed);
      const entering = session.origins === undefined;
      const origins = session.origins ??= collectOrigins(readFocus(panel, owner));
      focusOrigins.set(panel, origins);
      if (entering) {
        panel.focus({preventScroll:true});
      } else {
        onMove();
      }
      const tab = (event: KeyboardEvent) => {
        if (panel.ownerDocument === owner && event.key === "Tab" && !event.defaultPrevented && layer.current?.isTopLayer(event)) cycleCardTab(event, [panel]);
      };
      const route = (event: Event) => {
        if (panel.ownerDocument === owner && latest.current.closeOnRouteChange && layer.current?.isTopLayer()) void latest.current.request("close", event);
      };
      owner.addEventListener("keydown", tab);
      view?.addEventListener("hashchange", route);
      view?.addEventListener("popstate", route);
      return closing => {
        live = false;
        owner.removeEventListener("keydown", tab);
        view?.removeEventListener("hashchange", route);
        view?.removeEventListener("popstate", route);
        focusOrigins.delete(panel);
        if (!closing || focusSession.current) return;
        const restore = () => {
          const current = readFocus(panel, owner);
          if (!focusSession.current && (isUnclaimed(current) || panel.contains(current))) {
            origins.find(canRestoreFocus)?.focus({preventScroll:true});
          }
        };
        restore();
        // React may restore the pre-commit selection after the cleanup.
        queueMicrotask(restore);
      };
    }, () => onMove?.());
  }, [shown, panel, layer]);
}
