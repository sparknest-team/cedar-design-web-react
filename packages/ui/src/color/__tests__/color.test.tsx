import { createRef } from "react";
import { Form, type FormInstance } from "../../form";
import { act, cleanup, fireEvent, render, waitFor, within } from "@testing-library/react";
import { afterEach, onTestFinished, expect, it, vi } from "vitest";
import { FormFieldContext } from "../../form/context";
import { InputGroup } from "../../input";
import Color, { colorProps } from "../index";

afterEach(cleanup);
it("inherits disabled and readonly independently and allows explicit false", () => {
  const view = (disabled: boolean, readOnly: boolean) => <FormFieldContext.Provider value={{disabled, readOnly}}>
    <Color aria-label="Inherited" /><Color aria-label="Override" disabled={false} readOnly={false} />
  </FormFieldContext.Provider>;
  const { getByRole, rerender } = render(view(true, false));
  const inherited = getByRole("button", {name:"Inherited"}) as HTMLButtonElement;
  const override = getByRole("button", {name:"Override"}) as HTMLButtonElement;
  expect(inherited.disabled).toBe(true);
  expect(override.disabled).toBe(false);
  rerender(view(false, true));
  expect(inherited.disabled).toBe(true);
  expect(override.disabled).toBe(false);
  expect(colorProps.size.validator("md")).toBe(true);
  expect(colorProps.size.validator("bad")).toBe(false);
});
it("renders empty and customized read values", () => {
  const { container, rerender } = render(<Color readPretty emptyText="Unassigned" />);
  expect(container.textContent).toBe("Unassigned");
  rerender(<Color readPretty value="#123456" renderRead={v => "Accent " + v} />);
  expect(container.textContent).toBe("Accent #123456");
});
it("edits the inline picker as a draft and publishes only on confirmation", async () => {
  const change = vi.fn();
  Color.setPropsDefaults({editMode:"click",defaultValue:"#FFFFFF",showPreset:true,presetColors:["#00FF00"]});
  onTestFinished(() => Color.setPropsDefaults({editMode:undefined,defaultValue:undefined,showPreset:undefined,presetColors:undefined}));
  const { getByRole } = render(<Color aria-label="Brand" onChange={change} popupContainer={false} />);
  const open = () => fireEvent.click(getByRole("button", {name:"Brand"}));
  const select = () => fireEvent.click(getByRole("button", {name:"Select color #00FF00"}));
  open(); select();
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(getByRole("button", {name:"取消"}));
  open(); select();
  fireEvent.click(getByRole("button", {name:"确定"}));
  await waitFor(() => expect(change).toHaveBeenCalledWith("#00FF00"));
  expect(change).toHaveBeenCalledTimes(1);
});

it.each([
  { name: "default", defaultValue: "#112233", expected: "#112233" },
  { name: "omitted default", expected: undefined },
  { name: "explicit null", emptyValue: null, expected: null },
  { name: "factory", emptyValue: () => "#000000", expected: "#000000" },
])("resolves the $name clear value only when its draft is accepted", async ({defaultValue, emptyValue, expected}) => {
  const update = vi.fn(), change = vi.fn();
  const guard = vi.fn().mockReturnValueOnce(false).mockReturnValueOnce(true);
  const { getByRole } = render(<Color aria-label="Accent" editMode="click" value="#FFFFFF" clearable
    defaultValue={defaultValue} emptyValue={emptyValue} onValueChange={update} onChange={change} beforeCommit={guard} />);
  fireEvent.click(getByRole("button", {name:"Accent"}));
  fireEvent.click(getByRole("button", {name:"清空"}));
  const confirm = getByRole("button", {name:"确定"}) as HTMLButtonElement;
  fireEvent.click(confirm);
  await waitFor(() => expect(confirm.disabled).toBe(false));
  expect(update).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
  expect(guard.mock.calls[0][0]).toEqual({value:expected, previousValue:"#FFFFFF"});
  fireEvent.click(confirm);
  await waitFor(() => expect(change).toHaveBeenCalledWith(expected));
  expect(change).toHaveBeenCalledTimes(1);
  expect(update.mock.calls).toEqual([[expected]]);
  expect(update).toHaveBeenCalledBefore(change);
});

it("aborts a pending clear on an external reset and preserves an explicitly undefined controlled value", async () => {
  const change = vi.fn();
  let finish!: (allowed: boolean) => void;
  let signal!: AbortSignal;
  const view = (value: string | undefined) => <Color aria-label="Accent" value={value} defaultValue="#112233"
    editMode="click" clearable emptyValue={null} emptyText="Unassigned" onChange={change}
    beforeCommit={(_, done, context) => { signal = context.signal; finish = done; }} />;
  const { getByRole, queryByRole, rerender } = render(view("#FFFFFF"));
  fireEvent.click(getByRole("button", {name:"Accent"}));
  fireEvent.click(getByRole("button", {name:"清空"}));
  fireEvent.click(getByRole("button", {name:"确定"}));
  expect(signal.aborted).toBe(false);
  rerender(view(undefined));
  expect(signal.aborted).toBe(true);
  await act(async () => { finish(true); });
  expect(change).not.toHaveBeenCalled();
  expect(queryByRole("dialog")).toBeNull();
  expect(getByRole("button", {name:"Accent"}).textContent).toContain("Unassigned");
});

