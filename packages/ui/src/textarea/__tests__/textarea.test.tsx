import { createPortal, flushSync } from "react-dom";
import { createRef, useState } from "react";
import { Form } from "../../form";
import { Input } from "../../input";
import { Loading } from "../../loading";
import { Switch } from "../../switch";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";
import { Textarea, type TextareaHandle } from "../index";

afterEach(cleanup);

it.each(["replace", "lock", "unmount"] as const)("discards a normalized direct edit that changes the textarea (%s)", action => {
  const update = vi.fn(), change = vi.fn();
  const wordSlice = vi.fn((text: string, limit: number) => {
    flushSync(() => view.rerender(draw(true)));
    return text.slice(0, limit);
  });
  const draw = (changed: boolean) => changed && action === "unmount" ? null : <Textarea
    aria-label="Delivery notes" maxLength={4} wordSlice={wordSlice}
    value={changed && action === "replace" ? "new" : "base"}
    readOnly={changed && action === "lock"} onValueChange={update} onChange={change} />;
  const view = render(draw(false));
  fireEvent.input(screen.getByRole("textbox", {name: "Delivery notes"}), {target: {value: "excess"}});
  expect(wordSlice).toHaveBeenCalledExactlyOnceWith("excess", 4);
  expect(update).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
  expect(screen.queryByRole<HTMLTextAreaElement>("textbox", {name: "Delivery notes"})?.value)
    .toBe({replace: "new", lock: "base", unmount: undefined}[action]);
});

it.each([Input, Textarea])("preserves a newer text edit made after a native reset in the same turn", async Field => {
  const change = vi.fn();
  const view = render(<form><Field defaultValue="Initial" onChange={change} /></form>);
  const field = view.getByRole("textbox") as HTMLInputElement | HTMLTextAreaElement;
  fireEvent.change(field, { target: { value: "Before reset" } });
  change.mockClear();
  await act(async () => {
    field.form!.reset();
    fireEvent.change(field, { target: { value: "After reset" } });
  });
  expect(field.value).toBe("After reset");
  expect(change.mock.calls.map(([value]) => value)).toEqual(["After reset"]);
  await act(async () => field.form!.reset());
  expect(field.value).toBe("Initial");
  expect(change).toHaveBeenCalledOnce();
});

it("inserts a newline, commits on blur, then clears to the configured empty value", async () => {
  const user = userEvent.setup();
  const commit = vi.fn();
  render(<Textarea aria-label="Notes" hint={false} maxLength={5} showWordLimit clearable emptyValue={null} onCommit={commit} />);
  const field = screen.getByRole("textbox", { name: "Notes" }) as HTMLTextAreaElement;
  await user.type(field, "ab{Enter}cdx");
  expect(field.value).toBe("ab\ncd");
  expect(screen.getByText("5/5")).toBeTruthy();
  expect(commit).not.toHaveBeenCalled();
  await user.tab();
  expect(commit.mock.calls[0]?.[0]).toBe("ab\ncd");
  await user.click(screen.getByRole("button"));
  expect(commit.mock.calls.at(-1)?.[0]).toBeNull();
  expect(document.activeElement).toBe(field);
});

it("publishes composed text once and protects a read-only value", () => {
  const change = vi.fn();
  const { rerender } = render(<Textarea onChange={change} />);
  const field = screen.getByRole("textbox");
  fireEvent.compositionStart(field);
  fireEvent.change(field, { target: { value: "拼" } });
  expect(change).not.toHaveBeenCalled();
  fireEvent.compositionEnd(field);
  expect(change.mock.calls.map(call => call[0])).toEqual(["拼"]);
  rerender(<Textarea readOnly value="固定" onChange={change} />);
  fireEvent.change(field, { target: { value: "修改" } });
  expect(change).toHaveBeenCalledTimes(1);
});

it("keeps multiline popup drafts private until confirmation", async () => {
  const change = vi.fn();
  const user = userEvent.setup();
  render(<Textarea editMode="click" defaultValue="A" onChange={change} />);
  await user.click(screen.getByRole("button", { name: "A" }));
  const field = screen.getByRole("textbox");
  await user.type(field, "{End}{Enter}B");
  expect(change).not.toHaveBeenCalled();
  await user.click(screen.getByRole("dialog").querySelectorAll("button")[1]!);
  expect(change.mock.calls[0]?.[0]).toBe("A\nB");
});

