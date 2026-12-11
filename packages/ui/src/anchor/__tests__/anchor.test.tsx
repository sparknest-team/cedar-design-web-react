import { Activity, StrictMode } from "react";
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { afterEach, onTestFinished, expect, it, vi } from "vitest";
import { createPortal } from "react-dom";
import Anchor, { anchorProps } from "..";
import ConfigProvider from "../../config-provider";
import { slide } from "../slide";
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  history.replaceState(null, "", location.pathname);
});
it("keeps a single current location and reports the previous hash before a committed change", async () => {
  Anchor.setPropsDefaults({changeHash:false});
  Anchor.Link.setPropsDefaults({title:"One", href:"#one"});
  onTestFinished(() => {
    Anchor.setPropsDefaults({changeHash:undefined});
    Anchor.Link.setPropsDefaults({title:undefined, href:undefined});
  });
  const events: string[] = [];
  render(
    <StrictMode>
      <Anchor
        onSelect={(hash, old) => events.push(old + " to " + hash)}
        onChange={(hash) => events.push(hash)}
      >
        <Anchor.Link
          sublist={<Anchor.Link title="Two" href="#two" />}
        />
      </Anchor>
    </StrictMode>,
  );
  await act(async () => {});
  expect(events).toEqual(["#one"]);
  const link = screen.getByRole("link", { name: "Two" });
  expect(fireEvent.click(link)).toBe(false);
  await act(async () => {});
  expect(events).toEqual(["#one", "#one to #two", "#two"]);
  expect(link.getAttribute("aria-current")).toBe("location");
  expect(
    screen.getByRole("link", { name: "One" }).hasAttribute("aria-current"),
  ).toBe(false);
});
it("decodes the initial fragment literally and tolerates malformed fragments", async () => {
  history.replaceState(null, "", "#%E9%85%8D%E9%80%81");
  const base = () => (
    <Anchor>
      <Anchor.Link title="One" href="#one" />
      <Anchor.Link title="Delivery" href="#配送" />
    </Anchor>
  );
  const first = render(base());
  expect(
    screen.getByRole("link", { name: "Delivery" }).getAttribute("aria-current"),
  ).toBe("location");
  first.unmount();
  history.replaceState(null, "", "#%ZZ");
  render(base());
  await act(async () => {});
  expect(
    screen.getByRole("link", { name: "One" }).getAttribute("aria-current"),
  ).toBe("location");
});
it("matches the encoded href without rewriting the public current fragment", async () => {
  const href = "#" + encodeURIComponent("配送");
  history.replaceState(null, "", href);
  const change = vi.fn();
  render(<Anchor onChange={change}>
    <Anchor.Link title="One" href="#one" />
    <Anchor.Link title="Delivery" href={href} />
  </Anchor>);
  expect(screen.getByRole("link", { name: "Delivery" }).getAttribute("aria-current")).toBe("location");
  await act(async () => {});
  expect(change).toHaveBeenCalledExactlyOnceWith(href);
});
it("measures background and line independently and removes a replaced href", async () => {
  const element = (line: boolean, href: string) => (
    <Anchor showLine={line}>
      <Anchor.Link href={href} title="One" />
    </Anchor>
  );
  const view = render(element(false, "#one"));
  const a = screen.getByRole("link");
  Object.defineProperty(a, "clientHeight", { value: 27 });
  Object.defineProperty(a.parentElement, "offsetTop", { value: 15 });
  view.rerender(element(true, "#one"));
  expect(
    (view.container.querySelector(".c-anchor__line-slider") as HTMLElement)
      .style.top,
  ).toBe("15px");
  expect(
    (view.container.querySelector(".c-anchor__link-background") as HTMLElement)
      .style.height,
  ).toBe("27px");
  await act(async () => view.rerender(element(false, "#two")));
  expect(a.hasAttribute("aria-current")).toBe(false);
});
it("ignores stale measurement frames after container changes and measures within the active container", () => {
  const frames: FrameRequestCallback[] = [];
  vi.spyOn(window, "requestAnimationFrame").mockImplementation((cb) => {
    frames.push(cb);
    return frames.length;
  });
  vi.spyOn(window, "cancelAnimationFrame").mockImplementation(() => {});
  const element = (selector: string) => (
    <>
      <Anchor scrollContainer={selector} boundary={10}>
        <Anchor.Link href="#a" title="A" />
        <Anchor.Link href="#b" title="B" />
      </Anchor>
      <div id="first">
        <div id="a" />
      </div>
      <div id="second">
        <div id="b" />
      </div>
    </>
  );
  const view = render(element("#first")),
    old = frames.at(-1)!;
  view.rerender(element("#second"));
  const next = frames.at(-1)!;
  vi.spyOn(
    document.getElementById("second")!,
    "getBoundingClientRect",
  ).mockReturnValue({ top: 100, height: 100 } as DOMRect);
  vi.spyOn(
    document.getElementById("b")!,
    "getBoundingClientRect",
  ).mockReturnValue({ top: 110 } as DOMRect);
  act(() => next(100));
  act(() => old(200));
  expect(
    screen.getByRole("link", { name: "B" }).getAttribute("aria-current"),
  ).toBe("location");
});
it("ignores observer callbacks from the previous scroll container", () => {
  const resizeCallbacks: ResizeObserverCallback[] = [];
  const mutationCallbacks: MutationCallback[] = [];
  const observeResize = vi.fn();
  const observeMutations = vi.fn();
  vi.stubGlobal("ResizeObserver", class {
    observe = observeResize;
    disconnect = vi.fn();
    constructor(callback: ResizeObserverCallback) {
      resizeCallbacks.push(callback);
    }
  });
  vi.stubGlobal("MutationObserver", class {
    observe = observeMutations;
    disconnect = vi.fn();
    constructor(callback: MutationCallback) {
      mutationCallbacks.push(callback);
    }
  });
  const element = (scrollContainer: string) => (
    <>
      <Anchor scrollContainer={scrollContainer}>
        <Anchor.Link href="#item" title="Item" />
      </Anchor>
      <div id="first-container" />
      <div id="second-container" />
    </>
  );
  const view = render(element("#first-container"));
  const link = screen.getByRole("link");
  const offsetTop = vi.fn(() => 12);
  Object.defineProperty(link.parentElement, "offsetTop", { get: offsetTop });
  view.rerender(element("#second-container"));

  const indicator = view.container.querySelector<HTMLElement>(".c-anchor__line-slider");
  expect(indicator?.style.top).toBe("12px");
  offsetTop.mockClear().mockReturnValue(24);
  observeResize.mockClear();
  resizeCallbacks[0]!([], {} as ResizeObserver);
  mutationCallbacks[0]!([], {} as MutationObserver);
  expect(offsetTop).not.toHaveBeenCalled();
  expect(observeResize).not.toHaveBeenCalled();
  expect(indicator?.style.top).toBe("12px");

  resizeCallbacks[1]!([], {} as ResizeObserver);
  expect(indicator?.style.top).toBe("24px");
});
it("cancels a tween even when the browser delivers a retained frame", () => {
  const el = document.createElement("div"),
    frames: FrameRequestCallback[] = [],
    done = vi.fn();
  vi.spyOn(window, "requestAnimationFrame").mockImplementation((cb) => {
    frames.push(cb);
    return frames.length;
  });
  vi.spyOn(window, "cancelAnimationFrame").mockImplementation(() => {});
  const cancel = slide(el, 120, done);
  const first = frames[0]!;
  cancel();
  first(performance.now() + 400);
  expect(el.scrollTop).toBe(0);
  expect(done).not.toHaveBeenCalled();
});
it("completes a reduced-motion scroll immediately and accepts only finite numeric offsets", () => {
  vi.stubGlobal("matchMedia", () => ({ matches: true }));
  const el = document.createElement("div"),
    done = vi.fn();
  slide(el, 75, done);
  expect(el.scrollTop).toBe(75);
  expect(done).toHaveBeenCalledTimes(1);
  expect(anchorProps.boundary.validator(-20)).toBe(true);
  expect(anchorProps.boundary.validator(Infinity)).toBe(false);
});

