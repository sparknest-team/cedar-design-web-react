import { act, cleanup, fireEvent, render, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { ConfigProvider } from "../../config-provider";
import Scheduler, { type SchedulerProps } from "../index";

afterEach(cleanup);

const resources = [{ id: "dock", label: "Dock" }];
const data = [{ id: "a", title: "Pickup", start: "2026-09-09T09:00:00", end: "2026-09-09T10:00:00", resourceIds: ["dock"] }];
const common: SchedulerProps = { defaultDate: "2026-09-09", value: data, resources, showSidebar: false };

it("inherits ConfigProvider direction and follows a nearer native dir as it changes", async () => {
  const view = render(<ConfigProvider dir="rtl"><div data-direction-root=""><Scheduler {...common} /></div></ConfigProvider>);
  const root = view.container.querySelector<HTMLElement>(".c-scheduler")!;
  expect(root.style.direction).toBe("rtl");
  const owner = view.container.querySelector<HTMLDivElement>("[data-direction-root]")!;
  owner.dir = "ltr";
  await waitFor(() => expect(root.style.direction).toBe("ltr"));
  owner.removeAttribute("dir");
  await waitFor(() => expect(root.style.direction).toBe("rtl"));
  expect(view.container.querySelector(".c-scheduler")).toBe(root);
});

it.each([
  ["month", "move"], ["day", "move"], ["resource-timeline", "move"],
  ["resource-timeline", "resize start"], ["resource-timeline", "resize end"],
] as const)("cancels an active %s %s gesture on direction changes", async (mode, gesture) => {
  const change = vi.fn();
  const tree = (dir: "ltr" | "rtl") => <ConfigProvider dir={dir}>
    <Scheduler {...common} mode={mode} defaultScale="hour" onChange={change} />
  </ConfigProvider>;
  const view = render(tree("ltr"));
  const event = view.getByRole("button", { name: /Pickup/ });
  const handle = gesture === "move" ? event : event.parentElement!.querySelector(
    gesture === "resize start" ? ".c-scheduler__resize--start" : ".c-scheduler__resize:not(.c-scheduler__resize--start)",
  )!;
  const selector = mode === "month" ? ".c-scheduler__month [data-scheduler-date]"
    : mode === "day" ? "button.c-scheduler__time-cell" : ".c-scheduler__timeline-cells button[data-scheduler-date]";
  const target = view.container.querySelectorAll<HTMLElement>(selector)[gesture === "resize end" ? 12 : 6];
  const original = Object.getOwnPropertyDescriptor(document, "elementsFromPoint");
  Object.defineProperty(document, "elementsFromPoint", { configurable: true, value: () => [target] });
  function pointer(type: string, element: EventTarget, x: number) {
    const event = new MouseEvent(type, { clientX: x, clientY: 60, button: 0, bubbles: true, cancelable: true });
    Object.assign(event, { pointerId: 1, isPrimary: true, pointerType: "mouse" });
    fireEvent(element as Element, event);
  }
  try {
    pointer("pointerdown", handle, 50);
    pointer("pointermove", document, 70);
    expect(view.container.querySelector(".c-scheduler__drag-preview")).toBeTruthy();
    view.rerender(tree("rtl"));
    expect(view.container.querySelector(".c-scheduler__drag-preview")).toBeNull();
    await act(async () => pointer("pointerup", document, 70));
    expect(change).not.toHaveBeenCalled();
    expect(view.getByRole("button", { name: /Pickup/ })).toBe(event);
  } finally {
    if (original) Object.defineProperty(document, "elementsFromPoint", original);
    else Reflect.deleteProperty(document, "elementsFromPoint");
  }
});