it.each([Input, Textarea])("validates the controlled field after a custom clear and after blur", async Control => {
  const cleared = vi.fn();
  function Example() {
    const [notes, setNotes] = useState<string | null>("First draft");
    return <Form model={{ notes }}>
      <Form.Item label="Notes" field="notes" validateTrigger={["clear", "blur"]}
        rules={{required: true, message: "Add delivery notes"}}>
        <Control value={notes} onChange={setNotes} clearable onClear={cleared}
          renderClearIcon={({buttonProps}) => <button {...buttonProps}>Erase</button>} />
      </Form.Item>
    </Form>;
  }
  const user = userEvent.setup();
  render(<Example/>);
  const field = screen.getByRole("textbox", { name: "Notes" });
  await user.click(screen.getByText("Erase"));
  expect(cleared).toHaveBeenCalledTimes(1);
  expect(document.activeElement).toBe(field);
  const error = await screen.findByText("Add delivery notes");
  expect(field.getAttribute("aria-invalid")).toBe("true");
  expect(field.getAttribute("aria-describedby")?.split(" ").some(id =>
    document.getElementById(id)?.contains(error))).toBe(true);
  await user.type(field, "Leave by the door");
  await user.tab();
  await waitFor(() => expect(screen.queryByText("Add delivery notes")).toBeNull());
  expect(field.getAttribute("aria-invalid")).not.toBe("true");
});

it("restores a backward multiline selection after the owner filters an edit", async () => {
  function Notes() {
    const [value, setValue] = useState("AB\nCD");
    return <Textarea value={value} onChange={next => setValue((next ?? "").replace(/!/g, ""))} />;
  }
  render(<Notes />);
  const field = screen.getByRole("textbox") as HTMLTextAreaElement;
  fireEvent.input(field, { target: { value: "AB!\nCD", selectionStart: 1, selectionEnd: 5, selectionDirection: "backward" } });
  await act(async () => {});
  expect(field.value).toBe("AB\nCD");
  expect([field.selectionStart, field.selectionEnd, field.selectionDirection]).toEqual([1, 4, "backward"]);
  fireEvent.input(field, { target: { value: "AB\nC!2D", selectionStart: 6, selectionEnd: 6 } });
  await act(async () => {});
  expect(field.value).toBe("AB\nC2D");
  expect([field.selectionStart, field.selectionEnd]).toEqual([5, 5]);
});

it("leaves the new composition selection alone after a rejected edit", async () => {
  render(<Textarea value={"AB\nCD"} />);
  const field = screen.getByRole("textbox") as HTMLTextAreaElement;
  fireEvent.input(field, { target: { value: "AB!\nCD", selectionStart: 2, selectionEnd: 2 } });
  fireEvent.compositionStart(field);
  fireEvent.input(field, { target: { value: "AB\n中文CD" }, isComposing: true });
  field.setSelectionRange(3, 5, "forward");
  await act(async () => {});
  expect([field.value, field.selectionStart, field.selectionEnd]).toEqual(["AB\n中文CD", 3, 5]);
});

it("keeps an IME Escape inside the editor and discards the draft on a subsequent Escape", async () => {
  const outer = vi.fn(), changed = vi.fn();
  render(<div onKeyDown={outer}><Textarea editMode="click" defaultOpen defaultValue="A" onChange={changed} /></div>);
  const field = screen.getByRole("textbox");
  fireEvent.change(field, { target: { value: "uncommitted" } });
  fireEvent.keyDown(field, { key: "Escape", keyCode: 229 });
  expect(screen.getByRole("dialog")).toBeTruthy();
  fireEvent.keyDown(field, { key: "Escape" });
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(outer).not.toHaveBeenCalled();
  expect(changed).not.toHaveBeenCalled();
});

it.each(["ctrlKey", "metaKey"])("commits multiline edits using %s and preserves the source through an async guard", async modifier => {
  const change = vi.fn(), commit = vi.fn();
  let allow = false;
  render(<Textarea editMode="click" defaultValue="A" defaultOpen onChange={change} onCommit={commit}
    onKeyDown={e => { if (!allow) e.preventDefault(); }} beforeCommit={async () => true} />);
  const field = screen.getByRole("textbox");
  fireEvent.change(field, { target: { value: "A\nB" } });
  fireEvent.keyDown(field, { key: "Enter", [modifier]: true });
  allow = true;
  fireEvent.keyDown(field, { key: "Enter", keyCode: 229, [modifier]: true });
  fireEvent.keyDown(field, { key: "Enter" });
  expect(change).not.toHaveBeenCalled();
  expect(screen.getByRole("dialog")).toBeTruthy();
  fireEvent.keyDown(field, { key: "Enter", [modifier]: true });
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  expect(change).toHaveBeenCalledTimes(1);
  expect(change.mock.calls[0][0]).toBe("A\nB");
  expect(change.mock.calls[0][1].type).toBe("keydown");
  expect(change.mock.calls[0][1].target).toBe(field);
  expect(commit.mock.calls[0]).toEqual(change.mock.calls[0]);
});

