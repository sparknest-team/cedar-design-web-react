import { createRef } from "react";
import { afterEach, onTestFinished, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { Typography } from "..";

afterEach(()=>{cleanup();vi.unstubAllGlobals();});
it("preserves document structure and formatting nesting",()=>{
  render(<Typography><Typography.Title heading={4}>Dispatch</Typography.Title>
    <Typography.Paragraph blockquote spacing="close"><Typography.Text bold underline delete code mark={{color:"gold"}}>Draft</Typography.Text></Typography.Paragraph></Typography>);
  expect(screen.getByRole("heading",{level:4}).closest("article")).toBeTruthy();
  expect(screen.getByText("Draft").closest("blockquote.c-typography-spacing-close mark code del u b")).toBeTruthy();
});
it("copies current child text without including operation labels",async()=>{
  const writeText = vi.fn(async()=>{});
  vi.stubGlobal("navigator",Object.create(navigator,{clipboard:{value:{writeText}}}));
  const copied = vi.fn();
  const view=render(<Typography.Text copyable onCopy={copied}><span>Old</span></Typography.Text>);
  view.rerender(<Typography.Text copyable onCopy={copied}><span>Updated</span></Typography.Text>);
  await act(async()=>fireEvent.click(screen.getByRole("button")));
  expect(writeText).toHaveBeenCalledWith("Updated");
  expect(copied).toHaveBeenCalledWith("Updated");
  expect(screen.getByRole("button").className).toContain("operation-copied");
});
it("ignores a late clipboard success after the operation becomes disabled",async()=>{
  let finish!:()=>void;
  vi.stubGlobal("navigator",Object.create(navigator,{clipboard:{value:{writeText:()=>new Promise<void>(resolve=>{finish=resolve;})}}}));
  const copied = vi.fn();
  const view=render(<Typography.Text copyable onCopy={copied}>Draft</Typography.Text>);
  fireEvent.click(screen.getByRole("button"));
  view.rerender(<Typography.Text copyable disabled onCopy={copied}>Draft</Typography.Text>);
  await act(async()=>finish());
  expect(copied).not.toHaveBeenCalled();
  expect(screen.getByRole("button").className).toContain("operation-copy");
});

it("keeps operations outside the CSS clamp and falls back to one row for invalid counts",()=>{
  const view=render(<Typography.Text editable copyable ellipsis={{css:true,rows:0,expandable:true}}>Long note</Typography.Text>);
  const text = screen.getByText("Long note");
  expect(text.style.webkitLineClamp).toBe("1");
  expect(screen.getAllByRole("button")).toHaveLength(2);
  for (const button of screen.getAllByRole("button")) expect(text.contains(button)).toBe(false);
  view.rerender(<Typography.Text disabled editable copyable ellipsis={{css:true,rows:3}}>Long note</Typography.Text>);
  expect(text.style.webkitLineClamp).toBe("3");
  for (const button of screen.getAllByRole("button")) expect((button as HTMLButtonElement).disabled).toBe(true);
});

it("keeps configured title semantics independent from text formatting", () => {
  const title = createRef<HTMLElement>();
  Typography.Title.setPropsDefaults({heading: 3});
  Typography.Text.setPropsDefaults({bold: true});
  onTestFinished(() => {
    Typography.Title.setPropsDefaults({heading: undefined});
    Typography.Text.setPropsDefaults({bold: undefined});
  });

  const view = render(<Typography><Typography.Title ref={title}>Dispatch</Typography.Title>
    <Typography.Text>Ready</Typography.Text></Typography>);
  expect(title.current).toBe(screen.getByRole("heading", {level: 3}));
  expect(title.current?.querySelector("b")).toBeNull();
  expect(screen.getByText("Ready").tagName).toBe("B");

  view.rerender(<Typography><Typography.Title ref={title} heading={2}>Dispatch</Typography.Title></Typography>);
  expect(title.current).toBe(screen.getByRole("heading", {level: 2}));
  view.unmount();
  expect(title.current).toBeNull();
});