it("tracks nested links and both indicators when the configured class prefix changes", () => {
  const menu = (prefix: string) => (
    <ConfigProvider prefixCls={prefix}>
      <Anchor changeHash={false}>
        <Anchor.Link href="#one" title="One" sublist={<Anchor.Link href="#two" title="Two" />} />
      </Anchor>
    </ConfigProvider>
  );
  const view = render(menu("first"));
  const one = screen.getByRole("link", {name: "One"});
  expect(one.getAttribute("aria-current")).toBe("location");
  view.rerender(menu("second"));
  const two = screen.getByRole("link", {name: "Two"});
  Object.defineProperty(two.parentElement, "offsetTop", {value: 19});
  Object.defineProperty(two, "clientHeight", {value: 25});
  fireEvent.click(two);
  expect(two.getAttribute("aria-current")).toBe("location");
  expect(two.closest("li")?.classList.contains("second-anchor--link-active")).toBe(true);
  expect(two.className).toBe("second-anchor__link-title");
  for (const part of ["line-slider", "link-background"]) {
    const indicator = view.container.querySelector<HTMLElement>(".second-anchor__" + part);
    expect(indicator?.style.top).toBe("19px");
    expect(indicator?.style.height).toBe("25px");
  }
});

it("leaves retained hidden links and external portal links to native navigation", async () => {
  const select = vi.fn();
  const draw = (mode: "hidden" | "visible") => <Activity mode={mode}>
    <Anchor changeHash={false} onSelect={select}>
      <Anchor.Link href="#inside" title="Inside" />
      {createPortal(<Anchor.Link href="#external" title="External" />, document.body)}
    </Anchor>
  </Activity>;
  const view = render(draw("visible"));
  const inside = screen.getByRole("link", {name:"Inside"});
  const external = screen.getByRole("link", {name:"External"});
  expect(fireEvent.click(external)).toBe(true);
  expect(select).not.toHaveBeenCalled();
  view.rerender(draw("hidden"));
  expect(fireEvent.click(inside)).toBe(true);
  expect(select).not.toHaveBeenCalled();
  view.rerender(draw("visible"));
  expect(fireEvent.click(inside)).toBe(false);
  expect(select).toHaveBeenCalledOnce();
});