it("protects native editing and autofill while forwarding textarea metadata from JavaScript callers", () => {
  const paste = vi.fn(), composition = vi.fn(), topInput = vi.fn(), change = vi.fn();
  render(<Textarea rows={3} defaultValue="AB" maxLength={4} name="notes" cols={24} wrap="hard"
    autoComplete="street-address" onPaste={paste} onCompositionUpdate={composition} onInput={topInput} onChange={change} />);
  const field = screen.getByRole("textbox") as HTMLTextAreaElement;
  expect([field.value, field.rows, field.disabled, field.readOnly]).toEqual(["AB", 3, false, false]);
  expect([field.name, field.cols, field.wrap, field.autocomplete]).toEqual(["notes", 24, "hard", "off"]);
  expect(field.hasAttribute("enterkeyhint")).toBe(false);
  expect(field).not.toBe(document.activeElement);
  fireEvent.paste(field);
  fireEvent.compositionUpdate(field);
  fireEvent.input(field, { target: { value: "ABCDE" } });
  expect(paste).toHaveBeenCalledTimes(1);
  expect(composition).toHaveBeenCalledTimes(1);
  expect(topInput).toHaveBeenCalledTimes(1);
  expect(change.mock.calls[0][0]).toBe("ABCD");
});

it.each([Input, Textarea])("falls back to unrestricted editing for malformed length settings", Control => {
  const { rerender } = render(<Control showWordLimit />);
  const field = screen.getByRole("textbox");
  for (const [index, invalid] of [null, -1, Infinity, NaN, "2", [], { length: -2 }, { length: 2, errorOnly: "false" }].entries()) {
    rerender(<Control maxLength={invalid as number} showWordLimit />);
    const text = "unrestricted" + index;
    fireEvent.change(field, { target: { value: text } });
    expect((field as HTMLInputElement | HTMLTextAreaElement).value).toBe(text);
    expect(field.hasAttribute("aria-invalid")).toBe(false);
    expect(screen.queryByText(/\/\d+$/)).toBeNull();
  }
  rerender(<Control maxLength={{ length: 2, errorOnly: true }} showWordLimit />);
  expect(field.getAttribute("aria-invalid")).toBe("true");
  fireEvent.change(field, { target: { value: "ok" } });
  expect(field.hasAttribute("aria-invalid")).toBe(false);
  expect(screen.getByText("2/2")).toBeTruthy();
});

it("applies independent field and group defaults, with explicit overrides and reset", () => {
  Input.Group.setPropsDefaults({ disabled: true });
  Input.setPropsDefaults({ maxLength: 2 });
  Input.Password.setPropsDefaults({ defaultVisibility: true });
  Textarea.setPropsDefaults({ rows: 5 });
  try {
    const { getByLabelText } = render(<Input.Group>
      <Input aria-label="Code" disabled={false} />
      <Input.Password aria-label="Password" />
      <Textarea aria-label="Default rows" />
      <Textarea aria-label="Explicit rows" rows={3} />
    </Input.Group>);
    const field = getByLabelText("Code") as HTMLInputElement;
    fireEvent.input(field, { target: { value: "123" } });
    expect(field.value).toBe("12");
    expect(field.disabled).toBe(false);
    const password = getByLabelText("Password") as HTMLInputElement;
    expect([password.type, password.disabled]).toEqual(["text", true]);
    expect((getByLabelText("Default rows") as HTMLTextAreaElement).rows).toBe(5);
    expect((getByLabelText("Explicit rows") as HTMLTextAreaElement).rows).toBe(3);
  } finally {
    Input.Group.setPropsDefaults({ disabled: undefined });
    Input.setPropsDefaults({ maxLength: undefined });
    Input.Password.setPropsDefaults({ defaultVisibility: undefined });
    Textarea.setPropsDefaults({ rows: undefined });
  }
  const view = render(<Input.Group><Input aria-label="Reset" /></Input.Group>);
  const field = view.getByLabelText("Reset") as HTMLInputElement;
  fireEvent.input(field, { target: { value: "123" } });
  expect([field.disabled, field.value]).toEqual([false, "123"]);
});

