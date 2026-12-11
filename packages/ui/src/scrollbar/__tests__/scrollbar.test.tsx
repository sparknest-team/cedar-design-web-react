import { Activity, createRef } from "react";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import Scrollbar, { type ScrollbarInstance } from "..";

afterEach(cleanup);
it("places native attributes on the viewport and emits the original scroll event", () => {
  const onScroll = vi.fn();
  render(<Scrollbar role="region" aria-label="Rows" outerClass={["frame", {active: true}]}
    className="rows" onScroll={onScroll}>Content</Scrollbar>);
  const viewport = screen.getByRole("region", {name: "Rows"});
  expect(viewport.classList.contains("rows")).toBe(true);
  expect(viewport.parentElement?.classList.contains("active")).toBe(true);
  const event = new Event("scroll");
  fireEvent(viewport, event);
  expect(onScroll).toHaveBeenCalledWith(event);
});
it("supports coordinates, options and individual axes and ignores calls after unmount", () => {
  const ref = createRef<ScrollbarInstance>();
  const view = render(<Scrollbar ref={ref} role="region" />);
  const scrollTo = vi.fn();
  screen.getByRole("region").scrollTo = scrollTo;
  const instance = ref.current!;
  instance.scrollTo();
  instance.scrollTo(8, 10);
  instance.scrollTo({top: 20, behavior: "smooth"});
  instance.scrollTop(5);
  instance.scrollLeft(-7);
  view.unmount();
  instance.scrollTop(0);
  expect(scrollTo.mock.calls).toEqual([[8, 10], [{top: 20, behavior: "smooth"}], [{top: 5}], [{left: -7}]]);
});

it("suspends saved commands and native scroll notifications while hidden by Activity", () => {
  const ref = createRef<ScrollbarInstance>();
  const onScroll = vi.fn();
  const component = (mode: "visible" | "hidden") => <Activity mode={mode}>
    <Scrollbar ref={ref} role="region" onScroll={onScroll}>Content</Scrollbar>
  </Activity>;
  const view = render(component("visible"));
  const viewport = screen.getByRole("region") as HTMLDivElement;
  const scrollTo = vi.fn();
  viewport.scrollTo = scrollTo;
  const saved = ref.current!;
  saved.scrollTo(8, 10);
  fireEvent.scroll(viewport);

  view.rerender(component("hidden"));
  saved.scrollTo(80, 100);
  saved.scrollTop(12);
  saved.scrollLeft(-7);
  fireEvent.scroll(viewport);
  expect(scrollTo.mock.calls).toEqual([[8, 10]]);
  expect(onScroll).toHaveBeenCalledTimes(1);

  view.rerender(component("visible"));
  expect(screen.getByRole("region")).toBe(viewport);
  expect(saved.containerRef).toBe(viewport);
  saved.scrollTo(0, 0);
  fireEvent.scroll(viewport);
  expect(scrollTo.mock.calls).toEqual([[8, 10], [0, 0]]);
  expect(onScroll).toHaveBeenCalledTimes(2);
});

it("pages by one thumb and keeps dragging outside the track until the owner window loses focus", () => {
  const view = render(<Scrollbar role="region" />);
  const viewport = screen.getByRole("region");
  Object.defineProperties(viewport, {
    clientHeight: { value: 100 }, offsetHeight: { value: 100 }, scrollHeight: { value: 500 },
  });
  fireEvent.scroll(viewport);
  const track = viewport.parentElement!.querySelector<HTMLElement>(".c-scrollbar-track-direction-vertical")!;
  const thumb = track.firstElementChild!;
  const pointer = (target: Element | Window, name: string, y: number, id = 1) => {
    const event = new MouseEvent(name, { bubbles: true, cancelable: true, clientY: y });
    Object.defineProperty(event, "pointerId", { value: id });
    fireEvent(target, event);
  };
  pointer(track, "pointerdown", 95);
  expect(viewport.scrollTop).toBe(100);
  pointer(thumb, "pointerdown", 5);
  pointer(window, "pointermove", 65, 2);
  expect(viewport.scrollTop).toBe(100);
  pointer(window, "pointermove", 65);
  expect(viewport.scrollTop).toBe(300);
  fireEvent(window, new Event("blur"));
  pointer(window, "pointermove", 80);
  expect(viewport.scrollTop).toBe(300);
  pointer(thumb, "pointerdown", 5);
  pointer(window, "pointermove", 15);
  expect(viewport.scrollTop).toBe(50);
  view.unmount();
  pointer(window, "pointermove", 80);
  expect(viewport.scrollTop).toBe(50);
});

it("sizes both tracks from the viewport border box and measures the rendered track thickness", () => {
  const view = render(<Scrollbar role="region" />);
  const viewport = screen.getByRole("region");
  Object.defineProperties(viewport, {
    clientWidth: { value: 100 }, clientHeight: { value: 80 },
    offsetWidth: { value: 110 }, offsetHeight: { value: 88 },
    scrollWidth: { value: 200 }, scrollHeight: { value: 320 },
    offsetLeft: { value: 4 }, offsetTop: { value: 3 },
  });
  fireEvent.scroll(viewport);
  const horizontal = viewport.nextElementSibling as HTMLElement;
  const vertical = horizontal.nextElementSibling as HTMLElement;
  horizontal.style.height = "8px";
  fireEvent.scroll(viewport);
  expect([horizontal.style.width, horizontal.style.top]).toEqual(["102px", "83px"]);
  expect([vertical.style.height, vertical.style.left]).toEqual(["80px", "106px"]);
  expect((horizontal.firstElementChild as HTMLElement).style.width).toBe("51px");
  horizontal.style.height = "0px";
  fireEvent.scroll(viewport);
  expect(horizontal.style.width).toBe("110px");
  view.rerender(<Scrollbar role="region" type="track" />);
  expect([vertical.style.left, horizontal.style.top]).toEqual(["114px", "91px"]);
});

