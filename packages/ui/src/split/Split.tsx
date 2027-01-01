"use client";
import { useConfig } from "../config-provider/context";
import { anchorDirection, observeAnchorDirection } from "../trigger/anchor-direction";
import { ResizeGrip } from "../_components/ResizeGrip";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import {
  createElement,
  useCallback,
  forwardRef,
  useImperativeHandle,
  useRef,
  useState,
  type HTMLAttributes,
  type ReactNode,
  type MouseEvent as ReactMouseEvent,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import {
  beginResizeGesture,
  cancelResizeGesture,
} from "../_utils/resize-gesture";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { useI18n } from "../locale/runtime";
import { splitDefault } from "../locale/defaults/split";
import {
  parseSplitSize,
  legalSplitSize,
  splitBounds,
  splitSizeToPx,
  isSplitSize,
} from "./sizing";
type Size = number | string;
export interface SplitProps extends Omit<
  HTMLAttributes<HTMLElement>,
  "children"
> {
  component?: string;
  orientation?: "horizontal" | "vertical";
  size?: Size;
  defaultSize?: Size;
  min?: Size;
  max?: Size;
  disabled?: boolean;
  ariaLabel?: string;
  first?: ReactNode;
  second?: ReactNode;
  resizeTrigger?: ReactNode;
  resizeTriggerIcon?: ReactNode;
  onSizeChange?: (size: Size) => void;
  onMoveStart?: (event: MouseEvent) => void;
  onMoving?: (event: MouseEvent) => void;
  onMoveEnd?: (event: MouseEvent) => void;
}
export type SplitInstance = HTMLElement;
const dimension = { type: [Number, String], validator: isSplitSize };
export const splitProps = {
  ariaLabel: String,
  component: { type: String, default: "div" },
  orientation: {
    type: String,
    default: "horizontal",
    validator: (s: unknown) => s === "horizontal" || s === "vertical",
  },
  size: { ...dimension, default: undefined },
  defaultSize: { ...dimension, default: 0.5 },
  min: dimension,
  max: dimension,
  disabled: { type: Boolean, default: false },
};
const SplitBase = forwardRef<SplitInstance, SplitProps>(function Split(
  {
    component = "div",
    orientation = "horizontal",
    size,
    defaultSize = 0.5,
    min,
    max,
    disabled = false,
    ariaLabel,
    first,
    second,
    resizeTrigger,
    resizeTriggerIcon,
    onSizeChange,
    onMoveStart,
    onMoving,
    onMoveEnd,
    className,
    ...attrs
  },
  ref,
) {
  const [node, setNode] = useState<HTMLElement | null>(null),
    handle = useRef<HTMLDivElement | null>(null);
  useImperativeHandle(ref, () => node!, [node]);
  const horizontal = orientation === "horizontal";
  const [local, setLocal] = useState<Size | undefined>(defaultSize),
    raw = size ?? local;
  const [controlled, setControlled] = useState(size !== undefined);
  if (controlled !== (size !== undefined)) {
    setControlled(size !== undefined);
    if (size === undefined) setLocal(undefined);
  }
  const [{ extent, thickness }, setMeasurement] = useState({
    extent: 0,
    thickness: 0,
  });
  const { t } = useI18n(splitDefault);
  const config = parseSplitSize(raw) ?? { value: 0.5, isPx: false };
  const { dir: inheritedDir, prefixCls = "c" } = useConfig();
  const base = prefixCls + "-split";
  const direction = useCallback(
    () => node ? anchorDirection(node, inheritedDir) : inheritedDir ?? "ltr",
    [node, inheritedDir],
  );
  const previousDirection = useRef<"ltr" | "rtl" | undefined>(undefined);
  const active = useRef<(() => void) | undefined>(undefined);
  const latest = useRef({
    raw,
    controlled: size !== undefined,
    onSizeChange,
    onMoving,
    onMoveEnd,
  });
  useLayoutEffect(() => {
    latest.current = {
      raw,
      controlled: size !== undefined,
      onSizeChange,
      onMoving,
      onMoveEnd,
    };
  });
  function update(px: number, total: number) {
    if (total <= 0) return;
    const options = latest.current,
      value = parseSplitSize(options.raw)?.isPx ? `${px}px` : px / total;
    if (value === options.raw) return;
    if (!options.controlled) setLocal(value);
    options.onSizeChange?.(value);
  }
  const measure = useCallback(() => {
    if (!node) return 0;
    const extent = horizontal ? node.clientWidth : node.clientHeight;
    const rect = handle.current?.getBoundingClientRect();
    const thickness = rect ? (horizontal ? rect.width : rect.height) : 0;
    setMeasurement(old =>
      old.extent === extent && old.thickness === thickness ? old : { extent, thickness },
    );
    return extent;
  }, [node, horizontal]);
  useLayoutEffect(() => {
    if (!node) return;
    const view = node.ownerDocument.defaultView;
    measure();
    const observer = view?.ResizeObserver && new view.ResizeObserver(measure);
    observer?.observe(node);
    if (handle.current) observer?.observe(handle.current);
    view?.addEventListener("resize", measure);
    return () => {
      view?.removeEventListener("resize", measure);
      observer?.disconnect();
    };
  }, [node, measure, disabled]);
  useLayoutEffect(() => {
    if (!node) return;
    function checkDirection() {
      const next = direction();
      if (previousDirection.current && previousDirection.current !== next)
        cancelResizeGesture(active);
      previousDirection.current = next;
    }
    checkDirection();
    return observeAnchorDirection(node, inheritedDir, checkDirection, true);
  }, [node, inheritedDir, direction]);
  useLayoutEffect(() => () => cancelResizeGesture(active), [node, horizontal, disabled, min, max]);
  useLayoutEffect(() => {
    if (extent <= 0) return;
    const legal = legalSplitSize(raw, min, max, extent);
    if (!parseSplitSize(raw) || legal !== splitSizeToPx(raw, extent, 0.5))
      update(legal, extent);
  }, [extent, raw, min, max]);
  function begin(e: ReactMouseEvent) {
    if (disabled || !node || !e.nativeEvent.composedPath().includes(e.currentTarget)) return;
    const total = measure();
    if (!total) return;
    const start = legalSplitSize(raw, min, max, total),
      sign = horizontal && direction() === "rtl" ? -1 : 1;
    beginResizeGesture(
      active,
      node,
      e.nativeEvent,
      horizontal ? "col-resize" : "row-resize",
      (dx, dy, event) => {
        const px = Math.max(0, start + (horizontal ? dx * sign : dy));
        update(legalSplitSize(px + "px", min, max, total), total);
        latest.current.onMoving?.(event);
      },
      (e) => latest.current.onMoveEnd?.(e),
      onMoveStart,
    );
  }
  function key(e: ReactKeyboardEvent) {
    if (!node || disabled || e.target !== e.currentTarget) return;
    const grow = horizontal
        ? direction() === "rtl"
          ? "ArrowLeft"
          : "ArrowRight"
        : "ArrowDown",
      shrink = horizontal
        ? direction() === "rtl"
          ? "ArrowRight"
          : "ArrowLeft"
        : "ArrowUp";
    if (![grow, shrink, "Home", "End"].includes(e.key)) return;
    e.preventDefault();
    const total = measure();
    const next =
      e.key === "Home"
        ? 0
        : e.key === "End"
          ? total
          : legalSplitSize(raw, min, max, total) +
            (e.key === grow ? 1 : -1) * (e.shiftKey ? 50 : 10);
    update(legalSplitSize(Math.max(0, next) + "px", min, max, total), total);
  }
  const total = extent || 1,
    bounds = splitBounds(min, max, total),
    legal = legalSplitSize(raw, min, max, total),
    amount = extent ? legal / (config.isPx ? 1 : total) : config.value;
  const width = disabled ? 0 : Math.min(thickness, extent || thickness);
  const paneStyle = {
    flex: `0 0 calc(${config.isPx ? amount : amount * 100}${config.isPx ? "px" : "%"} - ${width / 2}px)`,
    [horizontal ? "minWidth" : "minHeight"]: 0,
    [horizontal ? "maxWidth" : "maxHeight"]: `calc(100% - ${width}px)`,
  };
  return createElement(
    component,
    {
      ...attrs,
      ref: setNode,
      className: [
        base,
        base + (horizontal ? "-horizontal" : "-vertical"),
        className,
      ]
        .filter(Boolean)
        .join(" "),
    },
    <div className={base + "-pane " + base + "-pane-first"} style={paneStyle}>
      {first}
    </div>,
    !disabled && (
      <div
        ref={handle}
        role="separator"
        tabIndex={0}
        aria-label={ariaLabel?.trim() || t("split.resizeLabel")}
        aria-orientation={horizontal ? "vertical" : "horizontal"}
        aria-valuemin={(bounds.min / total) * 100}
        aria-valuemax={(bounds.max / total) * 100}
        aria-valuenow={(legal / total) * 100}
        className={
          base +
          "-trigger " +
          base +
          "-trigger-" +
          (horizontal ? "vertical" : "horizontal")
        }
        onPointerDown={begin}
        onMouseDown={begin}
        onKeyDown={key}
      >
        {resizeTrigger ?? (
          <div className={base + "-trigger-icon-wrapper"}>
            {resizeTriggerIcon ?? (
              <ResizeGrip
                horizontal={!horizontal}
                className={base + "-trigger-icon"}
              />
            )}
          </div>
        )}
      </div>
    ),
    <div className={base + "-pane " + base + "-pane-second"}>{second}</div>,
  );
});
export const Split = withPropsDefaults<SplitProps, SplitInstance>(
  SplitBase,
  splitProps,
);