it("resets text controls through the current external form after its owner is replaced", async () => {
  const change = vi.fn();
  const fields = <>
    <Input form="parcel-form" aria-label="Recipient" defaultValue="First" onChange={change} />
    <Textarea form="parcel-form" aria-label="Notes" defaultValue="Initial" onChange={change} />
  </>;
  const view = render(<>{fields}{null}</>);
  view.rerender(<>{fields}<form id="parcel-form" key="original" /></>);
  const original = document.getElementById("parcel-form") as HTMLFormElement;
  const inputs = screen.getAllByRole("textbox") as (HTMLInputElement | HTMLTextAreaElement)[];
  inputs.forEach(input => fireEvent.change(input, { target: { value: "Draft" } }));
  view.rerender(<>{fields}<form id="parcel-form" key="replacement" /></>);
  const replacement = document.getElementById("parcel-form") as HTMLFormElement;
  expect(replacement).not.toBe(original);
  expect(inputs.every(input => input.isConnected && input.form === replacement)).toBe(true);
  change.mockClear();
  await act(async () => original.reset());
  expect(inputs.map(input => input.value)).toEqual(["Draft", "Draft"]);
  await act(async () => replacement.reset());
  expect(inputs.map(input => input.value)).toEqual(["First", "Initial"]);
  expect(change).not.toHaveBeenCalled();
});

it("discards a queued reset when the field acquires another owner", async () => {
  render(<>
    <form id="first-parcel" />
    <form id="second-parcel" />
    <Input form="first-parcel" defaultValue="Initial" />
  </>);
  const input = screen.getByRole("textbox") as HTMLInputElement;
  fireEvent.change(input, { target: { value: "Draft" } });
  await act(async () => {
    input.form!.reset();
    input.setAttribute("form", "second-parcel");
  });
  expect(input.value).toBe("Draft");
  await act(async () => input.form!.reset());
  expect(input.value).toBe("Initial");
});

it("continues to reset fields inside a detached form", async () => {
  const view = render(<form><Textarea defaultValue="Initial" /></form>);
  const field = screen.getByRole("textbox") as HTMLTextAreaElement;
  fireEvent.change(field, { target: { value: "Draft" } });
  view.container.remove();
  await act(async () => field.form!.reset());
  expect(field.value).toBe("Initial");
});

it.each([Input, Textarea])("preserves explicit aria-invalid and updates default aria-invalid on danger status", Field => {
  const view = render(<Field aria-invalid={false} />);
  const control = view.getByRole("textbox");
  expect(control.getAttribute("aria-invalid")).toBe("false");
  view.rerender(<Field aria-invalid="spelling" status="danger" />);
  expect(control.getAttribute("aria-invalid")).toBe("spelling");
  view.rerender(<Field status="danger" />);
  expect(control.getAttribute("aria-invalid")).toBe("true");
  view.rerender(<Field aria-invalid="spelling" />);
  expect(control.getAttribute("aria-invalid")).toBe("spelling");
});

it.each([Input, Textarea])("resets a composing field using the current empty-value policy", async Field => {
  const change = vi.fn(), commit = vi.fn();
  const draw = (emptyValues: string[], readPretty = false) => <form>
    <Field defaultValue="unset" emptyValues={emptyValues} readPretty={readPretty}
      renderRead={value => <span>raw={value}</span>} onChange={change} onCommit={commit} />
  </form>;
  const view = render(draw([]));
  const input = screen.getByRole<HTMLInputElement | HTMLTextAreaElement>("textbox");
  expect(input.value).toBe("unset");
  view.rerender(draw(["unset"]));
  fireEvent.focus(input);
  fireEvent.compositionStart(input);
  fireEvent.input(input, {target: {value: "draft"}, isComposing: true});
  await act(async () => input.form!.reset());
  expect(input.value).toBe("");
  fireEvent.compositionEnd(input);
  fireEvent.blur(input);
  expect(change).not.toHaveBeenCalled();
  expect(commit).not.toHaveBeenCalled();
  view.rerender(draw(["unset"], true));
  expect(view.getByText("raw=unset")).toBeTruthy();
});

it("locks the editor body including custom suffix actions while validating a multiline draft", async () => {
  let finish!: (allow: boolean) => void;
  const update = vi.fn();
  const changed = vi.fn();
  render(<Textarea defaultOpen editMode="click" defaultValue="Original" onValueChange={update} onChange={changed}
    beforeCommit={() => new Promise<boolean>(resolve => { finish = resolve; })}
    suffix={<button type="button">Insert note</button>} />);
  const field = screen.getByRole("textbox") as HTMLTextAreaElement;
  const suffix = screen.getByRole("button", {name: "Insert note"});
  const panel = screen.getByRole("dialog");
  const confirm = screen.getByRole("button", {name: "确定"});
  fireEvent.change(field, {target: {value: "First\nSecond"}});
  fireEvent.keyDown(field, {key: "Enter", ctrlKey: true});
  expect(panel.getAttribute("aria-busy")).toBe("true");
  expect(field.disabled).toBe(true);
  expect(confirm.getAttribute("aria-busy")).toBe("true");
  expect(confirm.querySelector(".c-button__loading")).toBeTruthy();
  const body = suffix.closest("[inert]");
  expect(body?.contains(field)).toBe(true);
  expect(body).not.toBe(panel);
  await act(async () => { finish(false); });
  expect(suffix.closest("[inert]")).toBeNull();
  expect(field.value).toBe("First\nSecond");
  expect(field.disabled).toBe(false);
  expect(confirm.getAttribute("aria-busy")).not.toBe("true");
  expect(confirm.querySelector(".c-button__loading")).toBeNull();
  expect(update).not.toHaveBeenCalled();
  expect(changed).not.toHaveBeenCalled();
  fireEvent.keyDown(field, {key: "Enter", ctrlKey: true});
  await act(async () => { finish(true); });
  expect(changed.mock.calls.map(call => call[0])).toEqual(["First\nSecond"]);
  expect(update).toHaveBeenCalledOnce();
  expect(update).toHaveBeenCalledBefore(changed);
});

