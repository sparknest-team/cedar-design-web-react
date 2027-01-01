"use client";
import { createPortal } from "react-dom";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import {
  useContext,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type ReactNode,
} from "react";
import { usePortalDirection } from "../config-provider/use-portal-direction";
import { usePopupZIndex } from "../context/z-index";
import { useThemeScope } from "../theme-provider/ThemeProvider";
import { PopupParent, notifyPopupLevels, registerScope, ownsEscape } from "../trigger/popup-scope";
import { placePopupHost } from "../trigger/popup-host";
import { CardAncestors, registerVisualSurface, isTopVisualSurface } from "../card/floating";
import { watchCardOwner } from "../card/owner";
import { acquireScrollLock, resolveScrollLockTarget } from "./scroll-lock";
import type { OverlayInstance } from "./Overlay";

const noSubscription = () => () => {};
const server = () => true;
const client = () => false;

export interface OverlayLayerOptions {
  shown: boolean;
  visible: boolean;
  lockScroll?: boolean;
  popupContainer?: string | HTMLElement | false;
  zIndex?: number;
  dir?: string;
  onEscape?: (event: KeyboardEvent) => void;
}

export function useOverlayLayer({
  shown,
  visible,
  lockScroll = true,
  popupContainer,
  zIndex,
  dir,
  onEscape,
}: OverlayLayerOptions) {
  const [anchor, setAnchor] = useState<HTMLSpanElement | null>(null);
  const [host, setHost] = useState<HTMLDivElement | null>(null);
  const [node, setNode] = useState<HTMLDivElement | null>(null);
  const readingDirection = usePortalDirection(anchor, dir);
  const [owner, setOwner] = useState<Document | null>(null);
  const theme = useThemeScope();
  const parent = useContext(PopupParent);
  const parentScope = parent?.scope ?? null;
  const layer = usePopupZIndex(visible, 3);
  const level = zIndex ?? layer;
  const hydrating = useSyncExternalStore(noSubscription, client, server);
  const [inlineHydration] = useState(hydrating && popupContainer === false && visible);
  const portal = useRef<HTMLDivElement | null>(null);
  const ancestors = useContext(CardAncestors);
  const [id] = useState(() => Symbol("overlay"));
  const ancestry = useMemo(() => [...ancestors, id], [ancestors, id]);
  const interactive = useRef(shown);
  useLayoutEffect(() => {
    interactive.current = shown;
  });
  useLayoutEffect(() => {
    if (!visible || !node || !owner) return;
    return registerVisualSurface(owner, id, {
      node,
      ancestors,
      positioned: false,
      zIndex: level,
      receivesInput: () => interactive.current,
    });
  }, [visible, node, owner, id, ancestors, level]);
  const levelRef = useRef(level);
  useLayoutEffect(() => {
    levelRef.current = level;
    if (owner && visible) notifyPopupLevels(owner);
  }, [owner, visible, level]);
  const scope = useMemo(
    () => ({
      parent: parentScope,
      elements: () => [node],
      level: () => levelRef.current,
    }),
    [parentScope, node],
  );
  const contextValue = useMemo(() => ({ scope, open: visible }), [scope, visible]);
  const escapeHandler = useRef(onEscape);
  useLayoutEffect(() => {
    escapeHandler.current = onEscape;
  });
  useLayoutEffect(() => {
    if (!anchor) return;
    const next = anchor.ownerDocument.createElement("div");
    next.style.display = "contents";
    portal.current = next;
    return () => {
      next.remove();
      portal.current = null;
    };
  }, [anchor]);
  useLayoutEffect(() => {
    const element = portal.current;
    if (!anchor || !element) return;
    return watchCardOwner(anchor, (doc) => {
      let target: Element | DocumentFragment | null;
      if (popupContainer === false) {
        target = anchor.parentNode as Element | DocumentFragment | null;
      } else if (typeof popupContainer === "string") {
        try {
          target = doc.querySelector(popupContainer) ?? doc.body;
        } catch {
          target = doc.body;
        }
      } else {
        target = popupContainer ?? doc.body;
      }
      if (target) {
        placePopupHost(
          element,
          target,
          popupContainer === false ? anchor.nextSibling : undefined,
          visible,
        );
        setHost(element);
      }
      return () => {};
    });
  }, [anchor, popupContainer, visible]);
  useLayoutEffect(() => {
    if (!node) return;
    return watchCardOwner(node, (doc) => {
      setOwner(doc);
      return () => setOwner(null);
    });
  }, [node]);
  const locked = lockScroll && visible;
  useLayoutEffect(() => {
    if (!node || !owner || !locked) return;
    const target = resolveScrollLockTarget(popupContainer === false ? owner.body : host?.parentElement);
    if (target) return acquireScrollLock(target, { reserveScrollBar: true });
  }, [host, node, owner, popupContainer, locked]);
  useLayoutEffect(() => {
    if (!shown || !owner || !node) return;
    const unregister = registerScope(owner, scope);
    const key = (event: KeyboardEvent) => {
      if (
        !interactive.current ||
        event.defaultPrevented ||
        event.isComposing ||
        event.keyCode === 229 ||
        event.key !== "Escape" ||
        !isTopVisualSurface(owner, id) ||
        !ownsEscape(owner, scope, event)
      ) {
        return;
      }
      escapeHandler.current?.(event);
    };
    owner.addEventListener("keydown", key);
    return () => {
      owner.removeEventListener("keydown", key);
      unregister();
    };
  }, [shown, owner, scope, node, id]);
  const isTopLayer = useMemo(
    () => (event?: Event) =>
      !!owner &&
      interactive.current &&
      isTopVisualSurface(owner, id) &&
      ownsEscape(owner, scope, event),
    [owner, id, scope],
  );
  const instanceRef = useRef<OverlayInstance>({ isTopLayer });
  useLayoutEffect(() => {
    instanceRef.current = { isTopLayer };
  }, [isTopLayer]);

  const containerStyle: CSSProperties = {
    ...theme?.style,
    zIndex: level,
  };

  function renderLayer(content: ReactNode) {
    return (
      <CardAncestors.Provider value={ancestry}>
        <PopupParent.Provider value={contextValue}>
          <span hidden ref={setAnchor} />
          {inlineHydration && popupContainer === false
            ? content
            : host
              ? createPortal(content, host)
              : hydrating && popupContainer === false
                ? content
                : null}
        </PopupParent.Provider>
      </CardAncestors.Provider>
    );
  }

  return {
    id,
    owner,
    host,
    node,
    setNode,
    scope,
    interactive,
    theme,
    readingDirection,
    containerStyle,
    instanceRef,
    isTopLayer,
    renderLayer,
  };
}
