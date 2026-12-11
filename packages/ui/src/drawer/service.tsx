"use client";
import type { ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { notifyService } from "../_utils/notify-service";
import { DrawerComponent, type DrawerProps } from "./Drawer";

type Content = ReactNode | (() => ReactNode);
export interface DrawerConfig extends Omit<DrawerProps, "open" | "defaultOpen" | "onOpenChange" | "ref" | "children" |
  "title" | "footer" | "header" | "content"> {
  content: Content;
  title?: Content;
  header?: Content;
  footer?: Content;
}
export type DrawerUpdateConfig = Partial<Omit<DrawerConfig, "title" | "content" | "header" | "footer" |
  "onConfirm" | "onCancel" | "onClickOverlay" | "onKeyEscape" | "beforeClose" | "onGuardError" |
  "onOpen" | "onOpened" | "onClose" | "onClosed">>;
export interface DrawerReturn {
  close(): void;
  update(config: DrawerUpdateConfig): void;
}
export interface DrawerMethod { open(config: DrawerConfig): DrawerReturn }

function renderContent(content: Content) {
  return typeof content === "function" ? content() : content;
}
function open(initial: DrawerConfig): DrawerReturn {
  if (typeof document === "undefined" || !document.body) return { close() {}, update() {} };
  const host = document.createElement("div");
  document.body.appendChild(host);
  const root = createRoot(host);
  let config = initial;
  let mounted = false;
  let visible = true;
  let disposed = false;
  function finish() {
    if (disposed) return;
    disposed = true;
    host.remove();
    queueMicrotask(() => root.unmount());
    notifyService(host.ownerDocument, config.onClosed);
  }
  function close() {
    if (!visible) return;
    visible = false;
    if (mounted) draw();
    else {
      notifyService(host.ownerDocument, config.onClose);
      finish();
    }
  }
  function draw() {
    const { title, content, header, footer, onOpen, onOpened, onClose, onConfirm, onCancel, onGuardError, onClickOverlay, onKeyEscape, ...props } = config;
    root.render(<DrawerComponent popupContainer={false} {...props} unmountOnClose open={visible}
      onOpen={() => { mounted = true; notifyService(host.ownerDocument, onOpen); }}
      onOpened={() => notifyService(host.ownerDocument, onOpened)}
      onClose={() => notifyService(host.ownerDocument, onClose)}
      onOpenChange={close} onClosed={finish}
      onConfirm={event => notifyService(host.ownerDocument, onConfirm, event)}
      onCancel={event => notifyService(host.ownerDocument, onCancel, event)}
      onGuardError={(error, action) => notifyService(host.ownerDocument, onGuardError, error, action)}
      onClickOverlay={event => notifyService(host.ownerDocument, onClickOverlay, event)}
      onKeyEscape={event => notifyService(host.ownerDocument, onKeyEscape, event)}
      title={renderContent(title)} header={renderContent(header)}
      footer={footer == null || typeof footer === "boolean" ? footer ?? undefined : () => renderContent(footer)}>
      {renderContent(content)}
    </DrawerComponent>);
  }
  draw();
  return {
    close,
    update(options) {
      if (!visible) return;
      config = { ...config, ...options };
      draw();
    },
  };
}
export const Drawer = Object.assign(DrawerComponent, { open });