it("clears the editor draft to its configured empty value and preserves focus", async () => {
  const user = userEvent.setup();
  const change = vi.fn();
  render(<Textarea editMode="click" aria-label="Notes" value="Saved" clearable
    emptyValue={null} onChange={change} />);
  const open = () => user.click(screen.getByRole("button", {name: "Notes"}));
  const clear = () => user.click(screen.getByText("清空", {selector: ".c-button__content"}));
  await open();
  const field = screen.getByRole("textbox") as HTMLTextAreaElement;
  await user.click(field);
  await clear();
  expect(document.activeElement).toBe(field);
  expect(field.value).toBe("");
  expect(change).not.toHaveBeenCalled();
  await user.keyboard("{Escape}");
  await open();
  expect(screen.getByRole<HTMLTextAreaElement>("textbox").value).toBe("Saved");
  await clear();
  await user.click(screen.getByRole("button", {name: "确定"}));
  expect(change.mock.calls.map(call => call[0])).toEqual([null]);
});

it("uses defaultValue for footer clear when no emptyValue is configured", () => {
  const change = vi.fn();
  render(<Textarea editMode="click" defaultOpen value="Saved" defaultValue="Template" clearable onChange={change} />);
  fireEvent.click(screen.getByText("清空", {selector: ".c-button__content"}));
  expect(screen.getByRole<HTMLTextAreaElement>("textbox").value).toBe("Template");
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", {name: "确定"}));
  expect(change.mock.calls.map(call => call[0])).toEqual(["Template"]);
});

it("keeps the deferred editor, reference and textarea named as the form or field label changes", () => {
  const draw = (label: string, props: React.ComponentProps<typeof Textarea> = {}) => (
    <Form><span id="notes-caption">Delivery notes</span>
      <Form.Item label={label}><Textarea editMode="click" placeholder="Enter details" {...props}/></Form.Item>
    </Form>
  );
  const view = render(draw("Instructions"));
  const trigger = screen.getByRole("button", { name: "Instructions" });
  fireEvent.click(trigger);
  const panel = screen.getByRole("dialog", { name: "Instructions" });
  const field = screen.getByRole("textbox", { name: "Instructions" });
  function check(name: string) {
    expect(screen.getByRole("dialog", { name })).toBe(panel);
    expect(screen.getByRole("textbox", { name })).toBe(field);
    expect(screen.getByRole("button", { name })).toBe(trigger);
  }
  view.rerender(draw("Remarks"));
  check("Remarks");
  view.rerender(draw("Remarks", { "aria-label": "Special requests" }));
  check("Special requests");
  view.rerender(draw("Remarks", { ariaLabel: "Customer notes", "aria-label": "Special requests" }));
  check("Customer notes");
  view.rerender(draw("Remarks", { ariaLabel: "Customer notes", "aria-labelledby": "notes-caption" }));
  check("Delivery notes");
  view.rerender(draw("Remarks"));
  check("Remarks");
});

it.each([Input, Textarea])("renders configured Loading feedback after the read value and removes it when settled", Field => {
  try {
    Loading.setPropsDefaults({ type: "wave", size: "xl", tip: "Checking notes" });
    const props = { readPretty: true, defaultValue: "Saved notes", renderRead: () => <strong>Published notes</strong> };
    const view = render(<Field {...props} loading/>);
    const text = screen.getByText("Published notes");
    const status = screen.getByRole("status");
    expect(text.parentElement?.getAttribute("aria-busy")).toBe("true");
    expect(text.nextElementSibling?.contains(status)).toBe(true);
    expect(status.querySelector(".c-loading__wave--sm")).toBeTruthy();
    expect(status.textContent).toBe("Checking notes");
    view.rerender(<Field {...props} aria-busy={false}/>);
    expect(screen.queryByRole("status")).toBeNull();
    expect(screen.getByText("Published notes")).toBe(text);
    expect(text.parentElement?.getAttribute("aria-busy")).toBe("false");
  } finally {
    Loading.setPropsDefaults({ type: undefined, size: undefined, tip: undefined });
  }
});

