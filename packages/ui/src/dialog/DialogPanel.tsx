"use client";
import { useId, type CSSProperties, type HTMLAttributes, type MouseEvent, type ReactNode, type Ref } from "react";
import { Button, type ButtonProps } from "../button";
import { useI18n } from "../locale/runtime";
import { dialogDefault } from "../locale/defaults/dialog";
import { MessageIcon } from "../message/MessageIcon";
import type { DialogAction } from "./useDialogActions";

export interface DialogFooterActions {
  confirm(event?: Event): void;
  cancel(event?: Event): void;
  close(event?: Event): void;
}

export interface DialogPanelProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  ariaLabel?: string;
  title?: ReactNode;
  message?: ReactNode;
  messageAlign?: "left" | "center" | "right";
  titleAlign?: "start" | "center";
  status?: "info" | "success" | "warning" | "danger";
  simple?: boolean;
  fullscreen?: boolean;
  draggable?: boolean;
  hideTitle?: boolean;
  topDivider?: boolean;
  bottomDivider?: boolean;
  flush?: boolean;
  closable?: boolean;
  closeButtonAriaLabel?: string;
  confirmButton?: boolean;
  cancelButton?: boolean;
  confirmButtonText?: string;
  cancelButtonText?: string;
  confirmButtonProps?: ButtonProps;
  cancelButtonProps?: ButtonProps;
  confirmButtonDisabled?: boolean;
  cancelButtonDisabled?: boolean;
  confirmButtonLoading?: boolean;
  cancelButtonLoading?: boolean;
  bodyStyle?: CSSProperties;
  bodyClass?: string;
  footer?: boolean | ((actions: DialogFooterActions) => ReactNode);
}

interface PanelState {
  dialogPrefix: string;
  panelRef?: Ref<HTMLDivElement>;
  actions: DialogFooterActions;
  pending: DialogAction | null;
  onHeaderPointerDown?: HTMLAttributes<HTMLDivElement>["onPointerDown"];
}

export function DialogPanel({
  dialogPrefix: prefix, panelRef, actions, pending, onHeaderPointerDown, title, message, children, status, simple, fullscreen, draggable,
  hideTitle, topDivider, bottomDivider, flush, titleAlign = "center", messageAlign = "left",
  closable = true, closeButtonAriaLabel = "Close dialog", confirmButton = true, cancelButton = true,
  confirmButtonText, cancelButtonText, confirmButtonProps, cancelButtonProps, confirmButtonDisabled,
  cancelButtonDisabled, confirmButtonLoading, cancelButtonLoading, bodyStyle, bodyClass, footer = true,
  className, ariaLabel, ...attrs
}: DialogPanelProps & PanelState) {
  const { t } = useI18n(dialogDefault);
  const titleId = useId();
  const showFooter = footer && (confirmButton || cancelButton || typeof footer === "function");
  function button(action: "confirm" | "cancel") {
    const confirm = action === "confirm";
    const options = confirm ? confirmButtonProps : cancelButtonProps;
    const loading = pending === action || options?.loading || (confirm ? confirmButtonLoading : cancelButtonLoading);
    const disabled = !!pending || options?.disabled || (confirm ? confirmButtonDisabled : cancelButtonDisabled);
    function click(event: MouseEvent<HTMLButtonElement> & MouseEvent<HTMLAnchorElement>) {
      options?.onClick?.(event);
      if (!event.defaultPrevented && !loading && !disabled) actions[action](event.nativeEvent);
    }
    return <Button {...(confirm && {status: "primary" as const, variant: "default" as const})}
      {...options} disabled={disabled} loading={loading} onClick={click}>
      {confirm ? confirmButtonText || t("dialog.confirmButtonText") : cancelButtonText || t("dialog.cancelButtonText")}
    </Button>;
  }
  return <div {...attrs} ref={panelRef} role="dialog" aria-modal="true" data-modal-focus-root="" tabIndex={-1}
    aria-busy={!!pending || undefined} aria-label={attrs["aria-label"] ?? ariaLabel ?? (typeof title === "string" ? title : undefined)}
    aria-labelledby={attrs["aria-labelledby"] ?? (!attrs["aria-label"] && !ariaLabel && !hideTitle && title != null && typeof title !== "string" ? titleId : undefined)}
    className={[prefix, status && prefix + "--status-" + status, simple && prefix + "-simple", flush && prefix + "--flush", fullscreen && prefix + "-fullscreen",
      draggable && !fullscreen && prefix + "-draggable", className].filter(Boolean).join(" ")}>
    {!hideTitle && (title != null || closable) && <div onPointerDown={onHeaderPointerDown}
      className={prefix + "-header" + (topDivider ? " " + prefix + "-header--divider" : "")}>
      {title != null && <div id={titleId} className={prefix + "-title " + prefix + "-title-align-" + titleAlign}>
        {status && <span className={prefix + "-title-icon"}><MessageIcon name={status}/></span>}{title}
      </div>}
      {closable && <button type="button" className={prefix + "-close-btn"} aria-label={closeButtonAriaLabel}
        onClick={event => actions.close(event.nativeEvent)}><MessageIcon name="close"/></button>}
    </div>}
    <div className={[prefix + "-body", bodyClass].filter(Boolean).join(" ")} style={{textAlign: messageAlign, ...bodyStyle}}>
      {pending && (pending === "close" || !showFooter || typeof footer === "function") && <MessageIcon name="loading"/>}
      {children ?? message}
    </div>
    {showFooter && <div className={prefix + "-footer" + (bottomDivider ? " " + prefix + "-footer--divider" : "")}>
      {typeof footer === "function" ? footer(actions) : <>{cancelButton && button("cancel")}{confirmButton && button("confirm")}</>}
    </div>}
  </div>;
}
