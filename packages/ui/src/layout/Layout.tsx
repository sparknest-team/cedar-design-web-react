"use client";
import { useConfig } from "../config-provider/context";
import { inertAttribute } from "../_utils/inert";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useImperativeHandle,
  useRef,
  useState,
  type ForwardedRef,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { ResizeBox, type ResizeBoxDirection } from "../resize-box";
import { isResizeBoxSize } from "../resize-box/validation";
import { useI18n } from "../locale/runtime";
import { layoutDefault } from "../locale/defaults/layout";
import { breakpoints, type Breakpoint } from "../row/context";
export interface LayoutInstance {
  scrollTo(options: ScrollToOptions): void;
  scrollTo(x: number, y: number): void;
}
export type LayoutSiderInstance = LayoutInstance;
export type LayoutContentInstance = LayoutInstance;
export type LayoutHeaderInstance = HTMLElement;
export type LayoutFooterInstance = HTMLElement;
export interface LayoutContentProps extends HTMLAttributes<HTMLElement> {
  scrollable?: boolean;
}
export interface LayoutProps extends LayoutContentProps {
  hasSider?: boolean;
}
export interface LayoutHeaderProps extends HTMLAttributes<HTMLElement> {
  bordered?: boolean;
}
export type LayoutFooterProps = LayoutHeaderProps;
export interface LayoutSiderProps extends HTMLAttributes<HTMLDivElement> {
  bordered?: boolean;
  placement?: "left" | "right";
  collapseMode?: "width" | "transform";
  collapsed?: boolean;
  defaultCollapsed?: boolean;
  collapsible?: boolean;
  width?: number | string;
  collapsedWidth?: number;
  reverseArrow?: boolean;
  breakpoint?: Breakpoint;
  resizeDirections?: ResizeBoxDirection[];
  hideTrigger?: boolean;
  trigger?: (collapsed: boolean) => ReactNode;
  onCollapse?: (
    collapsed: boolean,
    reason: "clickTrigger" | "responsive",
  ) => void;
  onCollapsedChange?: (collapsed: boolean) => void;
  onBreakpoint?: (collapsed: boolean) => void;
}
export const layoutProps = { scrollable: Boolean, hasSider: { type: Boolean } };
const Registration = createContext<(() => () => void) | null>(null);
export const SiderContext = createContext<{
  collapsed: boolean;
  collapsedWidth: number;
} | null>(null);
function useScroll(ref: ForwardedRef<LayoutInstance>) {
  const node = useRef<HTMLElement | null>(null);
  useImperativeHandle(
    ref,
    () => ({
      scrollTo(x: ScrollToOptions | number, y?: number) {
        if (typeof x === "number") node.current?.scrollTo(x, y ?? 0);
        else node.current?.scrollTo(x);
      },
    }),
    [],
  );
  return node;
}
const cls = (...items: Array<string | undefined | false>) =>
  items.filter(Boolean).join(" ");