it("does not synchronously measure an overflowing viewport again after drawing its track", () => {
  render(<Scrollbar role="region" />);
  const viewport = screen.getByRole("region");
  const hasTrack = () => Boolean(viewport.parentElement?.querySelector("[data-scrollbar-track]"));
  Object.defineProperties(viewport, {
    clientHeight: { value: 100 },
    offsetHeight: { value: 100 },
    scrollHeight: { get: () => hasTrack() ? 100 : 200 },
  });
  fireEvent.scroll(viewport);
  expect(hasTrack()).toBe(true);
});

it("merges nested outer styles in order and clears previous declarations when disabled", () => {
  const view = render(<Scrollbar outerStyle={["padding-left: 4px; --note: 'a;b:c'; color: red !important",
    [false, null, {"padding-left": 12, "--color": "blue"}]]}/>);
  const outer = view.container.firstElementChild as HTMLElement;
  expect(outer.style.paddingLeft).toBe("12px");
  expect(outer.style.getPropertyValue("--note")).toBe("'a;b:c'");
  expect(outer.style.getPropertyPriority("color")).toBe("important");
  view.rerender(<Scrollbar outerStyle={false}/>);
  expect(outer.style.paddingLeft).toBe("");
  expect(outer.style.color).toBe("");
  expect(outer.style.getPropertyValue("--note")).toBe("");
  expect(outer.style.getPropertyValue("--color")).toBe("");
});

it("ends the active drag when its geometry changes and keeps it across equivalent measurements", () => {
  const view = render(<Scrollbar role="region" />);
  const viewport = screen.getByRole("region");
  let contentHeight = 200;
  Object.defineProperties(viewport, {
    clientHeight: { value: 100 },
    offsetHeight: { value: 100 },
    scrollHeight: { get: () => contentHeight },
  });
  fireEvent.scroll(viewport);
  const thumb = view.container.querySelector(".c-scrollbar-thumb")!;
  const pointer = (target: Element | Window, type: string, clientY: number) => {
    const event = new MouseEvent(type, { bubbles: true, cancelable: true, clientY });
    Object.defineProperty(event, "pointerId", { value: 1 });
    fireEvent(target, event);
  };
  pointer(thumb, "pointerdown", 5);
  fireEvent.scroll(viewport);
  expect(thumb.classList.contains("c-scrollbar-thumb-dragging")).toBe(true);
  pointer(window, "pointermove", 30);
  expect(viewport.scrollTop).toBe(50);
  contentHeight = 400;
  fireEvent.scroll(viewport);
  expect(thumb.classList.contains("c-scrollbar-thumb-dragging")).toBe(false);
  pointer(window, "pointermove", 70);
  expect(viewport.scrollTop).toBe(50);
});

it("remeasures the horizontal thumb when the shadow host changes direction", async () => {
  const host = document.createElement("section");
  host.dir = "ltr";
  const mount = document.createElement("div");
  host.attachShadow({ mode: "open" }).append(mount);
  document.body.append(host);
  const onScroll = vi.fn();
  const view = render(<Scrollbar role="region" onScroll={onScroll} />, { container: mount, baseElement: mount });
  try {
    const viewport = view.getByRole("region");
    Object.defineProperties(viewport, {
      clientWidth: { value: 100 }, offsetWidth: { value: 100 }, scrollWidth: { value: 400 },
    });
    fireEvent.scroll(viewport);
    const thumb = mount.querySelector<HTMLElement>(".c-scrollbar-thumb-direction-horizontal")!;
    thumb.getBoundingClientRect = () => new DOMRect(Number.parseFloat(thumb.style.left), 0, 25, 15);
    function pointer(target: Element | Window, type: string, clientX: number) {
      const event = new MouseEvent(type, { bubbles: true, cancelable: true, clientX });
      Object.defineProperty(event, "pointerId", { value: 1 });
      fireEvent(target, event);
    }
    expect(thumb.style.left).toBe("0px");
    pointer(thumb, "pointerdown", 5);
    expect(thumb.classList.contains("c-scrollbar-thumb-dragging")).toBe(true);

    await act(async () => { host.dir = "rtl"; });
    expect(thumb.style.left).toBe("75px");
    pointer(window, "pointermove", 30);
    expect(viewport.scrollLeft).toBe(0);
    expect(onScroll).toHaveBeenCalledTimes(1);

    pointer(thumb, "pointerdown", 80);
    pointer(window, "pointermove", 30);
    expect(viewport.scrollLeft).toBe(-200);
    pointer(window, "pointerup", 30);
  } finally {
    view.unmount();
    host.remove();
  }
});
