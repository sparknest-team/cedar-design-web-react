import { afterEach, expect, it, vi } from "vitest";
import { trackTimelinePointer } from "../timeline-pointer";

afterEach(() => {
  vi.restoreAllMocks();
  document.body.replaceChildren();
});

it("ignores a retained release callback after a replacement gesture starts", () => {
  const card = document.createElement("button");
  document.body.append(card);
  const added = vi.spyOn(document, "addEventListener");
  const pointer = (type: string, x: number) => Object.assign(new MouseEvent(type, { clientX: x }), { pointerId: 7 }) as PointerEvent;
  const drop = vi.fn(), endFirst = vi.fn(), endCurrent = vi.fn();
  const stopFirst = trackTimelinePointer(card, pointer("pointerdown", 10), vi.fn(), drop, endFirst);
  const releaseFirst = added.mock.calls.find(([type]) => type === "pointerup")![1] as EventListener;
  document.dispatchEvent(pointer("pointermove", 30));
  document.dispatchEvent(pointer("pointercancel", 30));

  const stopCurrent = trackTimelinePointer(card, pointer("pointerdown", 40), vi.fn(), drop, endCurrent);
  try {
    document.dispatchEvent(pointer("pointermove", 60));
    releaseFirst(pointer("pointerup", 30));
    expect(drop).not.toHaveBeenCalled();
    expect(endFirst).toHaveBeenCalledOnce();
    expect(endCurrent).not.toHaveBeenCalled();

    document.dispatchEvent(pointer("pointerup", 60));
    expect(drop).toHaveBeenCalledExactlyOnceWith(60, 0);
    expect(endCurrent).toHaveBeenCalledOnce();
  } finally {
    stopFirst();
    stopCurrent();
  }
});

it.each(["Escape", "blur", "pointercancel", "pointerup"])("scrolls under a stationary pointer, then stops on %s", reason => {
  const viewport = document.createElement("main");
  viewport.className = "c-scheduler__main";
  const card = document.createElement("button");
  viewport.append(card);
  document.body.append(viewport);
  vi.spyOn(viewport, "getBoundingClientRect").mockReturnValue(new DOMRect(100, 100, 300, 200));
  const frames: FrameRequestCallback[] = [];
  vi.spyOn(window, "requestAnimationFrame").mockImplementation(callback => frames.push(callback));
  const cancelFrame = vi.spyOn(window, "cancelAnimationFrame").mockImplementation(() => {});
  const move = vi.fn(), drop = vi.fn(), end = vi.fn();
  const pointer = (type: string, x: number, y: number, id = 1) => Object.assign(new MouseEvent(type, { clientX: x, clientY: y }), { pointerId: id }) as PointerEvent;
  const dispose = trackTimelinePointer(card, pointer("pointerdown", 200, 200), move, drop, end);
  document.dispatchEvent(pointer("pointermove", 202, 201));
  expect(frames).toHaveLength(0);
  document.dispatchEvent(pointer("pointermove", 395, 295));
  document.dispatchEvent(pointer("pointercancel", 395, 295, 2));
  frames[0](16);
  frames[1](32);
  expect(viewport.scrollLeft).toBeGreaterThan(15);
  expect(viewport.scrollTop).toBeGreaterThan(15);
  expect(move).toHaveBeenCalledTimes(3);
  if (reason === "Escape") document.dispatchEvent(new KeyboardEvent("keydown", { key: reason }));
  else if (reason === "blur") window.dispatchEvent(new Event("blur"));
  else document.dispatchEvent(pointer(reason, 395, 295));
  const lastLeft = viewport.scrollLeft;
  frames[2](48);
  document.dispatchEvent(pointer("pointerup", 395, 295));
  dispose();
  expect(viewport.scrollLeft).toBe(lastLeft);
  expect(move).toHaveBeenCalledTimes(3);
  expect(drop).toHaveBeenCalledTimes(reason === "pointerup" ? 1 : 0);
  expect(end).toHaveBeenCalledTimes(1);
  expect(cancelFrame).toHaveBeenCalledWith(3);
});

it.each(["hold", "swipe", "tap", "cancel"])("distinguishes a touch %s from a committed drag", action => {
  vi.useFakeTimers();
  const card = document.createElement("button");
  document.body.append(card);
  const pointer = (type: string, x: number) => Object.assign(new MouseEvent(type, { clientX: x, clientY: 30 }), { pointerType: "touch", pointerId: 2 }) as PointerEvent;
  const move = vi.fn(), drop = vi.fn(), end = vi.fn();
  const stop = trackTimelinePointer(card, pointer("pointerdown", 10), move, drop, end);
  try {
    const touchMove = () => Object.assign(new Event("touchmove", { cancelable: true }), { touches: [{}] }) as unknown as TouchEvent;
    const before = touchMove();
    stop.onTouchMove(before);
    expect(before.defaultPrevented).toBe(false);
    vi.advanceTimersByTime(349);
    document.dispatchEvent(pointer("pointermove", action === "swipe" ? 18 : 16));
    expect(move).not.toHaveBeenCalled();
    if (action === "tap") document.dispatchEvent(pointer("pointerup", 10));
    if (action === "cancel") document.dispatchEvent(pointer("pointercancel", 10));
    vi.advanceTimersByTime(1);
    const after = touchMove();
    stop.onTouchMove(after);
    expect(after.defaultPrevented).toBe(action === "hold");
    document.dispatchEvent(pointer("pointermove", 25));
    document.dispatchEvent(pointer("pointerup", 25));
    expect(move).toHaveBeenCalledTimes(action === "hold" ? 1 : 0);
    expect(drop).toHaveBeenCalledTimes(action === "hold" ? 1 : 0);
    expect(end).toHaveBeenCalledTimes(1);
  } finally {
    stop();
    vi.useRealTimers();
  }
});