function useLayoutClass() {
  return (useConfig().prefixCls ?? "c") + "-layout";
}
const LayoutHeaderBase = forwardRef<HTMLElement, LayoutHeaderProps>(
  function LayoutHeader({ className, bordered, ...rest }, ref) {
    const base = useLayoutClass();
    return (
      <header
        {...rest}
        ref={ref}
        className={cls(
          base + "-header",
          bordered && "c-layout-header--bordered",
          className,
        )}
      />
    );
  },
);
const LayoutFooterBase = forwardRef<HTMLElement, LayoutFooterProps>(
  function LayoutFooter({ className, bordered, ...rest }, ref) {
    const base = useLayoutClass();
    return (
      <footer
        {...rest}
        ref={ref}
        className={cls(
          base + "-footer",
          bordered && "c-layout-footer--bordered",
          className,
        )}
      />
    );
  },
);
const LayoutContentBase = forwardRef<LayoutContentInstance, LayoutContentProps>(
  function LayoutContent({ scrollable, tabIndex, className, ...rest }, ref) {
    const base = useLayoutClass();
    return (
      <main
        {...rest}
        ref={useScroll(ref)}
        tabIndex={tabIndex ?? (scrollable ? 0 : undefined)}
        className={cls(
          base + "-content",
          scrollable && "c-layout--scrollable",
          className,
        )}
      />
    );
  },
);
const LayoutRoot = forwardRef<LayoutInstance, LayoutProps>(function Layout(
  { scrollable, hasSider, tabIndex, className, children, ...rest },
  ref,
) {
  const base = useLayoutClass();
  const [count, setCount] = useState(0);
  const register = useCallback(() => {
    setCount((n) => n + 1);
    return () => setCount((n) => n - 1);
  }, []);
  return (
    <section
      {...rest}
      ref={useScroll(ref)}
      tabIndex={tabIndex ?? (scrollable ? 0 : undefined)}
      className={cls(
        base,
        (!!hasSider || count > 0) && base + "-has-sider",
        scrollable && "c-layout--scrollable",
        className,
      )}
    >
      <Registration.Provider value={register}>{children}</Registration.Provider>
    </section>
  );
});
const LayoutSiderBase = forwardRef<LayoutSiderInstance, LayoutSiderProps>(
  function LayoutSider(
    {
      bordered,
      placement = "left",
      collapseMode = "width",
      collapsed,
      defaultCollapsed = false,
      collapsible,
      width = 200,
      collapsedWidth = 48,
      reverseArrow,
      breakpoint,
      resizeDirections,
      hideTrigger,
      trigger,
      onCollapse,
      onCollapsedChange,
      onBreakpoint,
      onScroll,
      className,
      style,
      children,
      ...attrs
    },
    ref,
  ) {
    const scroll = useScroll(ref);
    const register = useContext(Registration);
    useLayoutEffect(() => register?.(), [register]);
    const [local, setLocal] = useState(defaultCollapsed),
      shown = collapsed ?? local;
    const [resize, setResize] = useState<{
      original: typeof width;
      value?: number;
    }>({ original: width });
    if (!Object.is(resize.original, width)) setResize({ original: width });
    const expanded =
      resize.value ??
      (isResizeBoxSize(width) || (typeof width === "string" && width.trim())
        ? width
        : 200);
    const narrow = isResizeBoxSize(collapsedWidth) ? collapsedWidth : 48;
    const dimension = shown ? narrow : expanded;
    const right = placement === "right",
      showTrigger = !!collapsible && !hideTrigger;
    const textWidth = typeof expanded === "number" ? expanded + "px" : expanded;
    const { t } = useI18n(layoutDefault);
    function change(next: boolean, cause: "clickTrigger" | "responsive") {
      if (collapsed === undefined) setLocal(next);
      onCollapsedChange?.(next);
      onCollapse?.(next, cause);
    }
    const latest = useRef({ shown, change, onBreakpoint });
    useLayoutEffect(() => {
      latest.current = { shown, change, onBreakpoint };
    });
    const [body, setBody] = useState<HTMLDivElement | null>(null);
    useLayoutEffect(() => {
      const view = body?.ownerDocument.defaultView;
      if (
        !view?.matchMedia ||
        !breakpoint ||
        !Object.hasOwn(breakpoints, breakpoint)
      )
        return;
      const media = view.matchMedia(
        breakpoint === "xs"
          ? "(max-width: 575px)"
          : "(min-width: " + breakpoints[breakpoint] + "px)",
      );
      let bound = true;
      const update = () => {
        if (!bound) return;
        const next = breakpoint === "xs" ? media.matches : !media.matches;
        const options = latest.current;
        if (options.shown !== next) options.change(next, "responsive");
        options.onBreakpoint?.(next);
      };
      const modernListener = typeof media.addEventListener === "function";
      if (modernListener) media.addEventListener("change", update);
      else media.addListener(update);
      update();
      return () => {
        bound = false;
        if (modernListener) media.removeEventListener("change", update);
        else media.removeListener(update);
      };
    }, [body, breakpoint]);
    const base = useLayoutClass() + "-sider";
    const root = {
      ...attrs,
      className: cls(
        base,
        bordered && base + "--bordered",
        right && base + "--right",
        shown && narrow === 0 && base + "--zero",
        showTrigger && base + "-has-trigger",
        shown && base + "-collapsed",
        className,
      ),
      style: { ...style, width: dimension },
    };
    const content = (
      <SiderContext.Provider
        value={{ collapsed: shown, collapsedWidth: narrow }}
      >
        <div
          ref={setBody}
          className={base + "__viewport"}
          {...(shown && narrow === 0 && inertAttribute)}
        >
          <div
            className={base + "-children"}
            tabIndex={0}
            ref={scroll as React.RefObject<HTMLDivElement | null>}
            onScroll={onScroll}
            style={
              collapseMode === "transform"
                ? {
                    width: textWidth,
                    transform:
                      shown && !right
                        ? "translateX(calc(" +
                          narrow +
                          "px - " +
                          textWidth +
                          "))"
                        : undefined,
                  }
                : undefined
            }
          >
            {children}
          </div>
        </div>
        {showTrigger && (
          <button
            type="button"
            className={base + "-trigger"}
            aria-expanded={!shown}
            aria-label={t(
              shown ? "layout.expandSider" : "layout.collapseSider",
            )}
            onClick={() => change(!shown, "clickTrigger")}
          >
            {trigger ? (
              trigger(shown)
            ) : (
              <div>
                <svg
                  aria-hidden="true"
                  width="1em"
                  height="1em"
                  viewBox="0 0 48 48"
                >
                  <path
                    d={
                      shown !== !!(reverseArrow || right)
                        ? "m16 39.513 15.556-15.557L16 8.4"
                        : "M32 8.4 16.444 23.956 32 39.513"
                    }
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                </svg>
              </div>
            )}
          </button>
        )}
      </SiderContext.Provider>
    );
    return resizeDirections === undefined ? (
      <div {...root}>{content}</div>
    ) : (
      <ResizeBox
        {...root}
        directions={shown ? [] : resizeDirections}
        width={typeof dimension === "number" ? dimension : undefined}
        onWidthChange={(value) => {
          if (!shown) setResize({ original: width, value });
        }}
      >
        {content}
      </ResizeBox>
    );
  },
);
export const LayoutHeader = withPropsDefaults<
  LayoutHeaderProps,
  LayoutHeaderInstance
>(LayoutHeaderBase, { bordered: Boolean });
export const LayoutFooter = withPropsDefaults<
  LayoutFooterProps,
  LayoutFooterInstance
>(LayoutFooterBase, { bordered: Boolean });
export const LayoutContent = withPropsDefaults<
  LayoutContentProps,
  LayoutContentInstance
>(LayoutContentBase, { scrollable: Boolean });
export const LayoutSider = withPropsDefaults<LayoutSiderProps, LayoutSiderInstance>(
  LayoutSiderBase,
  {
    bordered: Boolean,
    placement: String,
    collapseMode: String,
    collapsed: Boolean,
    defaultCollapsed: Boolean,
    collapsible: Boolean,
    width: [String, Number],
    collapsedWidth: Number,
    reverseArrow: Boolean,
    breakpoint: String,
    resizeDirections: Array,
    hideTrigger: Boolean,
  },
);
export const Layout = Object.assign(
  withPropsDefaults<LayoutProps, LayoutInstance>(LayoutRoot, layoutProps),
  {
    Header: LayoutHeader,
    Footer: LayoutFooter,
    Content: LayoutContent,
    Sider: LayoutSider,
  },
);
