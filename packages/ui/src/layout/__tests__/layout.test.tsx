import { createPortal } from "react-dom";
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { ConfigProvider } from "../../config-provider";
import { createRef } from "react";
import { afterEach, expect, it, vi } from "vitest";
import { Layout, type LayoutContentInstance } from "../index";
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});
it("registers sidebars only with the nearest layout and preserves a zero-width trigger outside the inert viewport", () => {
  const collapse = vi.fn();
  const tree = (sider: boolean) => (
    <Layout>
      <Layout>
        {sider && (
          <Layout.Sider
            collapsible
            collapsedWidth={0}
            collapseMode="transform"
            onCollapse={collapse}
          >
            <a href="#reports">Reports</a>
          </Layout.Sider>
        )}
        <Layout.Content scrollable>Dashboard</Layout.Content>
      </Layout>
    </Layout>
  );
  const view = render(tree(true));
  const [outer, inner] = view.container.querySelectorAll("section");
  expect(outer.className).toBe("c-layout");
  expect(inner.className).toContain("has-sider");
  const toggle = screen.getByRole("button");
  fireEvent.click(toggle);
  expect(toggle.getAttribute("aria-expanded")).toBe("false");
  expect(screen.getByText("Reports").closest("[inert]")).toBeTruthy();
  expect(toggle.closest("[inert]")).toBeNull();
  expect(collapse).toHaveBeenCalledWith(true, "clickTrigger");
  expect(screen.getByRole("main").tabIndex).toBe(0);
  view.rerender(tree(false));
  expect(inner.className).toBe("c-layout");
});
it("forwards scroll methods and keeps controlled collapse requests separate from state", () => {
  const ref = createRef<LayoutContentInstance>(),
    onCollapsedChange = vi.fn();
  render(
    <Layout hasSider>
      <Layout.Sider
        collapsed={false}
        collapsible
        onCollapsedChange={onCollapsedChange}
      />
      <Layout.Content ref={ref} />
    </Layout>,
  );
  const scrollTo = vi.fn();
  screen.getByRole("main").scrollTo = scrollTo;
  ref.current!.scrollTo(2, 40);
  ref.current!.scrollTo({ top: 1 });
  expect(scrollTo.mock.calls).toEqual([[2, 40], [{ top: 1 }]]);
  fireEvent.click(screen.getByRole("button"));
  expect(onCollapsedChange).toHaveBeenCalledWith(true);
  expect(screen.getByRole("button").getAttribute("aria-expanded")).toBe("true");
});
it("owns breakpoint changes only while mounted and retains a resized width across collapsing", () => {
  let matches = true;
  const listeners = new Set<() => void>();
  vi.stubGlobal("matchMedia", () => ({
    get matches() {
      return matches;
    },
    addEventListener: (_: string, f: () => void) => listeners.add(f),
    removeEventListener: (_: string, f: () => void) => listeners.delete(f),
  }));
  const change = vi.fn();
  const view = render(
    <Layout.Sider
      breakpoint="md"
      collapsible
      resizeDirections={["right"]}
      onBreakpoint={change}
    />,
  );
  const handle = screen.getByRole("spinbutton");
  fireEvent.keyDown(handle, { key: "ArrowRight" });
  expect(handle.getAttribute("aria-valuenow")).toBe("210");
  act(() => {
    matches = false;
    listeners.forEach((f) => f());
  });
  expect(screen.queryByRole("spinbutton")).toBeNull();
  act(() => {
    matches = true;
    listeners.forEach((f) => f());
  });
  expect(screen.getByRole("spinbutton").getAttribute("aria-valuenow")).toBe(
    "210",
  );
  expect(change.mock.calls).toEqual([[false], [true], [false]]);
  view.unmount();
  expect(listeners.size).toBe(0);
});
it("releases a previously resized width when the consumer changes the expanded CSS length", () => {
  Layout.Sider.setPropsDefaults({ resizeDirections: ["right"] });
  try {
    const box = (width: string) => (
      <Layout.Sider width={width}>
        <input aria-label="Draft" />
      </Layout.Sider>
    );
    const view = render(box("240px"));
    const draft = screen.getByRole("textbox");
    fireEvent.keyDown(screen.getByRole("spinbutton"), { key: "ArrowRight" });
    const sider = view.container.querySelector<HTMLElement>(".c-layout-sider")!;
    expect(sider.style.width).toBe("250px");
    view.rerender(box("300px"));
    expect(sider.style.width).toBe("300px");
    expect(screen.getByRole("textbox")).toBe(draft);
  } finally {
    Layout.Sider.setPropsDefaults({ resizeDirections: undefined });
  }
});

it("keeps nested layout and resize classes scoped while the sider changes width", () => {
  const tree = (prefixCls: string) => <ConfigProvider prefixCls="outer">
    <Layout><Layout.Header bordered>Orders</Layout.Header>
      <ConfigProvider prefixCls={prefixCls}>
        <Layout scrollable>
          <Layout.Sider collapsible width={180} collapsedWidth={0} resizeDirections={["right"]}>Filters</Layout.Sider>
          <Layout.Content scrollable>Shipments</Layout.Content>
        </Layout>
      </ConfigProvider>
      <Layout.Footer bordered>Total</Layout.Footer>
    </Layout>
  </ConfigProvider>;
  const view = render(tree("desk"));
  const sider = view.container.querySelector<HTMLElement>(".desk-layout-sider")!;
  const handle = screen.getByRole("spinbutton");
  expect(handle.classList.contains("desk-resizebox-direction-right")).toBe(true);
  fireEvent.keyDown(handle,{key:"ArrowRight"});
  const width = sider.style.width;
  expect(parseFloat(width)).toBeGreaterThan(180);
  const button = screen.getByRole("button");
  fireEvent.click(button);
  view.rerender(tree("warehouse"));
  expect(view.container.querySelector(".warehouse-layout-sider-collapsed")).toBe(sider);
  expect(view.container.querySelector(".warehouse-layout-has-sider")).toBeTruthy();
  expect(sider.querySelector(".warehouse-layout-sider__viewport")?.hasAttribute("inert")).toBe(true);
  expect(screen.getByText("Shipments").classList.contains("c-layout--scrollable")).toBe(true);
  expect(screen.getByText("Orders").className).toBe("outer-layout-header c-layout-header--bordered");
  expect(screen.getByText("Total").className).toBe("outer-layout-footer c-layout-footer--bordered");
  fireEvent.click(button);
  expect(sider.style.width).toBe(width);
  expect(screen.getByRole("spinbutton").classList.contains("warehouse-resizebox-direction-right")).toBe(true);
});

it("uses the embedded document's breakpoint and supports the legacy media listener API", () => {
  const iframe = document.body.appendChild(document.createElement("iframe"));
  const owner = iframe.contentWindow!;
  const target = iframe.contentDocument!.body;
  const listeners = new Set<() => void>();
  let matches = false;
  const matchMedia = vi.fn(() => ({
    get matches() { return matches; },
    addListener: (listener: () => void) => listeners.add(listener),
    removeListener: (listener: () => void) => listeners.delete(listener),
  }));
  Object.defineProperty(owner, "matchMedia", { value: matchMedia });
  try {
    const view = render(createPortal(<Layout.Sider collapsible breakpoint="md" />, target));
    const trigger = target.querySelector("button")!;
    expect(matchMedia).toHaveBeenCalledWith("(min-width: 768px)");
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    act(() => {
      matches = true;
      for (const listener of listeners) listener();
    });
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    view.unmount();
    expect(listeners.size).toBe(0);
  } finally {
    iframe.remove();
  }
});