it.each([Input, Textarea])("distinguishes external loading from a pending deferred save and restores a refused draft", async Field => {
  let settle!: (allowed: boolean) => void;
  const beforeCommit = () => new Promise<boolean>(resolve => { settle = resolve; });
  const props = { defaultValue: "Saved", ariaLabel: "Notes", editMode: "click" as const, beforeCommit };
  const view = render(<Field {...props} loading/>);
  const trigger = screen.getByRole("button", {name: "Notes"});
  const feedback = () => trigger.nextElementSibling?.classList.contains("c-pending-feedback");
  expect(feedback()).toBe(true);
  expect(trigger.tagName).toBe("DIV");
  expect(trigger.getAttribute("aria-disabled")).toBeNull();
  fireEvent.click(trigger);
  const field = screen.getByRole("textbox", {name: "Notes"}) as HTMLTextAreaElement | HTMLInputElement;
  expect(field.disabled).toBe(false);
  view.rerender(<Field {...props}/>);
  expect(feedback()).toBe(false);
  fireEvent.change(field, {target: {value: "Edited"}});
  fireEvent.click(screen.getByRole("button", {name: "确定"}));
  expect(feedback()).toBe(true);
  expect(trigger.getAttribute("aria-disabled")).toBe("true");
  expect(field.disabled).toBe(true);
  expect(field.getAttribute("aria-busy")).toBe("true");
  await act(async () => settle(false));
  expect(feedback()).toBe(false);
  expect(trigger.getAttribute("aria-disabled")).toBeNull();
  expect(field.disabled).toBe(false);
  expect(field.value).toBe("Edited");
  expect(field.getAttribute("aria-busy")).not.toBe("true");
});


it("delivers capture and bubble clicks on the field and preserves native focus ownership", async () => {
  const calls: Array<[string, HTMLElement, EventTarget]> = [];
  const field = (readPretty = false) => <Textarea value="Notes" readPretty={readPretty} clearable
    prefix={<span>Prefix</span>} suffix={<button>Action</button>}
    onClickCapture={event => calls.push(["capture", event.currentTarget, event.target])}
    onClick={event => calls.push(["bubble", event.currentTarget, event.target])} />;
  const user = userEvent.setup();
  const view = render(field());
  const root = view.container.firstElementChild;
  const prefix = screen.getByText("Prefix");
  await user.click(prefix);
  expect(document.activeElement).toBe(screen.getByRole("textbox"));
  expect(calls.splice(0)).toEqual([["capture", root, prefix], ["bubble", root, prefix]]);
  const action = screen.getByRole("button", { name: "Action" });
  await user.click(action);
  expect(document.activeElement).toBe(action);
  expect(calls.splice(0)).toEqual([["capture", root, action], ["bubble", root, action]]);
  const clear = screen.getByRole("button", { name: "清空" });
  await user.click(clear);
  expect(calls.splice(0)).toEqual([["capture", root, clear]]);
  view.rerender(field(true));
  const read = screen.getByText("Notes");
  await user.click(read);
  expect(calls).toEqual([["capture", read, read], ["bubble", read, read]]);
});

it.each([false, true])("delivers clicks once to the reference or the editor (portal: %s)", external => {
  const clicked = vi.fn();
  render(<Textarea editMode="click" aria-label="Notes" popupContainer={external ? document.body : false}
    prefix={<span>Draft prefix</span>} onClick={event => clicked(event.currentTarget, event.target)} />);
  const trigger = screen.getByRole("button", { name: "Notes" });
  fireEvent.click(trigger);
  expect(clicked).toHaveBeenCalledExactlyOnceWith(trigger, trigger);
  const prefix = screen.getByText("Draft prefix");
  fireEvent.click(prefix);
  expect(clicked).toHaveBeenCalledTimes(2);
  expect(clicked.mock.calls[1][0]).toBe(screen.getByRole("textbox").closest(".c-textarea"));
  expect(clicked.mock.calls[1][1]).toBe(prefix);
});

it.each([false, true])("keeps externally mounted slot actions outside field clicks, including disabled=%s", disabled => {
  const capture = vi.fn(), bubble = vi.fn(), action = vi.fn();
  const suffix = <><button onClick={action}>Inside</button>
    {createPortal(<button onClick={action}>Outside</button>, document.body)}</>;
  render(<Textarea disabled={disabled} suffix={suffix} onClick={bubble} onClickCapture={capture} />);
  fireEvent.click(screen.getByRole("button", {name:"Outside"}));
  expect(action).toHaveBeenCalledTimes(1);
  expect(capture).not.toHaveBeenCalled();
  expect(bubble).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", {name:"Inside"}));
  expect(action).toHaveBeenCalledTimes(2);
  expect(capture).toHaveBeenCalledTimes(1);
  expect(bubble).toHaveBeenCalledTimes(1);
});

