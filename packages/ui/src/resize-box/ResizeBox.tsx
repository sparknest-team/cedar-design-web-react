"use client";
import { useConfig } from "../config-provider/context";
import { observeAnchorDirection } from "../trigger/anchor-direction";
import { ResizeGrip } from "../_components/ResizeGrip";
import {
  beginResizeGesture,
  cancelResizeGesture,
} from "../_utils/resize-gesture";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import {
  createElement,
  forwardRef,
  useImperativeHandle,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
} from "react";
import { useI18n } from "../locale/runtime";
import { resizeBoxDefault } from "../locale/defaults/resize-box";
import {
  isResizeBoxSize,
  isResizeBoxTag,
  isResizeBoxDirections,
  normalizeResizeBoxDirections,
  type ResizeBoxDirection,
} from "./validation";
export type { ResizeBoxDirection } from "./validation";
export interface ResizeBoxProps extends HTMLAttributes<HTMLElement> {
  width?: number;
  height?: number;
  component?: string;
  directions?: ResizeBoxDirection[];
  resizeTrigger?: (direction: ResizeBoxDirection) => ReactNode;
  resizeTriggerIcon?: (direction: ResizeBoxDirection) => ReactNode;
  onWidthChange?: (width: number) => void;
  onHeightChange?: (height: number) => void;
  onMovingStart?: (event: MouseEvent) => void;
  onMovingEnd?: (event: MouseEvent) => void;
  onMoving?: (
    size: { width: number; height: number },
    event: MouseEvent,
  ) => void;
}
export type ResizeBoxInstance = HTMLElement;
export const resizeBoxProps = {
  width: { type: Number, validator: isResizeBoxSize },
  height: { type: Number, validator: isResizeBoxSize },
  component: { type: String, default: "div", validator: isResizeBoxTag },
  directions: {
    type: Array,
    default: (): ResizeBoxDirection[] => ["right"],
    validator: isResizeBoxDirections,
  },
};
const horizontal = (d: ResizeBoxDirection) => d === "top" || d === "bottom";
function readSize(el: HTMLElement, axis: "width" | "height") {
  const style = el.ownerDocument.defaultView?.getComputedStyle(el),
    css = style?.[axis];
  if (css?.endsWith("px") && Number.isFinite(parseFloat(css)))
    return Math.max(0, parseFloat(css));
  const sides = axis === "width" ? ["left", "right"] : ["top", "bottom"];
  const sum = (kind: "padding" | "border") =>
    sides.reduce(
      (n, s) =>
        n +
        (parseFloat(
          style?.getPropertyValue(
            kind + "-" + s + (kind === "border" ? "-width" : ""),
          ) ?? "",
        ) || 0),
      0,
    );
  return Math.max(
    0,
    (axis === "width" ? el.clientWidth : el.clientHeight) +
      (style?.boxSizing === "border-box" ? sum("border") : -sum("padding")),
  );
}
const ResizeBoxBase = forwardRef<ResizeBoxInstance, ResizeBoxProps>(
  function ResizeBox(
    {
      width,
      height,
      component = "div",
      directions = ["right"],
      resizeTrigger,
      resizeTriggerIcon,
      onWidthChange,
      onHeightChange,
      onMovingStart,
      onMovingEnd,
      onMoving,
      children,
      className,
      style,
      ...attrs
    },
    ref,
  ) {
    const base = (useConfig().prefixCls ?? "c") + "-resizebox";
    const [node, setNode] = useState<HTMLElement | null>(null);
    useImperativeHandle(ref, () => node!, [node]);
    const [local, setLocal] = useState<{ width?: number; height?: number }>({});
    const widthControlled = isResizeBoxSize(width),
      heightControlled = isResizeBoxSize(height);
    const [ownership, setOwnership] = useState({
      width: widthControlled,
      height: heightControlled,
    });
    if (
      ownership.width !== widthControlled ||
      ownership.height !== heightControlled
    ) {
      setOwnership({ width: widthControlled, height: heightControlled });
      if (
        (ownership.width && !widthControlled) ||
        (ownership.height && !heightControlled)
      ) {
        setLocal((previous) => ({
          ...previous,
          ...(ownership.width && !widthControlled ? { width: undefined } : {}),
          ...(ownership.height && !heightControlled
            ? { height: undefined }
            : {}),
        }));
      }
    }
    const [measured, setMeasured] = useState({ width: 0, height: 0 });
    const [padding, setPadding] = useState<CSSProperties>({});
    const { t } = useI18n(resizeBoxDefault);
    const edges = normalizeResizeBoxDirections(directions);
    const signature = edges.join(" ");
    const latest = useRef({
      width,
      height,
      onWidthChange,
      onHeightChange,
      onMoving,
      onMovingEnd,
    });
    useLayoutEffect(() => {
      latest.current = {
        width,
        height,
        onWidthChange,
        onHeightChange,
        onMoving,
        onMovingEnd,
      };
    });
    const cancel = useRef<(() => void) | undefined>(undefined);
    const handles = useRef(new Map<ResizeBoxDirection, HTMLElement>());
    useLayoutEffect(() => {
      if (!node) return;
      const allowed = new Set(signature.split(" ").map(edge => "padding" + edge));
      setPadding(previous => {
        const entries = Object.entries(previous);
        const retained = entries.filter(([key]) => allowed.has(key.toLowerCase()));
        return retained.length === entries.length ? previous : Object.fromEntries(retained);
      });
      const view = node.ownerDocument.defaultView;
      const measure = () => {
        const w = readSize(node, "width"),
          h = readSize(node, "height");
        setMeasured((m) =>
          m.width === w && m.height === h ? m : { width: w, height: h },
        );
      };
      measure();
      const observer =
        view?.ResizeObserver &&
        new view.ResizeObserver((entries) => {
          const styles: CSSProperties = {};
          for (const [edge, handle] of handles.current) {
            const box = entries.find(
              (entry) => entry.target === handle,
            )?.contentRect;
            if (box)
              Object.assign(styles, {
                ["padding" + edge[0].toUpperCase() + edge.slice(1)]: horizontal(
                  edge,
                )
                  ? box.height
                  : box.width,
              });
          }
          if (Object.keys(styles).length)
            setPadding((old) => ({ ...old, ...styles }));
          measure();
        });
      observer?.observe(node);
      for (const el of handles.current.values()) observer?.observe(el);
      const stopDirection = observeAnchorDirection(
        node, undefined, () => cancelResizeGesture(cancel), true,
      );

      return () => {
        observer?.disconnect();
        stopDirection?.();
        cancelResizeGesture(cancel);
      };
    }, [node, signature]);
    function apply(
      edge: ResizeBoxDirection,
      w: number,
      h: number,
      delta: number,
      event?: MouseEvent,
    ) {
      const options = latest.current,
        vertical = horizontal(edge),
        axis = vertical ? "height" : "width";
      const value = Math.max(0, (vertical ? h : w) + delta);
      if (!isResizeBoxSize(options[axis]))
        setLocal((old) => ({ ...old, [axis]: value }));
      if (vertical) options.onHeightChange?.(value);
      else options.onWidthChange?.(value);
      if (event)
        options.onMoving?.(
          { width: vertical ? w : value, height: vertical ? value : h },
          event,
        );
    }
    function begin(edge: ResizeBoxDirection, e: ReactMouseEvent) {
      if (!node || !e.nativeEvent.composedPath().includes(e.currentTarget)) return;
      const w = readSize(node, "width"),
        h = readSize(node, "height");
      beginResizeGesture(
        cancel,
        node,
        e.nativeEvent,
        horizontal(edge) ? "row-resize" : "col-resize",
        (dx, dy, event) => {
          const delta = horizontal(edge) ? dy : dx;
          apply(
            edge,
            w,
            h,
            edge === "top" || edge === "left" ? -delta : delta,
            event,
          );
        },
        (event) => latest.current.onMovingEnd?.(event),
        onMovingStart,
      );
    }
    function key(edge: ResizeBoxDirection, e: ReactKeyboardEvent) {
      if (
        !node ||
        e.target !== e.currentTarget ||
        e.altKey ||
        e.ctrlKey ||
        e.metaKey
      )
        return;
      const vertical = horizontal(edge),
        physical = !vertical && ["ArrowLeft", "ArrowRight"].includes(e.key);
      if (
        !physical &&
        !["Home", "PageUp", "PageDown", "ArrowUp", "ArrowDown"].includes(e.key)
      )
        return;
      e.preventDefault();
      const w = readSize(node, "width"),
        h = readSize(node, "height"),
        step = e.shiftKey || e.key.startsWith("Page") ? 50 : 10;
      const delta =
        e.key === "Home"
          ? -(vertical ? h : w)
          : physical
            ? step * ((e.key === "ArrowRight") === (edge === "right") ? 1 : -1)
            : step * (e.key === "PageUp" || e.key === "ArrowUp" ? 1 : -1);
      apply(edge, w, h, delta);
    }
    const size = {
      width: isResizeBoxSize(width) ? width : local.width,
      height: isResizeBoxSize(height) ? height : local.height,
    };
    return createElement(
      isResizeBoxTag(component) ? component.trim() : "div",
      {
        ...attrs,
        ref: setNode,
        className: [base, className].filter(Boolean).join(" "),
        style: {
          ...style,
          ...(size.width === undefined ? {} : { width: size.width }),
          ...(size.height === undefined ? {} : { height: size.height }),
          ...padding,
        },
      },
      children,
      edges.map((edge) => {
        const axis = horizontal(edge) ? "height" : "width",
          value = size[axis] ?? measured[axis];
        return (
          <div
            key={edge}
            ref={(el) => {
              if (el) handles.current.set(edge, el);
              else handles.current.delete(edge);
            }}
            role="spinbutton"
            tabIndex={0}
            aria-label={t("resizeBox." + edge)}
            aria-valuemin={0}
            aria-valuenow={value}
            aria-valuetext={t("resizeBox.valueText", value)}
            className={
              base +
              "-trigger " +
              base +
              "-trigger-" +
              (horizontal(edge) ? "horizontal" : "vertical") +
              " " +
              base +
              "-direction-" +
              edge
            }
            onPointerDown={(e) => begin(edge, e)}
            onMouseDown={(e) => begin(edge, e)}
            onKeyDown={(e) => key(edge, e)}
          >
            {resizeTrigger ? (
              resizeTrigger(edge)
            ) : (
              <div className={base + "-trigger-icon-wrapper"}>
                {resizeTriggerIcon ? (
                  resizeTriggerIcon(edge)
                ) : (
                  <ResizeGrip
                    horizontal={horizontal(edge)}
                    className={base + "-trigger-icon"}
                  />
                )}
              </div>
            )}
          </div>
        );
      }),
    );
  },
);

export const ResizeBox = withPropsDefaults<ResizeBoxProps, ResizeBoxInstance>(
  ResizeBoxBase,
  resizeBoxProps,
);
