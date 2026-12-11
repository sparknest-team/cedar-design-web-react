"use client";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import {
  createContext,
  forwardRef,
  useContext,
  useImperativeHandle,
  useRef,
  useState,
  type HTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react";
import { compute as computeScrollIntoView } from "compute-scroll-into-view";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { useConfig } from "../config-provider/context";
import { slide } from "./slide";

export type AnchorBoundaryPosition = "start" | "end" | "center" | "nearest";
type Boundary = AnchorBoundaryPosition | number;
type Container = HTMLElement | Window | string;
export interface AnchorProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "onSelect" | "onChange"
> {
  boundary?: Boundary;
  showLine?: boolean;
  showBackground?: boolean;
  scrollContainer?: Container;
  changeHash?: boolean;
  onSelect?: (href: string | undefined, previous: string) => void;
  onChange?: (href: string) => void;
}
export interface AnchorLinkProps extends Omit<
  HTMLAttributes<HTMLLIElement>,
  "title"
> {
  href?: string;
  title?: ReactNode;
  sublist?: ReactNode;
}
export type AnchorInstance = HTMLDivElement;
export type AnchorLinkInstance = HTMLLIElement;
const positions = ["start", "end", "center", "nearest"];
export const anchorProps = {
  boundary: {
    type: [Number, String],
    default: "start",
    validator: (v: unknown) =>
      typeof v === "number"
        ? Number.isFinite(v)
        : typeof v === "string" && positions.includes(v),
  },
  showLine: { type: Boolean, default: true },
  showBackground: { type: Boolean, default: true },
  scrollContainer: [String, Object],
  changeHash: { type: Boolean, default: true },
};
const Context = createContext<{
  current: string;
  click: (event: MouseEvent<HTMLAnchorElement>, href?: string) => void;
} | null>(null);
const LinkControl = forwardRef<AnchorLinkInstance, AnchorLinkProps>(
  function AnchorLink(
    { href, title, children, sublist, className, ...attrs },
    ref,
  ) {
    const base = (useConfig().prefixCls ?? "c") + "-anchor";
    const ctx = useContext(Context),
      active = !!href && ctx?.current === href;
    return (
      <li
        {...attrs}
        ref={ref}
        className={[
          base + "__link",
          active && base + "--link-active",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <a
          data-cedar-anchor-link=""
          className={base + "__link-title"}
          href={href}
          aria-current={active ? "location" : undefined}
          onClick={(event) => ctx?.click(event, href)}
        >
          {children ?? title}
        </a>
        {sublist != null && <ul className={base + "__list"}>{sublist}</ul>}
      </li>
    );
  },
);
function isWindow(value: unknown): value is Window {
  return (
    !!value && typeof value === "object" && (value as Window).window === value
  );
}
function resolveContainer(doc: Document, container?: Container) {
  if (typeof container !== "string") return container ?? doc.defaultView;
  try {
    return doc.querySelector<HTMLElement>(container);
  } catch {
    return null;
  }
}
function decodeFragment(fragment: string) {
  try {
    return decodeURIComponent(fragment);
  } catch {
    return fragment;
  }
}
function anchors(root: HTMLElement) {
  return Array.from(
    root.querySelectorAll<HTMLAnchorElement>("a[data-cedar-anchor-link][href]"),
  ).filter((a) => a.closest("[data-cedar-anchor]") === root);
}
interface Controller {
  scroll: (hash: string) => void;
  update: (hash: string) => void;
  refresh: () => void;
}
const View = forwardRef<AnchorInstance, AnchorProps>(function Anchor(
  {
    boundary = "start",
    showLine = true,
    showBackground = true,
    scrollContainer,
    changeHash = true,
    onSelect,
    onChange,
    children,
    className,
    ...attrs
  },
  ref,
) {
  const base = (useConfig().prefixCls ?? "c") + "-anchor";
  const root = useRef<HTMLDivElement>(null),
    slider = useRef<HTMLDivElement>(null),
    background = useRef<HTMLDivElement>(null);
  useImperativeHandle(ref, () => root.current!, []);
  const [current, setCurrent] = useState("");
  const selected = useRef(""),
    controller = useRef<Controller | null>(null),
    change = useRef(onChange);
  useLayoutEffect(() => {
    change.current = onChange;
  });
  useLayoutEffect(() => {
    let live = true;
    if (current)
      queueMicrotask(() => {
        if (live && selected.current === current) change.current?.(current);
      });
    return () => {
      live = false;
    };
  }, [current]);
  const effective = anchorProps.boundary.validator(boundary)
    ? boundary
    : "start";
  useLayoutEffect(() => {
    const host = root.current,
      doc = host?.ownerDocument,
      win = doc?.defaultView;
    if (!host || !doc || !win) return;
    const target = resolveContainer(doc, scrollContainer),
      container = isWindow(target) ? target.document.documentElement : target;
    const frameView = isWindow(target)
      ? target
      : (container?.ownerDocument.defaultView ?? win);
    let live = true,
      frame: number | undefined,
      version = 0,
      scrolling = false;
    const cancellations = new Set<() => void>();
    function cancel() {
      version++;
      scrolling = false;
      if (frame !== undefined) frameView.cancelAnimationFrame(frame);
      frame = undefined;
      for (const stop of cancellations) stop();
      cancellations.clear();
    }
    function find(hash: string) {
      if (!hash.startsWith("#") || hash.length <= 1) return null;
      const id = hash.slice(1);
      return doc!.getElementById(id) ?? doc!.getElementById(decodeFragment(id));
    }
    function update(hash: string) {
      if (!live || hash === selected.current) return;
      selected.current = hash;
      setCurrent(hash);
    }
    function scan() {
      if (!live || !target || !container || scrolling) return;
      if (frame !== undefined) frameView.cancelAnimationFrame(frame);
      const revision = ++version;
      frame = frameView.requestAnimationFrame(() => {
        if (!live || revision !== version) return;
        frame = undefined;
        const rect = container.getBoundingClientRect(),
          offset = typeof effective === "number" ? effective : 0;
        for (const a of anchors(host!)) {
          const hash = a.getAttribute("href")!,
            el = find(hash);
          if (!el || (!isWindow(target) && !container.contains(el))) continue;
          const distance =
            el.getBoundingClientRect().top -
            (isWindow(target) ? 0 : rect.top) -
            offset;
          if (distance >= 0 && distance <= rect.height / 2) {
            if (live && revision === version) update(hash);
            break;
          }
        }
      });
    }
    function scroll(hash: string) {
      cancel();
      const revision = version,
        el = find(hash);
      if (!el || !target || (!isWindow(target) && !target.contains(el))) return;
      const steps = computeScrollIntoView(el, {
        block: typeof effective === "number" ? "start" : effective,
        boundary: isWindow(target) ? undefined : target,
      }).filter((action) => Number.isFinite(action.top));
      if (!live || revision !== version) return;
      let count = steps.length;
      scrolling = count > 0;
      steps.forEach(({ el, top }, i) => {
        if (!live || revision !== version) return;
        const offset =
          i === steps.length - 1 && typeof effective === "number"
            ? effective
            : 0;
        const stop = slide(
          el as HTMLElement,
          top - offset,
          () => {
            if (live && revision === version && --count === 0) {
              scrolling = false;
              cancellations.clear();
            }
          },
          () => live && revision === version,
        );
        if (!live || revision !== version) stop();
        else if (scrolling) cancellations.add(stop);
      });
    }
    function indicator() {
      if (!live) return;
      const link = anchors(host!).find(
        (a) => a.getAttribute("href") === selected.current,
      );
      if (!link || !link.parentElement) return;
      const top = link.parentElement.offsetTop,
        height = link.clientHeight;
      if (!live) return;
      for (const node of [slider.current, background.current])
        if (node) {
          node.style.top = top + "px";
          node.style.height = height + "px";
        }
    }
    const observer = win.ResizeObserver && new win.ResizeObserver(indicator);
    function observe() {
      if (!live) return;
      const links = anchors(host!);
      observer?.disconnect();
      observer?.observe(host!);
      for (const a of links) {
        observer?.observe(a);
        if (a.parentElement) observer?.observe(a.parentElement);
      }
      if (
        selected.current &&
        !links.some((a) => a.getAttribute("href") === selected.current)
      ) {
        cancel();
        update("");
        scan();
      }
      indicator();
    }
    const mutation = new win.MutationObserver(observe);
    mutation.observe(host, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ["href"],
    });
    controller.current = { scroll, update, refresh: indicator };
    function interrupt() {
      if (scrolling) {
        cancel();
        scan();
      }
    }
    target?.addEventListener("wheel", interrupt, { passive: true });
    target?.addEventListener("touchstart", interrupt, { passive: true });
    target?.addEventListener("scroll", scan);
    observe();
    scan();
    if (!selected.current) {
      const hash = win.location.hash;
      const links = anchors(host);
      const matched = hash && (
        links.find(a => a.getAttribute("href") === hash) ??
        links.find(a => decodeFragment(a.getAttribute("href")!) === decodeFragment(hash))
      );
      if (matched) {
        const href = matched.getAttribute("href")!;
        scroll(href);
        update(href);
      } else {
        const first = links.find(
          (a) => a.hash && a.getAttribute("href")?.startsWith("#"),
        );
        if (first) update(first.getAttribute("href")!);
      }
    }
    return () => {
      live = false;
      cancel();
      mutation.disconnect();
      observer?.disconnect();
      target?.removeEventListener("wheel", interrupt);
      target?.removeEventListener("touchstart", interrupt);
      target?.removeEventListener("scroll", scan);
      controller.current = null;
    };
  }, [effective, scrollContainer]);
  useLayoutEffect(
    () => controller.current?.refresh(),
    [current, showLine, showBackground],
  );
  function click(event: MouseEvent<HTMLAnchorElement>, href?: string) {
    const binding = controller.current;
    const host = root.current;
    if (!binding || !host || !event.nativeEvent.composedPath().includes(host) ||
        event.currentTarget.closest("[data-cedar-anchor]") !== host) return;
    const previous = selected.current;
    if (href && href.startsWith("#") && href.length > 1) {
      if (!changeHash) event.preventDefault();
      binding.scroll(href);
      binding.update(href);
    }
    if (controller.current === binding) onSelect?.(href, previous);
  }
  return (
    <Context.Provider value={{ current, click }}>
      <div
        {...attrs}
        ref={root}
        data-cedar-anchor=""
        className={[
          base,
          showLine && base + "--show-line",
          showBackground && base + "--show-background",
          current && base + "--active",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <div ref={background} className={base + "__link-background"} />
        {showLine && <div ref={slider} className={base + "__line-slider"} />}
        <ul className={base + "__list " + base + "__list-root"}>{children}</ul>
      </div>
    </Context.Provider>
  );
});
export const AnchorLink = withPropsDefaults<AnchorLinkProps, AnchorLinkInstance>(LinkControl, {href: String, title: String});
export const Anchor = Object.assign(withPropsDefaults<AnchorProps, AnchorInstance>(View, anchorProps), { Link: AnchorLink });