it("opens the group editor through its handle and selects the entire multiline value", () => {
  const instance = createRef<TextareaHandle>(), native = createRef<HTMLTextAreaElement>();
  const change = vi.fn();
  const tree = (readOnly: boolean) => <Input.Group readOnly={readOnly}><Textarea
    defaultValue={"A\nB"} editMode="click" ref={native} instanceRef={instance} onChange={change} /></Input.Group>;
  const view = render(tree(true));
  const { focus, select, blur } = instance.current!;
  act(() => focus());
  expect(native.current).toBeNull();
  view.rerender(tree(false));
  act(() => select());
  const field = screen.getByRole("textbox") as HTMLTextAreaElement;
  expect(instance.current?.textareaRef).toBe(field);
  expect(native.current).toBe(field);
  expect([field.selectionStart, field.selectionEnd]).toEqual([0, 3]);
  act(() => blur());
  expect(document.activeElement).not.toBe(field);
  act(() => focus());
  expect(document.activeElement).toBe(field);
  view.rerender(tree(true));
  expect(native.current).toBeNull();
  expect(instance.current?.textareaRef).toBeNull();
  expect(change).not.toHaveBeenCalled();
  view.unmount();
  expect(instance.current).toBeNull();
});

it.each([Input, Textarea])("discards incoming text from a composition cancelled by native reset", async Field => {
  const change = vi.fn(), commit = vi.fn();
  render(<form><Field defaultValue="Initial" onChange={change} onCommit={commit} /></form>);
  const field = screen.getByRole<HTMLInputElement | HTMLTextAreaElement>("textbox");
  fireEvent.focus(field);
  fireEvent.compositionStart(field);
  fireEvent.input(field, { target: { value: "候选" }, isComposing: true });
  await act(async () => field.form!.reset());
  expect(field.value).toBe("Initial");

  fireEvent.input(field, { target: { value: "过期" }, isComposing: true });
  expect(field.value).toBe("Initial");
  fireEvent.compositionEnd(field, { target: { value: "过期" }, data: "过期" });
  expect(field.value).toBe("Initial");
  fireEvent.input(field, { target: { value: "过期" }, isComposing: false, inputType: "insertCompositionText" });
  expect(field.value).toBe("Initial");
  expect(change).not.toHaveBeenCalled();
  expect(commit).not.toHaveBeenCalled();

  fireEvent.compositionStart(field);
  fireEvent.input(field, { target: { value: "重新输入" }, isComposing: true });
  fireEvent.compositionEnd(field, { target: { value: "重新输入" }, data: "重新输入" });
  fireEvent.blur(field);
  expect(field.value).toBe("重新输入");
  expect(change.mock.calls.map(([value]) => value)).toEqual(["重新输入"]);
  expect(commit.mock.calls.map(([value]) => value)).toEqual(["重新输入"]);
});

it.each([false, true])("ignores text events queued after cancelling the editor (controlled: %s)", async controlled => {
  const typed = vi.fn();
  const pasted = vi.fn();
  const keydown = vi.fn();
  const compositionStart = vi.fn();
  const compositionEnd = vi.fn();
  const slice = vi.fn((value: string, limit: number) => value.slice(0, limit));
  const changed = vi.fn();
  const requested = vi.fn();
  render(<Textarea aria-label="Delivery note" editMode="click" defaultOpen
    open={controlled ? true : undefined} defaultValue="seed" maxLength={4} wordSlice={slice}
    onInput={typed} onPaste={pasted} onKeyDown={keydown} onOpenChange={requested}
    onCompositionStart={compositionStart} onCompositionEnd={compositionEnd} onValueChange={changed} />);
  const input = screen.getByRole<HTMLTextAreaElement>("textbox");
  await act(async () => {
    fireEvent.keyDown(input, { key: "Escape" });
    keydown.mockClear();
    fireEvent.paste(input, { clipboardData: { getData: () => "obsolete" } });
    fireEvent.input(input, { target: { value: "obsolete" } });
    fireEvent.keyDown(input, { key: "Enter", ctrlKey: true });
    fireEvent.compositionStart(input);
    fireEvent.compositionEnd(input, { data: "旧" });
  });
  expect(requested.mock.calls).toEqual([[false]]);
  for (const effect of [typed, pasted, keydown, compositionStart, compositionEnd, slice, changed]) {
    expect(effect).not.toHaveBeenCalled();
  }
  if (!controlled) fireEvent.click(screen.getByRole("button", { name: "Delivery note" }));
  const next = screen.getByRole<HTMLTextAreaElement>("textbox");
  expect(next.value).toBe("seed");
  fireEvent.paste(next, { clipboardData: { getData: () => "新" } });
  fireEvent.compositionStart(next);
  fireEvent.input(next, { target: { value: "新" }, isComposing: true });
  fireEvent.compositionEnd(next, { data: "新" });
  expect(next.value).toBe("新");
  expect(pasted).toHaveBeenCalledOnce();
  expect(typed).toHaveBeenCalledOnce();
  expect(compositionStart).toHaveBeenCalledOnce();
  expect(compositionEnd).toHaveBeenCalledOnce();
  expect(changed).not.toHaveBeenCalled();
  fireEvent.keyDown(next, { key: "Enter" });
  expect(keydown).toHaveBeenCalledOnce();
  expect(changed).not.toHaveBeenCalled();
  fireEvent.keyDown(next, { key: "Enter", ctrlKey: true });
  expect(changed).toHaveBeenCalledExactlyOnceWith("新");
});

