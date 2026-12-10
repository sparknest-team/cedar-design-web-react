import { useState } from "react";
import { afterEach, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Typography } from "..";

afterEach(cleanup);
it("retains the heading and accessible name while editing and restores focus after Enter",async()=>{
  const user = userEvent.setup(), end = vi.fn();
  function Example() {
    const [text,setText] = useState("Draft");
    return <Typography.Title heading={3} id="subject" aria-label="Subject" editable editText={text}
      onEditTextChange={setText} onEditEnd={end}>{text}</Typography.Title>;
  }
  render(<Example/>);
  const heading = screen.getByRole("heading");
  await user.click(screen.getByRole("button"));
  const input = screen.getByRole("textbox",{name:"Subject"}) as HTMLInputElement;
  expect(input.closest("h3")).toBe(heading);
  expect(document.activeElement).toBe(input);
  expect(input.selectionStart).toBe(5);
  await user.keyboard(" 2{Enter}");
  await waitFor(()=>expect(document.activeElement).toBe(screen.getByRole("button")));
  expect(heading.textContent).toBe("Draft 2");
  expect(end).toHaveBeenCalledTimes(1);
});
it("derives text from mounted children and preserves external focus on blur",async()=>{
  const user = userEvent.setup();
  render(<><span id="desc">Name</span><Typography.Paragraph editable defaultEditing aria-labelledby="desc">
    <strong>Existing</strong> title</Typography.Paragraph><button>Outside</button></>);
  const input = screen.getByRole("textbox",{name:"Name"}) as HTMLInputElement;
  expect(input.value).toBe("Existing title");
  expect(input.selectionStart).toBe(input.value.length);
  expect(input.getAttribute("aria-label")).toBeNull();
  await user.click(screen.getByText("Outside"));
  expect(screen.queryByRole("textbox")).toBeNull();
  expect(document.activeElement).toBe(screen.getByText("Outside"));
});
it("leaves a controlled editor focused when its parent rejects the end request",()=>{
  const request = vi.fn();
  render(<Typography.Text editable editing onEditingChange={request}>Title</Typography.Text>);
  const input = screen.getByRole("textbox");
  fireEvent.keyDown(input,{key:"Enter"});
  fireEvent.keyUp(input,{key:"Enter"});
  expect(request).toHaveBeenCalledWith(false);
  expect(document.activeElement).toBe(input);
});

it("ignores a cancelled focus restoration after the next editing session has ended", () => {
  const view = render(<Typography.Paragraph editable defaultEditing editText="Draft">Draft</Typography.Paragraph>);
  const original = globalThis.setTimeout;
  let retained: (() => void) | undefined;
  const timer = vi.spyOn(globalThis, "setTimeout").mockImplementation(((callback: () => void, delay?: number) => {
    if (delay === 0 && !retained) {
      retained = callback;
      return 1_000_000;
    }
    return original(callback, delay);
  }) as typeof setTimeout);
  try {
    fireEvent.keyDown(view.getByRole("textbox"), {key:"Enter"});
    fireEvent.keyUp(document, {key:"Enter"});
    expect(retained).toBeTypeOf("function");
    fireEvent.click(view.getByRole("button"));
    act(() => view.getByRole("textbox").blur());
    expect(view.queryByRole("textbox")).toBeNull();
    expect(document.activeElement).toBe(document.body);
    act(() => retained!());
    expect(document.activeElement).toBe(document.body);
  } finally {
    timer.mockRestore();
  }
});

it("restores focus inside a shadow root after Enter and respects a move outside it", async () => {
  const host = document.createElement("div");
  document.body.append(host);
  const container = document.createElement("div");
  const shadow = host.attachShadow({mode: "open"});
  shadow.append(container);
  const outside = document.createElement("button");
  document.body.append(outside);
  const end = vi.fn();
  const view = render(<Typography.Text editable onEditEnd={end}>Draft</Typography.Text>, {container});
  try {
    const enter = async () => {
      const editor = view.getByRole("textbox");
      expect(shadow.activeElement).toBe(editor);
      fireEvent.keyDown(editor,{key:"Enter"});
    };
    await act(async () => fireEvent.click(view.getByRole("button")));
    await enter();
    fireEvent.keyUp(document,{key:"Enter"});
    await waitFor(() => expect(shadow.activeElement).toBe(view.getByRole("button")));
    await act(async () => fireEvent.click(view.getByRole("button")));
    await enter();
    outside.focus();
    fireEvent.keyUp(outside,{key:"Enter"});
    await act(async () => { await new Promise(resolve => setTimeout(resolve, 0)); });
    expect(document.activeElement).toBe(outside);
    expect(end).toHaveBeenCalledTimes(2);
  } finally {
    view.unmount();
    outside.remove();
    host.remove();
  }
});
