"use client";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { forwardRef, useId, useImperativeHandle, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from "react";
import { Button } from "../button";
import type { DialogProps, DialogInstance } from "../dialog/Dialog";
import { useDialogActions } from "../dialog/useDialogActions";
import { useI18n } from "../locale/runtime";
import { drawerDefault } from "../locale/defaults/drawer";
import { MessageIcon } from "../message/MessageIcon";
import { useOverlayLayer } from "../overlay/useOverlayLayer";
import { useOverlayPhase } from "../overlay/phase";
import { useModalKeyboard } from "../overlay/useModalKeyboard";

import { drawerProps, type DrawerPlacement } from "./props";
export type DrawerInstance = DialogInstance;
export interface DrawerProps extends Omit<DialogProps, "type" | "message" | "messageAlign" | "titleAlign" | "simple" |
  "draggable" | "fullscreen" | "alignCenter" | "hideTitle" | "confirmButton" | "dialogClass" | "dialogStyle" | "dialogAnimationName" | "top"> {
  placement?: DrawerPlacement;
  height?: number | string;
  drawerClass?: string;
  drawerStyle?: CSSProperties;
  header?: boolean | ReactNode;
}

const DrawerControl = forwardRef<DrawerInstance, DrawerProps>(function Drawer({
  open, defaultOpen = false, onOpenChange, title, ariaLabel, children, placement = "right", width = 250, height = 250,
  header = true, footer = true, topDivider, bottomDivider, flush, closable = true, closeButtonAriaLabel = "Close drawer",
  cancelButton = true, confirmButtonText, cancelButtonText, confirmButtonDisabled, cancelButtonDisabled,
  confirmButtonLoading, cancelButtonLoading, confirmButtonProps, cancelButtonProps, bodyClass, bodyStyle, drawerClass,
  drawerStyle, overlay = true, overlayClass, overlayStyle, overlayAnimationName = "fade-drawer", overlayClosable = true,
  escToClose = true, closeOnRouteChange, lockScroll, zIndex, popupContainer, unmountOnClose = false,
  onOpen, onOpened, onClose, onClosed, onKeyEscape, onClickOverlay, beforeClose, onGuardError, onConfirm, onCancel,
  className, style, dir, ...attrs
}, ref) {
  const [panel, setPanel] = useState<HTMLDivElement | null>(null);
  const [backdrop, setBackdrop] = useState<HTMLDivElement | null>(null);
  const { t } = useI18n(drawerDefault);
  const titleId = useId();
  const { open: shown, isOpen, pending, request, close } = useDialogActions({
    open, defaultOpen, beforeClose, onGuardError, onConfirm, onCancel, confirmDisabled: confirmButtonDisabled, cancelDisabled: cancelButtonDisabled,
    commitClose() { onOpenChange?.(false); },
  });
  const actions: DrawerInstance = {
    confirm: event => { void request("confirm", event); },
    cancel: event => { void request("cancel", event); },
    close: event => { void request("close", event); },
  };
  useImperativeHandle(ref, () => ({ ...actions, close }));
  const { phase, ever } = useOverlayPhase(shown, panel, {onOpen, onOpened, onClose, onClosed}, "slide-" + placement + "-drawer", "transform");
  useOverlayPhase(shown, backdrop, {}, overlayAnimationName);
  const visible = shown || phase === "closing";
  const rendered = shown || phase !== "closed" || (!unmountOnClose && ever);
  const layer = useOverlayLayer({
    shown: visible,
    visible,
    lockScroll,
    popupContainer,
    zIndex,
    dir,
    onEscape(event) {
      if (!isOpen()) return;
      onKeyEscape?.(event);
      if (escToClose) {
        event.preventDefault();
        actions.close(event);
      }
    },
  });
  useModalKeyboard(shown, panel, layer.instanceRef, closeOnRouteChange, request);
  const pressed = useRef(false);
  useLayoutEffect(() => { pressed.current = false; }, [shown]);
  const labelled = header === true && title != null && typeof title !== "string" && !ariaLabel && !attrs["aria-label"];
  const container = layer.host?.parentElement;
  const absolute = popupContainer === false || (container && container !== panel?.ownerDocument.body);
  const horizontal = placement === "right" || placement === "left";

  function button(action: "confirm" | "cancel") {
    const confirm = action === "confirm";
    const options = confirm ? confirmButtonProps : cancelButtonProps;
    const loading = pending === action || (confirm ? confirmButtonLoading : cancelButtonLoading);
    const disabled = !!pending || (confirm ? confirmButtonDisabled : cancelButtonDisabled);
    function click(event: MouseEvent<HTMLButtonElement> & MouseEvent<HTMLAnchorElement>) {
      options?.onClick?.(event);
      if (!event.defaultPrevented && !disabled && !loading) actions[action](event.nativeEvent);
    }
    return <Button variant={confirm ? "text" : undefined} {...options} disabled={disabled} loading={loading} onClick={click}>
      {confirm ? confirmButtonText || t("drawer.confirmButtonText") : cancelButtonText || t("drawer.cancelText")}
    </Button>;
  }
  return layer.renderLayer(rendered ? (
    <div {...layer.theme} ref={layer.setNode} dir={layer.readingDirection}
      className={["c-drawer-container", className].filter(Boolean).join(" ")}
      style={{ ...layer.containerStyle, position: absolute ? "absolute" : undefined, ...style, ...(visible ? {} : { display: "none" }) }}>
      {overlay && <div ref={setBackdrop} role="presentation" className={["c-drawer-overlay",overlayClass].filter(Boolean).join(" ")}
        style={overlayStyle} onPointerDown={event => { pressed.current = isOpen() && event.target === event.currentTarget; }}
        onPointerCancel={() => { pressed.current = false; }} onClick={event => {
          const valid = pressed.current && event.target === event.currentTarget;
          pressed.current = false;
          if (!valid || !isOpen() || !layer.isTopLayer(event.nativeEvent)) return;
          onClickOverlay?.(event.nativeEvent);
          if (overlayClosable) actions.close(event.nativeEvent);
        }}/>}
      <div {...attrs} ref={setPanel} role="dialog" tabIndex={-1} aria-modal="true" data-modal-focus-root=""
        aria-busy={!!pending || undefined} aria-label={attrs["aria-label"] ?? ariaLabel ?? (typeof title === "string" ? title : undefined)}
        aria-labelledby={attrs["aria-labelledby"] ?? (labelled ? titleId : undefined)}
        className={["c-drawer", flush && "c-drawer--flush", drawerClass].filter(Boolean).join(" ")}
        style={{[placement]: 0, ...drawerStyle, ...(horizontal ? {width} : {height})}}>
        {header !== false && <div className={"c-drawer-header" + (topDivider ? " c-drawer-header--divider" : "")}>
          {header === true ? <>
            {title != null && <div className="c-drawer-title" id={labelled ? titleId : undefined}>{title}</div>}
            {closable && <button type="button" aria-label={closeButtonAriaLabel} className="c-drawer-close-btn"
              onClick={event => actions.close(event.nativeEvent)}><MessageIcon name="close"/></button>}
          </> : header}
        </div>}
        <div className={["c-drawer-body", bodyClass].filter(Boolean).join(" ")} style={bodyStyle}>
          {pending && (pending === "close" || !footer || typeof footer === "function") && <MessageIcon name="loading"/>}
          {children}
        </div>
        {footer && <div className={"c-drawer-footer" + (bottomDivider ? " c-drawer-footer--divider" : "")}>
          {typeof footer === "function" ? footer(actions) : <>{cancelButton && button("cancel")}{button("confirm")}</>}
        </div>}
      </div>
    </div>
  ) : null);
});

export const DrawerComponent = withPropsDefaults<DrawerProps, DrawerInstance>(DrawerControl, drawerProps);