it("discards an active composition when the owner keeps the cancelled editor open", async () => {
  const ended = vi.fn();
  const changed = vi.fn();
  const requested = vi.fn();
  render(<Textarea aria-label="Delivery note" editMode="click" open defaultValue="seed"
    onOpenChange={requested} onCompositionEnd={ended} onValueChange={changed} />);
  const old = screen.getByRole<HTMLTextAreaElement>("textbox");
  old.focus();
  fireEvent.compositionStart(old);
  fireEvent.input(old, { target: { value: "未" }, isComposing: true });
  expect(old.value).toBe("未");
  await act(async () => { fireEvent.click(screen.getByRole("button", { name: "取消" })); });
  expect(requested).toHaveBeenCalledExactlyOnceWith(false);
  const next = screen.getByRole<HTMLTextAreaElement>("textbox");
  expect(next).not.toBe(old);
  expect(next.value).toBe("seed");
  expect(document.activeElement).toBe(next);
  fireEvent.compositionEnd(old, { data: "未完成" });
  expect(ended).not.toHaveBeenCalled();
  fireEvent.input(next, { target: { value: "new" } });
  fireEvent.click(screen.getByRole("button", { name: "确定" }));
  expect(changed).toHaveBeenCalledExactlyOnceWith("new");
});

it("preserves component BEM host roots on div references and respects click vs dblclick label activation", async () => {
  const user = userEvent.setup();
  const view = render(
    <Form>
      <Form.Item label="Click notes">
        <Textarea editMode="click" defaultValue="Hello world" />
      </Form.Item>
      <Form.Item label="Double notes">
        <Textarea editMode="dblclick" defaultValue="Double word" />
      </Form.Item>
      <Form.Item label="Enable alerts">
        <Switch editMode="click" defaultChecked />
      </Form.Item>
    </Form>
  );
  const clickTrigger = screen.getByRole("button", { name: "Click notes" });
  expect(clickTrigger.tagName).toBe("DIV");
  expect(clickTrigger.closest(".c-textarea")?.className).toContain("c-textarea--click");
  expect(clickTrigger.closest(".c-textarea")?.className).toContain("c-field-presentation-host");

  const switchTrigger = screen.getByRole("button", { name: "Enable alerts" });
  expect(switchTrigger.tagName).toBe("DIV");
  expect(switchTrigger.closest(".c-switch")?.className).toContain("c-switch--click");
  expect(switchTrigger.closest(".c-switch")?.className).toContain("c-field-presentation-host");

  await user.click(view.getByText("Click notes"));
  await waitFor(() => expect(screen.getByRole("dialog", { name: "Click notes" })).toBeTruthy());
  fireEvent.keyDown(screen.getByRole("textbox", { name: "Click notes" }), { key: "Escape" });

  const dblTrigger = screen.getByRole("button", { name: "Double notes" });
  expect(dblTrigger.closest(".c-textarea")?.className).toContain("c-textarea--dblclick");
  await user.click(view.getByText("Double notes"));
  await waitFor(() => expect(document.activeElement).toBe(dblTrigger));
  expect(screen.queryByRole("dialog", { name: "Double notes" })).toBeNull();

  const selection = window.getSelection();
  const range = document.createRange();
  range.selectNodeContents(dblTrigger);
  selection?.removeAllRanges();
  selection?.addRange(range);
  expect(selection?.isCollapsed).toBe(false);

  fireEvent.dblClick(dblTrigger);
  expect(screen.getByRole("dialog", { name: "Double notes" })).toBeTruthy();
  expect(window.getSelection()?.isCollapsed).toBe(true);
});
