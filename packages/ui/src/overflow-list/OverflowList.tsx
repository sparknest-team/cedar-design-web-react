"use client";
import { isDevelopment } from "../_utils/development";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import {
  Children,
  Fragment,
  forwardRef,
  isValidElement,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
} from "react";
import { Tag } from "../tag";
import { useConfig } from "../config-provider/context";
import {
  visibleOverflowItems,
  overflowMargin,
  overflowMinimum,
  isOverflowFrom,
  isOverflowNumber,
} from "./layout";
import { contentWidth, effectiveGap, outerWidth } from "./measure";

export const overflowListProps = {
  min: { type: Number, default: 0, validator: isOverflowNumber },
  margin: { type: Number, default: 8, validator: isOverflowNumber },
  from: { type: String, default: "end", validator: isOverflowFrom },
} as const;
export interface OverflowListProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "onChange"
> {
  min?: number;
  margin?: number;
  from?: "start" | "end";
  renderOverflow?: (scope: { number: number }) => ReactNode;
  onChange?: (hidden: number) => void;
}
export type OverflowListInstance = HTMLDivElement;
function elements(
  children: ReactNode,
  prefix = "",
): { node: ReactElement; key: string }[] {
  return Children.toArray(children).flatMap((node, index) => {
    if (!isValidElement<{ children?: ReactNode }>(node)) return [];
    const key = prefix + JSON.stringify(node.key ?? index);
    return node.type === Fragment
      ? elements(node.props.children, key + "/")
      : [{ node, key }];
  });
}
function sameChildren(left: unknown, right: unknown): boolean {
  if (Object.is(left, right)) return true;
  if (Array.isArray(left) && Array.isArray(right)) {
    return (
      left.length === right.length &&
      left.every((child, index) => sameChildren(child, right[index]))
    );
  }
  if (
    !isValidElement<Record<string, unknown>>(left) ||
    !isValidElement<Record<string, unknown>>(right) ||
    left.type !== right.type ||
    left.key !== right.key
  )
    return false;
  const keys = (props: Record<string, unknown>) =>
    Object.keys(props).filter((key) => key !== "ref" && !/^on[A-Z]/.test(key));
  const leftKeys = keys(left.props);
  return (
    leftKeys.length === keys(right.props).length &&
    leftKeys.every((key) => {
      if (!Object.hasOwn(right.props, key)) return false;
      const a = left.props[key],
        b = right.props[key];
      if (key === "children") return sameChildren(a, b);
      if (
        key === "style" &&
        a &&
        b &&
        typeof a === "object" &&
        typeof b === "object"
      ) {
        return (
          Object.keys(a).length === Object.keys(b).length &&
          Object.entries(a).every(
            ([name, value]) =>
              Object.hasOwn(b, name) && Object.is(value, Reflect.get(b, name)),
          )
        );
      }
      return Object.is(a, b);
    })
  );
}
const OverflowControl = forwardRef<OverflowListInstance, OverflowListProps>(
  function OverflowList(
    {
      min: suppliedMin = 0,
      margin = 8,
      from = "end",
      children,
      renderOverflow,
      onChange,
      className,
      style,
      ...attrs
    },
    ref,
  ) {
    const prefix = (useConfig().prefixCls ?? "c") + "-overflow-list";
    const root = useRef<HTMLDivElement>(null),
      indicator = useRef<HTMLDivElement>(null);
    useImperativeHandle(ref, () => root.current!, []);
    const items = useMemo(() => elements(children), [children]);
    const total = items.length,
      min = overflowMinimum(suppliedMin, total),
      gap = overflowMargin(margin),
      side = isOverflowFrom(from) ? from : "end";
    const [layout, setLayout] = useState({
      items,
      min,
      gap,
      side,
      hidden: 0,
      probe: true,
    });
    const probe =
      layout.probe ||
      (items !== layout.items &&
        (items.length !== layout.items.length ||
          items.some((item, index) => {
            const previous = layout.items[index]!;
            return (
              item.key !== previous.key ||
              !sameChildren(item.node, previous.node)
            );
          }))) ||
      min !== layout.min ||
      gap !== layout.gap ||
      side !== layout.side;
    const hidden = Math.min(layout.hidden, total);
    const start = probe || side === "end" ? 0 : hidden;
    const shown = probe
      ? items
      : items.slice(start, side === "end" ? total - hidden : total);
    const sizes = useRef<number[]>([]);
    const lastNotice = useRef(0);
    const previousBox = useRef<
      | { budget: number; gap: number; marker: number; hidden: number }
      | undefined
    >(undefined);
    const badRoot = useRef(false);
    useLayoutEffect(() => {
      const host = root.current,
        view = host?.ownerDocument.defaultView;
      if (!host || !view) return;
      let active = true;
      let lastBudget: number | undefined,
        lastGap: number | undefined,
        lastIndicator: number | undefined;
      function measure(external: boolean) {
        if (!active || !host || !host.getClientRects().length) return;
        const budget = contentWidth(host),
          measuredGap = effectiveGap(host, gap, budget);
        const nodes = Array.from(host.children).filter(
          (el) => el !== indicator.current,
        );
        const marker = indicator.current ? outerWidth(indicator.current) : 0;
        const measurable =
          nodes.length === shown.length &&
          !Array.from(host.childNodes).some(
            (el) => el.nodeType === 3 && el.textContent?.trim(),
          );
        const widths = measurable ? nodes.map(outerWidth) : [];
        if (!active) return;
        const itemsResized = widths.some(
          (width, index) =>
            Math.abs(width - (sizes.current[start + index] ?? 0)) > 0.001,
        );
        const changed =
          lastBudget !== budget ||
          lastGap !== measuredGap ||
          marker !== lastIndicator ||
          itemsResized;
        if (external && !changed && measurable === !badRoot.current) return;
        const previous = previousBox.current;
        const resized =
          previous &&
          (Math.abs(previous.budget - budget) > 0.001 ||
            Math.abs(previous.gap - measuredGap) > 0.001 ||
            (previous.hidden === hidden &&
              (itemsResized || Math.abs(previous.marker - marker) > 0.001)));
        previousBox.current = { budget, gap: measuredGap, marker, hidden };
        if (!probe && hidden > 0 && (resized || (external && changed))) {
          setLayout((previous) => ({ ...previous, probe: true }));
          return;
        }
        lastBudget = budget;
        lastGap = measuredGap;
        lastIndicator = marker;
        if (
          !measurable &&
          !badRoot.current &&
          isDevelopment
        ) {
          console.warn(
            "[OverflowList] Each item needs one measurable element root.",
          );
        }
        badRoot.current = !measurable;
        if (probe || shown.length === total) sizes.current = widths;
        else
          widths.forEach((w, i) => {
            sizes.current[start + i] = w;
          });
        const fit = measurable
          ? visibleOverflowItems(
              sizes.current,
              budget,
              measuredGap,
              marker,
              min,
              side,
            )
          : total;
        // A count-dependent marker may grow between passes. Converge without unfolding in the same pass.
        const next =
          measurable && !probe && !external
            ? Math.max(hidden, total - fit)
            : total - fit;
        if (probe || next !== hidden) {
          setLayout({ items, min, gap, side, hidden: next, probe: false });
        } else if (next !== lastNotice.current) {
          lastNotice.current = next;
          onChange?.(next);
        }
      }
      const observe = () => measure(true);
      const resize = view.ResizeObserver && new view.ResizeObserver(observe);
      function observeChildren() {
        resize?.disconnect();
        resize?.observe(host!);
        for (const el of host!.children) resize?.observe(el);
      }
      observeChildren();
      const mutations =
        view.MutationObserver &&
        new view.MutationObserver(() => {
          if (!active) return;
          observeChildren();
          measure(true);
        });
      mutations?.observe(host, { childList: true });
      view.addEventListener("resize", observe);
      measure(false);
      return () => {
        active = false;
        resize?.disconnect();
        mutations?.disconnect();
        view.removeEventListener("resize", observe);
      };
    });
    const marker = hidden > 0 && (
      <div key="overflow" ref={indicator} className={prefix + "-overflow"}>
        {renderOverflow?.({ number: hidden }) ?? <Tag>+{hidden}</Tag>}
      </div>
    );
    return (
      <div
        {...attrs}
        ref={root}
        className={[prefix, className].filter(Boolean).join(" ")}
        style={{ columnGap: gap, ...style }}
      >
        {side === "start" && marker}
        {shown.map(({ key, node }) => (
          <Fragment key={key}>{node}</Fragment>
        ))}
        {side === "end" && marker}
      </div>
    );
  },
);

export const OverflowList = withPropsDefaults<OverflowListProps, OverflowListInstance>(OverflowControl, overflowListProps);