it("scrolls a target in its own document when the Anchor is rendered into an iframe", () => {
  const frame = document.createElement("iframe");
  document.body.append(frame);
  try {
    const doc = frame.contentDocument!, view = frame.contentWindow!;
    Object.defineProperty(view, "matchMedia", {value: () => ({matches: true})});
    const mounted = render(<>
      <Anchor scrollContainer="#foreign-scroll" changeHash={false}>
        <Anchor.Link href="#foreign-target" title="Foreign target" />
      </Anchor>
      <div id="foreign-scroll" style={{ overflowY: "auto", border: "0px solid" }}>
        <div id="foreign-target" />
      </div>
    </>, { container: doc.body });
    const scrollport = doc.getElementById("foreign-scroll")!;
    Object.defineProperties(scrollport, {
      clientHeight: {value: 112},
      offsetHeight: {value: 112},
      scrollHeight: {value: 260},
    });
    vi.spyOn(scrollport, "getBoundingClientRect").mockReturnValue(new DOMRect(0, 40, 200, 112));
    vi.spyOn(doc.getElementById("foreign-target")!, "getBoundingClientRect").mockReturnValue(
      new DOMRect(0, 170, 200, 130),
    );
    fireEvent.click(mounted.getByRole("link", {name: "Foreign target"}));
    expect(scrollport.scrollTop).toBe(130);
    mounted.unmount();
  } finally {
    frame.remove();
  }
});
