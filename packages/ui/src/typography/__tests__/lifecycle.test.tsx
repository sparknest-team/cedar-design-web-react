import { Activity } from "react";
import { afterEach, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { Typography } from "..";

const originalExec = Object.getOwnPropertyDescriptor(document,"execCommand");
afterEach(()=>{
  cleanup();
  if (originalExec) Object.defineProperty(document,"execCommand",originalExec);
  else Reflect.deleteProperty(document,"execCommand");
  window.getSelection()?.removeAllRanges();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

it("preserves the selection and reports only a successful fallback",async()=>{
  const copied=vi.fn();
  const nativeWrite=vi.fn().mockRejectedValue(new Error("unavailable"));
  vi.stubGlobal("navigator",Object.create(navigator,{clipboard:{value:{writeText:nativeWrite}}}));
  const selection=window.getSelection()!;
  const fallback=vi.fn(()=>selection.toString()==="Draft")
    .mockReturnValueOnce(false).mockImplementationOnce(()=>{throw new Error("denied");});
  Object.defineProperty(document,"execCommand",{configurable:true,value:fallback});
  render(<><span>Selected</span><Typography.Text copyable onCopy={copied}>Draft</Typography.Text></>);
  const range=document.createRange();
  range.selectNodeContents(screen.getByText("Selected"));
  selection.addRange(range);
  const childCount=document.body.childElementCount;
  for (let attempt=0;attempt<3;attempt++) {
    await act(async()=>fireEvent.click(screen.getByRole("button")));
    expect(selection.toString()).toBe("Selected");
    expect(document.body.childElementCount).toBe(childCount);
    expect(copied).toHaveBeenCalledTimes(attempt===2?1:0);
  }
  expect(copied).toHaveBeenCalledWith("Draft");
});

it("ignores a stale clipboard rejection after a newer write succeeds",async()=>{
  let reject!:(reason:Error)=>void;
  const writeText=vi.fn().mockImplementationOnce(()=>new Promise<void>((_,fail)=>{reject=fail;})).mockResolvedValue(undefined);
  vi.stubGlobal("navigator",Object.create(navigator,{clipboard:{value:{writeText}}}));
  const fallback=vi.fn(),copied=vi.fn();
  Object.defineProperty(document,"execCommand",{configurable:true,value:fallback});
  const view=render(<Typography.Text copyable copyText="First" onCopy={copied}>Title</Typography.Text>);
  fireEvent.click(screen.getByRole("button"));
  view.rerender(<Typography.Text copyable copyText="Second" onCopy={copied}>Title</Typography.Text>);
  await act(async()=>fireEvent.click(screen.getByRole("button")));
  await act(async()=>reject(new Error("expired")));
  expect(fallback).not.toHaveBeenCalled();
  expect(copied.mock.calls).toEqual([["Second"]]);
  expect(screen.getByRole("button").className).toContain("operation-copied");
});

it("ignores retired copy timers and drops feedback when Activity hides the component", async () => {
  vi.stubGlobal("navigator",Object.create(navigator,{clipboard:{value:{writeText:vi.fn().mockResolvedValue(undefined)}}}));
  const original = globalThis.setTimeout;
  const callbacks: (() => void)[] = [];
  const timer = vi.spyOn(globalThis, "setTimeout").mockImplementation(((callback: () => void, delay?: number) => {
    if (delay === 4000) {
      callbacks.push(callback);
      return 1_000_000 + callbacks.length;
    }
    return original(callback, delay);
  }) as typeof setTimeout);
  const example = (mode: "hidden" | "visible") => <Activity mode={mode}>
    <Typography.Text copyable copyDelay={4000}>Title</Typography.Text>
  </Activity>;
  const view = render(example("visible"));
  try {
    const copy = () => act(async () => fireEvent.click(screen.getByRole("button")));
    await copy();
    await copy();
    expect(callbacks).toHaveLength(2);
    act(() => callbacks[0]());
    expect(screen.getByRole("button").className).toContain("operation-copied");
    view.rerender(example("hidden"));
    view.rerender(example("visible"));
    expect(screen.getByRole("button").className).not.toContain("operation-copied");
    await copy();
    act(() => callbacks[1]());
    expect(screen.getByRole("button").className).toContain("operation-copied");
  } finally {
    view.unmount();
    timer.mockRestore();
  }
});

function captureFrames() {
  const frames:FrameRequestCallback[]=[];
  vi.spyOn(window,"requestAnimationFrame").mockImplementation(fn=>frames.push(fn));
  const cancel=vi.spyOn(window,"cancelAnimationFrame").mockImplementation(()=>{});
  return {frames,cancel};
}
it("consumes a frame once and ignores an outstanding frame after unmount",()=>{
  const {frames,cancel}=captureFrames();
  const changed=vi.fn();
  const view=render(<Typography.Text ellipsis={{css:true}} onEllipsis={changed}>Title</Typography.Text>);
  const span=screen.getByText("Title");
  const height=vi.fn(()=>30);
  Object.defineProperty(span,"scrollHeight",{get:height});
  const run=frames.at(-1)!;
  act(()=>run(0));
  act(()=>run(1));
  expect(height).toHaveBeenCalledTimes(1);
  expect(changed.mock.calls).toEqual([[true]]);
  fireEvent(window,new Event("resize"));
  const queued=frames.at(-1)!;
  view.unmount();
  expect(cancel).toHaveBeenCalledWith(frames.length);
  act(()=>queued(2));
  expect(height).toHaveBeenCalledTimes(1);
});

it("drops a result if measuring synchronously disposes the component",()=>{
  const {frames}=captureFrames(), changed=vi.fn();
  const view=render(<Typography.Text ellipsis={{css:true}} onEllipsis={changed}>Note</Typography.Text>);
  Object.defineProperty(screen.getByText("Note"),"scrollHeight",{get(){view.unmount();return 40;}});
  act(()=>frames.at(-1)!(0));
  expect(changed).not.toHaveBeenCalled();
});

it("rebinds measurement after the heading element is replaced",()=>{
  const {frames}=captureFrames(), changed=vi.fn();
  const view=render(<Typography.Title heading={2} ellipsis={{css:true}} onEllipsis={changed}>Title</Typography.Title>);
  const obsolete=frames.at(-1)!;
  view.rerender(<Typography.Title heading={3} ellipsis={{css:true}} onEllipsis={changed}>Title</Typography.Title>);
  const next=frames.at(-1)!;
  expect(next).not.toBe(obsolete);
  Object.defineProperty(screen.getByText("Title"),"scrollHeight",{value:40});
  act(()=>obsolete(0));
  expect(changed).not.toHaveBeenCalled();
  act(()=>next(1));
  expect(changed.mock.calls).toEqual([[true]]);
});

it("reports a pending clipboard success through the latest committed handler", async () => {
  let finish!: () => void;
  const writeText = vi.fn(() => new Promise<void>(resolve => { finish=resolve; }));
  vi.stubGlobal("navigator",Object.create(navigator,{clipboard:{value:{writeText}}}));
  const original = vi.fn(), updated = vi.fn();
  const view = render(<Typography.Text copyable onCopy={original}>Original draft</Typography.Text>);
  fireEvent.click(screen.getByRole("button"));
  view.rerender(<Typography.Text copyable onCopy={updated}>New draft</Typography.Text>);
  await act(async () => finish());
  expect(writeText).toHaveBeenCalledExactlyOnceWith("Original draft");
  expect(original).not.toHaveBeenCalled();
  expect(updated).toHaveBeenCalledExactlyOnceWith("Original draft");
});
