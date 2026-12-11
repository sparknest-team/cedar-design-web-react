"use client";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { forwardRef, useImperativeHandle, useRef, useState, type CSSProperties, type Ref } from "react";
import { Overlay, type OverlayInstance, type OverlayProps } from "../overlay";
import { useOverlayPhase } from "../overlay/phase";
import { useModalKeyboard } from "../overlay/useModalKeyboard";
import { useConfig } from "../config-provider/context";
import { createNamespace } from "@cedar-design/shared-react";
import { DialogPanel, type DialogPanelProps, type DialogFooterActions } from "./DialogPanel";
import { useDialogActions, type DialogAction, type DialogBeforeClose } from "./useDialogActions";
import { dialogProps } from "./props";
import { useDialogDrag } from "./useDialogDrag";

export interface DialogInstance extends DialogFooterActions {}
export interface DialogProps extends Omit<DialogPanelProps, "onCancel" | "onConfirm" | "onOpen" | "onClose">,
  Pick<OverlayProps, "open" | "defaultOpen" | "popupContainer" | "onOpenChange" | "lockScroll" | "zIndex" | "onOpen" | "onOpened" | "onClose" | "onClosed" | "onKeyEscape" | "unmountOnClose" | "escToClose" | "overlayClosable"> {
  ref?: Ref<DialogInstance>;
  width?: number | string;
  top?: number | string;
  alignCenter?: boolean;
  overlay?: boolean;
  overlayClass?: string;
  overlayStyle?: CSSProperties;
  overlayAnimationName?: string;
  dialogAnimationName?: string;
  dialogClass?: string;
  dialogStyle?: CSSProperties;
  closeOnRouteChange?: boolean;
  beforeClose?: DialogBeforeClose;
  onConfirm?: (event: Event) => void;
  onCancel?: (event: Event) => void;
  onGuardError?: (error: unknown, action: DialogAction) => void;
  onClickOverlay?: (event: Event) => void;
}

export const Dialog = forwardRef<DialogInstance, DialogProps>(function Dialog({ open, defaultOpen = false, onOpenChange, overlay = true, overlayClass, overlayStyle,
  overlayClosable = true, escToClose = true, popupContainer, lockScroll, zIndex, dir, closeOnRouteChange,
  unmountOnClose = false, onKeyEscape, onClickOverlay, beforeClose, onGuardError, onCancel, onConfirm,
  onOpen, onOpened, onClose, onClosed, className, style, dialogClass, dialogStyle, width, top, alignCenter = true,
  overlayAnimationName, dialogAnimationName, ...panelProps }, ref) {
  const prefix = createNamespace("dialog", useConfig().prefixCls).n();
  const layer = useRef<OverlayInstance>(null);
  const [panel, setPanel] = useState<HTMLDivElement | null>(null);
  const { open: shown, isOpen, pending, request, close } = useDialogActions({
    open, defaultOpen, beforeClose, onGuardError, onConfirm, onCancel,
    confirmDisabled: panelProps.confirmButtonDisabled || panelProps.confirmButtonProps?.disabled,
    cancelDisabled: panelProps.cancelButtonDisabled || panelProps.cancelButtonProps?.disabled,
    commitClose() { onOpenChange?.(false); },
  });
  const actions: DialogFooterActions = {
    confirm: event => { void request("confirm", event); },
    cancel: event => { void request("cancel", event); },
    close: event => { void request("close", event); },
  };
  useImperativeHandle(ref, () => ({ ...actions, close }));
  const drag = useDialogDrag(shown && !!panelProps.draggable, !!panelProps.fullscreen, popupContainer);
  const [backdrop, setBackdrop] = useState<HTMLDivElement | null>(null);
  const { phase } = useOverlayPhase(shown, panel, {
    onOpen, onOpened, onClose,
    onClosed() { drag.reset(); onClosed?.(); },
  }, dialogAnimationName ?? dialogProps.dialogAnimationName.default(panelProps), "*");
  useOverlayPhase(shown, backdrop, {}, overlayAnimationName ?? dialogProps.overlayAnimationName.default(panelProps));
  const visible = shown || phase === "closing";
  useModalKeyboard(shown, panel, layer, closeOnRouteChange, request);
  const pressed = useRef(false);
  useLayoutEffect(() => { pressed.current = false; }, [shown]);
  return <Overlay ref={layer} open={visible} escToClose={false} overlayClosable={false}
    popupContainer={popupContainer} lockScroll={lockScroll} zIndex={zIndex} dir={dir}
    unmountOnClose={unmountOnClose}
    onKeyEscape={event => { if (!isOpen()) return; onKeyEscape?.(event); if (escToClose) { event.preventDefault(); actions.close(event); } }}
    className={[prefix + "-container", className].filter(Boolean).join(" ")} style={style}>
    {overlay && <div ref={setBackdrop} role="presentation" className={[prefix + "-overlay", overlayClass].filter(Boolean).join(" ")} style={overlayStyle}/>}
    <div className={[prefix + "-wrapper", alignCenter && !panelProps.fullscreen && prefix + "-wrapper-align-center",
      drag.transform && prefix + "-wrapper-moved"].filter(Boolean).join(" ")}
      onPointerDown={event => { pressed.current = isOpen() && event.target === event.currentTarget; }}
      onPointerCancel={() => { pressed.current = false; }}
      onClick={event => {
        const outside = pressed.current && event.target === event.currentTarget;
        pressed.current = false;
        if (!outside || !isOpen() || !layer.current?.isTopLayer(event.nativeEvent)) return;
        onClickOverlay?.(event.nativeEvent);
        if (overlayClosable) actions.close(event.nativeEvent);
      }}>
      <DialogPanel {...panelProps} dialogPrefix={prefix} panelRef={setPanel} actions={actions} pending={pending}
        onHeaderPointerDown={drag.pointerDown} className={dialogClass}
        style={{...dialogStyle, width: width && !panelProps.fullscreen ? width : undefined, top: alignCenter ? undefined : top, transform: drag.transform}}/>
    </div>
  </Overlay>;
});
