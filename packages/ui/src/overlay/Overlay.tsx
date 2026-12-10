"use client";
import { popupContainerProp } from "../_utils/popup-container-prop";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { createPortal } from "react-dom";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import {
  forwardRef,
  useContext,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type HTMLAttributes,
} from "react";
import { usePortalDirection } from "../config-provider/use-portal-direction";
import { usePopupZIndex } from "../context/z-index";
import { useThemeScope } from "../theme-provider/ThemeProvider";
import { PopupParent, notifyPopupLevels, registerScope, ownsEscape } from "../trigger/popup-scope";
import { placePopupHost } from "../trigger/popup-host";
import {
  CardAncestors,
  registerVisualSurface,
  isTopVisualSurface,
} from "../card/floating";
import { watchCardOwner } from "../card/owner";
import { acquireScrollLock } from "./scroll-lock";
import { useOverlayPhase } from "./phase";

export interface OverlayProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "onClick" | "onOpen" | "onClose"
> {
  open?: boolean;
  defaultOpen?: boolean;
  overlayClosable?: boolean;
  lockScroll?: boolean;
  unmountOnClose?: boolean;
  escToClose?: boolean;
  popupContainer?: string | HTMLElement | false;
  zIndex?: number;
  onOpenChange?: (open: boolean) => void;
  onClick?: (event: MouseEvent) => void;
  onKeyEscape?: (event: KeyboardEvent) => void;
  onOpen?: () => void;
  onOpened?: () => void;
  onClose?: () => void;
  onClosed?: () => void;
}
export interface OverlayInstance {
  isTopLayer(event?: Event): boolean;
}
export const overlayProps = {
  open: { type: Boolean, default: undefined },
  defaultOpen: { type: Boolean, default: false },
  overlayClosable: { type: Boolean, default: true },
  lockScroll: { type: Boolean, default: true },
  unmountOnClose: { type: Boolean, default: true },
  escToClose: { type: Boolean, default: true },
  popupContainer: popupContainerProp,
  zIndex: Number,
} as const;
const base = "c-overlay";
const noSubscription = () => () => {},
  server = () => true,
  client = () => false;
