import { FieldDecorator } from "../../field-decorator";
import { ConfigProvider } from "../../config-provider";
import { afterEach, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { Form, FormItem } from "../index";
import { Switch } from "../../switch";
import { Input } from "../../input";
import { Slider } from "../../slider";
import { Select } from "../../select";
import { Cascader } from "../../cascader";
import { TreeSelect } from "../../tree-select";
import { Date as DateField } from "../../date";
import { DateRange } from "../../date-range";
import { Time } from "../../time";
import { TimeRange } from "../../time-range";
import { createPortal } from "react-dom";
afterEach(cleanup);

it.each([
  ["Cascader", Cascader], ["TreeSelect", TreeSelect], ["Date", DateField],
  ["DateRange", DateRange], ["Time", Time], ["TimeRange", TimeRange],
] as const)("keeps the %s label association while distinguishing readonly from disabled", (name, Field) => {
  const tree = (readOnly: boolean, disabled: boolean) => <Form readOnly={readOnly} disabled={disabled}>
    <Form.Item label={name} htmlFor="schedule-value">
      <Field id="schedule-value" editMode="click" openTriggerTarget="icon" />
    </Form.Item>
  </Form>;
  const view = render(tree(true, false));
  const label = screen.getByText(name) as HTMLLabelElement;
  expect(label.control?.tagName).toBe("OUTPUT");
  expect(label.control?.getAttribute("aria-readonly")).toBe("true");
  expect(label.control?.getAttribute("aria-disabled")).toBeNull();

  view.rerender(tree(false, true));
  expect(label.control?.tagName).toBe("OUTPUT");
  expect(label.control?.getAttribute("aria-disabled")).toBe("true");
  view.rerender(tree(false, false));
  expect(label.control?.tagName).toBe("BUTTON");
  expect(document.querySelectorAll("#schedule-value")).toHaveLength(1);
});

it.each(["disabled", "readOnly"] as const)("keeps an explicit label attached to the %s icon-trigger Select value", state => {
  const tree = (blocked: boolean) => <Form>
    <Form.Item label="Pickup point" htmlFor="pickup-point" {...{[state]: blocked}}>
      <Select id="pickup-point" value="north" editMode="click" openTriggerTarget="icon"
        options={[{value: "north", label: "North warehouse"}]} />
    </Form.Item>
  </Form>;
  const view = render(tree(true));
  const label = screen.getByText("Pickup point") as HTMLLabelElement;
  const output = screen.getByText("North warehouse");
  expect(label.control).toBe(output);
  expect(output.tagName).toBe("OUTPUT");
  expect(output.getAttribute("role")).toBe("textbox");
  expect(output.getAttribute("aria-readonly")).toBe("true");
  expect(output.getAttribute("aria-disabled")).toBe(state === "disabled" ? "true" : null);
  expect(document.querySelectorAll("#pickup-point")).toHaveLength(1);

  view.rerender(tree(false));
  expect(label.control?.tagName).toBe("BUTTON");
  expect(label.control?.id).toBe("pickup-point");
  expect(document.querySelectorAll("#pickup-point")).toHaveLength(1);
  view.rerender(tree(true));
  expect(label.control).toBe(screen.getByText("North warehouse"));
  expect(document.querySelectorAll("#pickup-point")).toHaveLength(1);
});

it("inherits form settings and lets explicit false override them on an item or field", () => {
  render(<Form disabled readOnly>
    <Form.Item label="Inherited"><Switch /></Form.Item>
    <FormItem label="Local" disabled={false} readOnly={false}><Switch/></FormItem>
    <FormItem label="Input"><Input disabled={false} readOnly={false}/></FormItem>
  </Form>);
  expect(Form.Item).toBe(FormItem);
  const inherited = screen.getByRole("switch", {name:"Inherited"}) as HTMLButtonElement;
  const local = screen.getByRole("switch", {name:"Local"}) as HTMLButtonElement;
  expect(inherited.disabled).toBe(true);
  expect(local.disabled).toBe(false);
  fireEvent.click(local);
  expect(local.getAttribute("aria-checked")).toBe("true");
  const input = screen.getByRole("textbox",{name:"Input"}) as HTMLInputElement;
  expect(input.disabled || input.readOnly).toBe(false);
});

it("reacts to presentation and help changes while preserving a consumer's description", () => {
  const tree = (pretty: boolean, help?: string) => <Form readPretty={pretty} emptyText="Unset" emptyValues={["none"]}>
    <FormItem label="Preference" help={help}><Switch value="none" aria-describedby="custom" /></FormItem>
  </Form>;
  const view = render(tree(false, "Instructions"));
  const button = screen.getByRole("switch",{name:"Preference"});
  const hint = screen.getByText("Instructions");
  expect(button.getAttribute("aria-describedby")).toBe("custom " + hint.id);
  view.rerender(tree(true));
  expect(screen.queryByRole("switch")).toBeNull();
  expect(screen.getByText("Unset").getAttribute("aria-describedby")).toBe("custom");
});

it("labels a group of fields and restores the native label association when one remains", () => {
  const tree = (multiple: boolean) => <Form><FormItem label="Preferences">
    <Switch id="delivery" aria-label="Delivery"/>
    {multiple && <Input aria-label="Notes"/>}
  </FormItem></Form>;
  const view = render(tree(true));
  const label = screen.getByText("Preferences") as HTMLLabelElement;
  expect(screen.getByRole("group", {name:"Preferences"})).toBeTruthy();
  expect(label.htmlFor).toBe("");
  view.rerender(tree(false));
  expect(screen.queryByRole("group")).toBeNull();
  expect(label.htmlFor).toBe("delivery");
});

it("inherits the editing mode and displays the field label on the dialog", () => {
  render(<Form editMode="click"><FormItem label="Notifications"><Switch/></FormItem></Form>);
  fireEvent.click(screen.getByRole("button",{name:"Notifications"}));
  expect(screen.getByRole("dialog", {name:"Notifications"})).toBeTruthy();
  expect(screen.getByRole("switch")).toBeTruthy();
});

it("moves the explicit label association when the target changes", () => {
  const tree = (target: string, pretty = false) => <Form.Item htmlFor={target} readPretty={pretty} label="Delivery">
    <input id="pickup"/><input id="dropoff"/>
  </Form.Item>;
  const view = render(tree("pickup"));
  const label = screen.getByText("Delivery") as HTMLLabelElement;
  expect(label.control?.id).toBe("pickup");
  view.rerender(tree("dropoff"));
  expect(label.control?.id).toBe("dropoff");
  view.rerender(tree("dropoff", true));
  expect(label.control).toBeNull();
});

it("focuses an explicitly targeted ARIA slider and respects cancellation by ancestors", async () => {
  const tree = (cancel: boolean) => <div onClick={e => { if (cancel) e.preventDefault(); }}>
    <Form.Item label="Volume" htmlFor="volume"><div role="slider" id="volume" tabIndex={0}/></Form.Item>
  </div>;
  const view = render(tree(true));
  fireEvent.click(screen.getByText("Volume"));
  await new Promise(resolve => setTimeout(resolve, 0));
  expect(document.activeElement).not.toBe(screen.getByRole("slider"));
  view.rerender(tree(false));
  fireEvent.click(screen.getByText("Volume"));
  await waitFor(() => expect(document.activeElement).toBe(screen.getByRole("slider")));
});

it("activates an explicit slider label only for clicks on its native DOM path", async () => {
  const help = document.createElement("aside");
  document.body.append(help);
  try {
    render(<Form>
      <Input aria-label="Reference number" />
      <Form.Item htmlFor="volume" label={<>
        <span>Volume</span>
        {createPortal(<span>Volume help</span>, help)}
      </>}>
        <Slider id="volume" defaultValue={30} />
      </Form.Item>
    </Form>);
    const reference = screen.getByRole("textbox", { name: "Reference number" });
    const slider = screen.getByRole("slider", { name: "Volume" });
    reference.focus();

    fireEvent.click(screen.getByText("Volume help"));
    await new Promise(resolve => setTimeout(resolve, 0));
    expect(document.activeElement).toBe(reference);

    fireEvent.click(screen.getByText("Volume"));
    await waitFor(() => expect(document.activeElement).toBe(slider));
  } finally {
    help.remove();
  }
});

it("associates a native editor, groups visible fields, and releases only its generated id", async () => {
  const tree = (multiple: boolean, replacement: boolean) => <Form.Item label="Contact">
    <section role="region">{replacement ? <select/> : <input/>}</section>
    <div hidden={!multiple}><textarea aria-label="Notes"/></div>
    <Form.Item label="Nested"><input id="nested"/></Form.Item>
  </Form.Item>;
  const view = render(tree(false, false));
  const label = screen.getByText("Contact") as HTMLLabelElement;
  const first = label.control!;
  expect(first.tagName).toBe("INPUT");
  expect(first.id).toBeTruthy();
  view.rerender(tree(true, false));
  await waitFor(() => expect(screen.getByRole("group", {name:"Contact"})).toBeTruthy());
  expect(label.control).toBeNull();
  expect(first.hasAttribute("id")).toBe(false);
  view.rerender(tree(false, true));
  const replacement = screen.getByRole("combobox");
  await waitFor(() => expect(label.control).toBe(replacement));
  replacement.id = "preferred-contact";
  await waitFor(() => expect(label.htmlFor).toBe("preferred-contact"));
  view.unmount();
  expect(replacement.id).toBe("preferred-contact");
});

it("puts the shared name on the group and restores it to the remaining registered control", async () => {
  const tree = (second: boolean) => <Form.Item label="Preferences">
    <Switch/>{second && <input aria-label="Notes"/>}
  </Form.Item>;
  const view = render(tree(true));
  const button = screen.getByRole("switch");
  expect(screen.getByRole("group", {name:"Preferences"})).toBeTruthy();
  expect(button.hasAttribute("aria-labelledby")).toBe(false);
  view.rerender(tree(false));
  await waitFor(() => expect(screen.getByRole("switch", {name:"Preferences"})).toBe(button));
});

it("associates the native field label when a prefixed decorator has a custom clear button", () => {
  render(<ConfigProvider prefixCls="entry"><Form.Item label="Reference">
    <FieldDecorator value="123" clearable renderClearIcon={({buttonProps}) => <button {...buttonProps}>×</button>}>
      <input defaultValue="123" />
    </FieldDecorator>
  </Form.Item></ConfigProvider>);
  const input = screen.getByRole("textbox", {name: "Reference"});
  const label = screen.getByText("Reference") as HTMLLabelElement;
  expect(label.control).toBe(input);
  expect(screen.getByRole("button").classList.contains("entry-field-decorator__clear-btn")).toBe(true);
  expect(screen.queryByRole("group", {name: "Reference"})).toBeNull();
});
