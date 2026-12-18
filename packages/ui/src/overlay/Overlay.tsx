"use client";
import { popupContainerProp } from "../_utils/popup-container-prop";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import {
  forwardRef,
  useImperativeHandle,
  useRef,
  useState,
  type HTMLAttributes,
} from "react";
import { ownsEscape } from "../trigger/popup-scope";
import { isTopVisualSurface } from "../card/floating";
import { useOverlayPhase } from "./phase";
import { useOverlayLayer } from "./useOverlayLayer";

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
    const [node, setNode] = useState<HTMLDivElement | null>(null);
    const { phase, ever } = useOverlayPhase(
      shown,
      node,
      { onOpen, onOpened, onClose, onClosed },
      base + "--fade",
    );
    const visible = shown || phase === "closing";
    const rendered = shown || phase !== "closed" || (!unmountOnClose && ever);
    const press = useRef(false);
    const options = useRef({ open, onOpenChange, escToClose, onKeyEscape });
    useLayoutEffect(() => {
      options.current = { open, onOpenChange, escToClose, onKeyEscape };
    });
    const layer = useOverlayLayer({
      shown,
      visible,
      lockScroll,
      popupContainer,
      zIndex,
      dir,
      onEscape(event) {
        options.current.onKeyEscape?.(event);
        if (options.current.escToClose) {
          event.preventDefault();
          requestClose();
        }
      },
    });
    function requestClose() {
      if (!layer.interactive.current) return;
      if (options.current.open === undefined) {
        layer.interactive.current = false;
        setLocal(false);
      }
      options.current.onOpenChange?.(false);
    }
    useLayoutEffect(() => {
      press.current = false;
    }, [shown]);
    useImperativeHandle(
      ref,
      () => ({
        isTopLayer: layer.isTopLayer,
      }),
      [layer.isTopLayer],
    );
    const attachNode = (el: HTMLDivElement | null) => {
      setNode(el);
      layer.setNode(el);
    };
    const content = rendered ? (
      <div
        {...layer.theme}
        {...attrs}
        ref={attachNode}
        dir={layer.readingDirection}
        className={[base, className].filter(Boolean).join(" ")}
        style={{
          ...layer.containerStyle,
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
              !layer.owner ||
              !layer.interactive.current ||
              !isTopVisualSurface(layer.owner, layer.id) ||
              !ownsEscape(layer.owner, layer.scope, e.nativeEvent)
            )
              return;
            onClick?.(e.nativeEvent);
            if (overlayClosable) requestClose();
          }}
        />
        <div className={base + "__content"}>{children}</div>
      </div>
    ) : null;
    return layer.renderLayer(content);
  },
);

export const Overlay = withPropsDefaults<OverlayProps, OverlayInstance>(OverlayControl, overlayProps);