const OverlayControl = forwardRef<OverlayInstance, OverlayProps>(
  function Overlay(
    {
      open,
      defaultOpen = false,
      overlayClosable = true,
      lockScroll = true,
      unmountOnClose = true,
      escToClose = true,
      popupContainer,
      zIndex,
      onOpenChange,
      onClick,
      onKeyEscape,
      onOpen,
      onOpened,
      onClose,
      onClosed,
      dir,
      style,
      className,
      children,
      ...attrs
    },
    ref,
  ) {
    const [local, setLocal] = useState(defaultOpen),
      shown = open ?? local;
    const [anchor, setAnchor] = useState<HTMLSpanElement | null>(null),
      [host, setHost] = useState<HTMLDivElement | null>(null),
      [node, setNode] = useState<HTMLDivElement | null>(null);
    const readingDirection = usePortalDirection(anchor, dir);
    const [owner, setOwner] = useState<Document | null>(null);
    const theme = useThemeScope(),
      parent = useContext(PopupParent),
      parentScope = parent?.scope ?? null;
    const layer = usePopupZIndex(shown, 3),
      level = zIndex ?? layer;
    const { phase, ever } = useOverlayPhase(
      shown,
      node,
      { onOpen, onOpened, onClose, onClosed },
      base + "--fade",
    );
    const rendered = shown || phase !== "closed" || (!unmountOnClose && ever);
    const hydrating = useSyncExternalStore(noSubscription, client, server);
    // Preserve input state and focus in an initially open server-rendered overlay.
    const [inlineHydration] = useState(hydrating && popupContainer === false && shown);
    const portal = useRef<HTMLDivElement | null>(null);
    const press = useRef(false);
    const ancestors = useContext(CardAncestors);
    const [id] = useState(() => Symbol("overlay"));
    const ancestry = useMemo(() => [...ancestors, id], [ancestors, id]);
    const interactive = useRef(shown);
    useLayoutEffect(() => {
      interactive.current = shown;
    });
    const visible = shown || phase === "closing";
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
      if (owner && shown) notifyPopupLevels(owner);
    }, [owner, shown, level]);
    const scope = useMemo(
      () => ({
        parent: parentScope,
        elements: () => [node],
        level: () => levelRef.current,
      }),
      [parentScope, node],
    );
    const value = useMemo(() => ({ scope, open: shown }), [scope, shown]);
    const options = useRef({ open, onOpenChange, escToClose, onKeyEscape });
    useLayoutEffect(() => {
      options.current = { open, onOpenChange, escToClose, onKeyEscape };
    });
    function requestClose() {
      if (!interactive.current) return;
      if (options.current.open === undefined) {
        interactive.current = false;
        setLocal(false);
      }
      options.current.onOpenChange?.(false);
    }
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
        if (popupContainer === false)
          target = anchor.parentNode as Element | DocumentFragment | null;
        else if (typeof popupContainer === "string") {
          try {
            target = doc.querySelector(popupContainer) ?? doc.body;
          } catch {
            target = doc.body;
          }
        } else target = popupContainer ?? doc.body;
        if (target) {
          placePopupHost(
            element,
            target,
            popupContainer === false ? anchor.nextSibling : undefined,
            shown,
          );
          setHost(element);
        }
        return () => {};
      });
    }, [anchor, popupContainer, shown]);
    useLayoutEffect(() => {
      if (!node) return;
      return watchCardOwner(node, (doc) => {
        setOwner(doc);
        return () => setOwner(null);
      });
    }, [node]);
    const locked = lockScroll && (shown || phase === "closing");
    useLayoutEffect(() => {
      if (!node || !owner || !locked) return;
      const target =
        popupContainer === false ? owner.body : host?.parentElement;
      if (target) return acquireScrollLock(target, { reserveScrollBar: true });
    }, [host, node, owner, popupContainer, locked]);
    useLayoutEffect(() => {
      press.current = false;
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
        )
          return;
        options.current.onKeyEscape?.(event);
        if (options.current.escToClose) {
          event.preventDefault();
          requestClose();
        }
      };
      owner.addEventListener("keydown", key);
      return () => {
        owner.removeEventListener("keydown", key);
        unregister();
      };
    }, [shown, owner, scope, node, id]);
    useImperativeHandle(
      ref,
      () => ({
        isTopLayer: (event?: Event) =>
          !!owner &&
          interactive.current &&
          isTopVisualSurface(owner, id) &&
          ownsEscape(owner, scope, event),
      }),
      [owner, scope, id],
    );
    const content = rendered ? (
      <div
        {...theme}
        {...attrs}
        ref={setNode}
        dir={readingDirection}
        className={[base, className].filter(Boolean).join(" ")}
        style={{
          ...theme?.style,
          zIndex: level,
          ...style,
          ...(phase === "closed" ? { display: "none" } : {}),
        }}
      >
        <div
          className={base + "__backdrop"}
          role="presentation"
          onPointerDown={(e) => {
            press.current = e.target === e.currentTarget;
          }}
          onPointerCancel={() => {
            press.current = false;
          }}
          onClick={(e) => {
            const valid = press.current && e.target === e.currentTarget;
            press.current = false;
            if (
              !valid ||
              !owner ||
              !interactive.current ||
              !isTopVisualSurface(owner, id) ||
              !ownsEscape(owner, scope, e.nativeEvent)
            )
              return;
            onClick?.(e.nativeEvent);
            if (overlayClosable) requestClose();
          }}
        />
        <div className={base + "__content"}>{children}</div>
      </div>
    ) : null;
    return (
      <CardAncestors.Provider value={ancestry}>
        <PopupParent.Provider value={value}>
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
  },
);

export const Overlay = withPropsDefaults<OverlayProps, OverlayInstance>(OverlayControl, overlayProps);