it("uses the controlled field open state and container for the direct picker", () => {
  const opened = vi.fn(), pickerOpened = vi.fn(), triggerOpened = vi.fn();
  const draw = (open: boolean) => <Color aria-label="Accent" defaultValue="#123456" open={open}
    onOpenChange={opened} popupContainer={false}
    colorPickerProps={{onOpenChange:pickerOpened,triggerProps:{open:true,onOpenChange:triggerOpened}}}/>;
  const {container,getByRole,queryByRole,rerender} = render(draw(false));
  const button = getByRole("button",{name:"Accent"});
  expect(queryByRole("application")).toBeNull();
  fireEvent.click(button);
  expect(opened.mock.calls).toEqual([[true]]);
  expect(pickerOpened.mock.calls).toEqual([[true,"#123456"]]);
  expect(triggerOpened.mock.calls).toEqual([[true]]);
  expect(queryByRole("application")).toBeNull();
  rerender(draw(true));
  expect(container.contains(getByRole("application"))).toBe(true);
  fireEvent.keyDown(document,{key:"Escape"});
  expect(opened.mock.calls).toEqual([[true],[false]]);
  expect(getByRole("application")).toBeTruthy();
  rerender(draw(false));
  expect(queryByRole("application")).toBeNull();
});

it("honors the field defaultOpen and supports closing an uncontrolled direct picker", () => {
  const opened = vi.fn();
  const {getByRole,queryByRole} = render(<Color aria-label="Accent" defaultOpen onOpenChange={opened}/>);
  expect(getByRole("application")).toBeTruthy();
  fireEvent.keyDown(document,{key:"Escape"});
  expect(queryByRole("application")).toBeNull();
  expect(opened.mock.calls).toEqual([[false]]);
});

it.each(["direct","click"] as const)("delivers a %s choice through both field callbacks once", async editMode => {
  const update = vi.fn(), change = vi.fn(), innerUpdate = vi.fn();
  const {getByRole} = render(<Color aria-label="Accent" editMode={editMode} value="#123456"
    showPreset presetColors={["#00FF00"]} onValueChange={update} onChange={change}
    colorPickerProps={{onValueChange:innerUpdate}}/>);
  fireEvent.click(getByRole("button", {name:"Accent"}));
  fireEvent.click(getByRole("button", {name:"Select color #00FF00"}));
  const callsBeforeConfirmation = editMode === "click" ? 0 : 1;
  expect(update).toHaveBeenCalledTimes(callsBeforeConfirmation);
  expect(change).toHaveBeenCalledTimes(callsBeforeConfirmation);
  if (editMode === "click") fireEvent.click(getByRole("button", {name:"确定"}));
  await waitFor(() => expect(change).toHaveBeenCalledWith("#00FF00"));
  expect(update.mock.calls).toEqual([["#00FF00"]]);
  expect(change.mock.calls).toEqual([["#00FF00"]]);
  expect(update).toHaveBeenCalledBefore(change);
  expect(innerUpdate).not.toHaveBeenCalled();
});

it("keeps the color editor group described when its popup crosses DOM roots", async () => {
  const form = createRef<FormInstance>();
  const host = document.body.appendChild(document.createElement("div"));
  const shadow = host.attachShadow({ mode: "closed" });
  const container = shadow.appendChild(document.createElement("div"));
  const popup = document.body.appendChild(document.createElement("div"));
  const hint = popup.appendChild(document.createElement("p"));
  hint.id = "accent-palette-hint";
  const model = { accent: "#113355" };
  const onValueChange = vi.fn();
  const field = (help?: string) => <Form ref={form} model={model}>
    <Form.Item field="accent" label="Accent" help={help}>
      <Color aria-label="Accent" aria-describedby={hint.id} popupContainer={popup} open editMode="click"
        value={model.accent} presetColors={["#00FF00"]} showPreset onValueChange={onValueChange} />
    </Form.Item>
  </Form>;
  const view = render(field("Choose an accent from the brand palette"), { container });
  try {
    const dialog = within(popup).getByRole("dialog", { name: "Accent" });
    const group = within(dialog).getByRole("group", { name: "Accent" });
    const hex = within(group).getByRole("textbox", { name: "十六进制颜色" });
    const description = dialog.getAttribute("aria-describedby")!;
    const feedbackId = description.split(" ")[1];
    expect(document.getElementById(feedbackId)?.textContent).toBe("Choose an accent from the brand palette");
    expect(group.getAttribute("aria-describedby")).toBe(description);
    expect(hex.hasAttribute("aria-describedby")).toBe(false);

    await act(async () => { form.current!.setFields({ accent: { message: "Use a darker accent" } }); });
    expect(group.getAttribute("aria-describedby")).toBe(description);
    expect(document.getElementById(feedbackId)?.textContent).toBe("Use a darker accent");
    await act(async () => { form.current!.clearValidate(); });
    view.rerender(field());
    expect(group.getAttribute("aria-describedby")).toBe(hint.id);
    expect(document.getElementById(feedbackId)).toBeNull();

    fireEvent.click(within(group).getByRole("button", { name: "Select color #00FF00" }));
    expect(onValueChange).not.toHaveBeenCalled();
    await act(async () => { fireEvent.click(within(dialog).getByRole("button", { name: "确定" })); });
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith("#00FF00");
  } finally {
    view.unmount();
    host.remove();
    popup.remove();
  }
});

it("forwards variant and error to ColorPicker and inherits InputGroup variant", () => {
  const view = render(<InputGroup variant="filled">
    <Color aria-label="Inherited" />
    <Color aria-label="Explicit" variant="standard" status="danger" />
  </InputGroup>);
  expect(view.getByRole("button", { name: "Inherited" }).classList.contains("c-color-picker--variant-filled")).toBe(true);
  const explicit = view.getByRole("button", { name: "Explicit" });
  expect(explicit.classList.contains("c-color-picker--variant-standard")).toBe(true);
  expect(explicit.classList.contains("c-color-picker--status-danger")).toBe(true);
});
