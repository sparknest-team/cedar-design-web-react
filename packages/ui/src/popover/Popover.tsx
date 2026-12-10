"use client";
import { useConfig } from "../config-provider/context";
import { popupClassName } from "../trigger/class-value";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { popoverProps } from "./props";
import { forwardRef, type ReactNode } from "react";
import { AnchoredPopup, type AnchoredPopupProps, type PopupInstance } from "../trigger/AnchoredPopup";
import { hasContent } from "../trigger/has-content";
import type { TriggerEvent, TriggerPlacement } from "../trigger/contract";

export type PopoverTrigger = TriggerEvent;
export type PopoverPlacement = TriggerPlacement;
export type PopoverInstance = PopupInstance;
export interface PopoverProps extends AnchoredPopupProps {
  title?: ReactNode;
  content?: ReactNode;
}

const PopoverControl = forwardRef<PopoverInstance, PopoverProps>(function Popover({
  title, content, contentClass, contentStyle, ...props
}, ref) {
  const base = (useConfig().prefixCls ?? "c") + "-popover";
  return <AnchoredPopup {...props} ref={ref} baseClass={base}
    hasContent={!props.hideEmpty || hasContent(title) || hasContent(content)}
    semanticAttrs={(id, shown) => ({ "aria-controls": id, "aria-expanded": shown })}
    renderPanel={id => <div id={id} role="group" aria-labelledby={hasContent(title) ? id + "-title" : undefined}
      className={[base + "__content", popupClassName(contentClass)].filter(Boolean).join(" ")} style={contentStyle}>
      {hasContent(title) && <div id={id + "-title"} className={base + "__title"}>{title}</div>}
      <div className={base + "__body"}>{content}</div>
    </div>} />;
});

export const Popover = withPropsDefaults<PopoverProps, PopoverInstance>(PopoverControl, popoverProps);
