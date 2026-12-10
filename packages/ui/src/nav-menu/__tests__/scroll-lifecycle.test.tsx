import { act, cleanup, render } from "@testing-library/react";
import { Activity, createRef } from "react";
import { afterEach, expect, it, vi } from "vitest";
import { NavMenu, type NavMenuInstance } from "..";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const options = [{ key: "a", label: "Alpha" }, { key: "b", label: "Beta" }];

it("uses only the newest scroll request and invalidates it when responsiveness changes", async () => {
  const frames: FrameRequestCallback[] = [];
  vi.spyOn(window, "requestAnimationFrame").mockImplementation(callback => frames.push(callback));
  const ref = createRef<NavMenuInstance>();
  const menu = (responsive: boolean) => <NavMenu responsive={responsive} options={options} ref={ref} />;
  const view = render(menu(true));
  const first = view.getByRole("menuitem", { name: "Alpha" });
  const second = view.getByRole("menuitem", { name: "Beta" });
  const scrollFirst = first.scrollIntoView = vi.fn();
  const scrollSecond = second.scrollIntoView = vi.fn();

  const old = ref.current!.scrollTo("a");
  const latest = ref.current!.scrollTo("b");
  await act(async () => {
    frames.splice(0).forEach(frame => frame(0));
    await Promise.all([old, latest]);
  });
  expect(scrollFirst).not.toHaveBeenCalled();
  expect(scrollSecond.mock.calls).toEqual([[{ block: "nearest", inline: "nearest" }]]);

  const pending = ref.current!.scrollTo("a");
  view.rerender(menu(false));
  await act(async () => {
    frames.splice(0).forEach(frame => frame(1));
    await pending;
  });
  expect(scrollFirst).not.toHaveBeenCalled();

  const fresh = ref.current!.scrollTo("a");
  await act(async () => {
    frames.splice(0).forEach(frame => frame(2));
    await fresh;
  });
  expect(scrollFirst).toHaveBeenCalledOnce();
});

it("rechecks disabled state and retained scroll handles across hide, reveal and unmount", async () => {
  const frames: FrameRequestCallback[] = [];
  vi.spyOn(window, "requestAnimationFrame").mockImplementation(callback => frames.push(callback));
  const ref = createRef<NavMenuInstance>();
  const menu = (mode: "hidden" | "visible", disabled = false) =>
    <Activity mode={mode}><NavMenu ref={ref} options={options} disabled={disabled} /></Activity>;
  const view = render(menu("visible"));
  const item = view.getByRole("menuitem", { name: "Beta" });
  const scroll = item.scrollIntoView = vi.fn();
  const retained = ref.current!.scrollTo;

  view.rerender(menu("visible", true));
  await retained("b");
  expect(frames).toHaveLength(0);

  view.rerender(menu("visible"));
  const pending = retained("b");
  view.rerender(menu("hidden"));
  await retained("b");
  expect(frames).toHaveLength(1);
  await act(async () => {
    frames.splice(0).forEach(frame => frame(0));
    await pending;
  });
  expect(scroll).not.toHaveBeenCalled();

  view.rerender(menu("visible"));
  const fresh = retained("b");
  await act(async () => {
    frames.splice(0).forEach(frame => frame(1));
    await fresh;
  });
  expect(scroll).toHaveBeenCalledOnce();
  view.unmount();
  await retained("b");
  expect(frames).toHaveLength(0);
});
