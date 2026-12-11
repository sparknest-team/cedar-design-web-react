import { renderToString } from "react-dom/server";
import { createRef } from "react";
import { act, cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import ColorPicker, { type ColorPickerInstance } from "../index";
import { ConfigProvider } from "../../config-provider";
import { FormItem } from "../../form";
import { FormFieldContext } from "../../form/context";

afterEach(cleanup);
it.each([false, true])("keeps the latest opacity across batched hue edits (controlled=%s)", controlled => {
  const change = vi.fn();
  const model = controlled ? {value:"#ff0000"} : {defaultValue:"#ff0000"};
  const {container} = render(<ColorPicker {...model} onChange={change} />);
  const alpha = container.querySelector(".c-color-picker-control-bar-alpha")!;
  const hue = container.querySelector(".c-color-picker-control-bar-hue")!;
  act(() => {
    fireEvent.keyDown(alpha, {key:"Home"});
    fireEvent.keyDown(hue, {key:"ArrowRight"});
  });
  expect(change.mock.calls).toEqual([["#FF000000"],["#FF0F0000"]]);
  expect(alpha.getAttribute("aria-valuenow")).toBe(controlled ? "100" : "0");
});

it("registers the panel and describes the composite without labeling internal inputs as the field", () => {
  const register = vi.fn();
  const ref = createRef<ColorPickerInstance>();
  const { getByRole, getByLabelText } = render(<FormFieldContext.Provider value={{ register, descriptionId: "field-error" }}>
    <ColorPicker ref={ref} id="brand" aria-label="Brand" aria-describedby="hint" />
  </FormFieldContext.Provider>);
  expect(ref.current).toBe(getByRole("group", { name: "Brand" }));
  expect(ref.current?.getAttribute("aria-describedby")).toBe("hint field-error");
  expect(register.mock.calls).toEqual([["brand"]]);
  expect(getByLabelText("十六进制颜色").getAttribute("aria-describedby")).toBeNull();
});
it("opens from a native button and reports the current value when closed", async () => {
  const open = vi.fn();
  const { getByRole, findByRole } = render(<ColorPicker hideTrigger={false} showText showPreset
    presetColors={["#0000FF"]} defaultValue="#fff" aria-label="Brand" onOpenChange={open} />);
  const trigger = getByRole("button", { name: "Brand" });
  fireEvent.click(trigger);
  expect(open).toHaveBeenLastCalledWith(true, "#FFFFFF");
  fireEvent.click(await findByRole("button", { name: "Select color #0000FF" }));
  expect(trigger.textContent).toBe("#0000FF");
  fireEvent.keyDown(document, { key: "Escape" });
  expect(open).toHaveBeenLastCalledWith(false, "#0000FF");
});

it.each([true, false])("preserves a custom trigger's classes and description with initial open=%s", initial => {
  const view = (open: boolean) => (
    <FormFieldContext.Provider value={{ descriptionId: "error" }}>
      <ColorPicker hideTrigger={false} aria-describedby="hint" triggerProps={{ open, openedClass: "picker-open" }}>
        {({ describedBy }) => <button className="own-trigger" aria-describedby={describedBy}>Choose</button>}
      </ColorPicker>
    </FormFieldContext.Provider>
  );
  const markup = document.createElement("div");
  markup.innerHTML = renderToString(view(initial));
  const serverButton = markup.querySelector(".own-trigger")!;
  expect(serverButton.classList.contains("picker-open")).toBe(initial);
  const { getByRole, rerender } = render(view(initial));
  const button = getByRole("button", { name: "Choose" });
  expect(button.classList.contains("picker-open")).toBe(initial);
  expect(button.getAttribute("aria-describedby")).toBe("hint error");
  rerender(view(!initial));
  expect(button.classList.contains("picker-open")).toBe(!initial);
  expect(button.classList.contains("own-trigger")).toBe(true);
});

it("places native popup attributes on the panel while the custom trigger owns the field label", () => {
  const draw = (panelId: string) => <FormItem label="Brand" htmlFor="choose-brand" help="Choose an approved color.">
    <p id="palette-hint">Select a preset or enter a hex value.</p>
    <ColorPicker hideTrigger={false} id={panelId} className="brand-palette" role="region"
      aria-label="Brand palette" aria-describedby="palette-hint"
      triggerProps={{popupContainer: false, animationName: ""}}>
      {({describedBy}) => <button id="choose-brand" type="button" aria-describedby={describedBy}>Choose brand</button>}
    </ColorPicker>
  </FormItem>;
  const view = render(draw("brand-popup"));
  const trigger = view.getByRole("button", {name: "Brand"});
  const label = view.container.querySelector("label");
  expect(label?.control).toBe(trigger);
  expect(trigger.getAttribute("aria-describedby")).toContain("palette-hint");
  fireEvent.click(trigger);

  const panel = view.getByRole("region", {name: "Brand palette"});
  expect(panel.id).toBe("brand-popup");
  expect(panel.classList.contains("brand-palette")).toBe(true);
  expect(panel.getAttribute("aria-describedby")).toBe("palette-hint");
  expect(view.getByLabelText("十六进制颜色").getAttribute("aria-describedby")).toBeNull();
  expect(view.container.querySelectorAll("#choose-brand")).toHaveLength(1);
  expect(label?.control).toBe(trigger);

  view.rerender(draw("updated-popup"));
  expect(panel.id).toBe("updated-popup");
  view.rerender(draw("choose-brand"));
  expect(view.container.querySelectorAll("#choose-brand")).toHaveLength(1);
  expect(label?.control).toBe(trigger);
});

it("keeps the explicit id unique across trigger and inline modes and updates the accessible name", () => {
  const view = (id: string, inline: boolean, label?: string) => (
    <FormFieldContext.Provider value={{ labelId: "field-label" }}>
      <label id="field-label" htmlFor={id}>Brand</label>
      <ColorPicker id={id} hideTrigger={inline} aria-label={label} triggerProps={{ open: true, popupContainer: false }} />
    </FormFieldContext.Provider>
  );
  const { container, getByRole, rerender } = render(view("brand", false));
  const label = container.querySelector("label")!;
  expect(label.control).toBe(getByRole("button", { name: "Brand 选择颜色" }));
  rerender(view("accent", false, "New accent"));
  expect(label.control).toBe(getByRole("button", { name: "New accent" }));
  expect(container.querySelector("#brand")).toBeNull();
  expect(container.querySelectorAll("#accent")).toHaveLength(1);
  rerender(view("accent", true));
  expect(getByRole("group", { name: "Brand" }).id).toBe("accent");
  expect(container.querySelectorAll("#accent")).toHaveLength(1);
});

it("applies configured picker defaults and allows the caller to override the popup animation", () => {
  const css = document.createElement("style");
  css.textContent = ".slide-dynamic-origin-enter-active, .brand-reveal-enter-active { transition-property: opacity; transition-duration: 0.2s }";
  document.head.append(css);
  ColorPicker.setPropsDefaults({hideTrigger:false,showText:true});
  try {
    const view = render(<ColorPicker defaultValue="#123456" triggerProps={{duration:200}}/>);
    const button = view.getByRole("button");
    expect(button.textContent).toContain("#123456");
    fireEvent.click(button);
    expect(document.querySelector(".slide-dynamic-origin-enter-active")).toBeTruthy();
    view.unmount();
    const custom = render(<ColorPicker triggerProps={{animationName:"brand-reveal",duration:200}}>
      <button>Choose accent</button>
    </ColorPicker>);
    fireEvent.click(custom.getByRole("button", {name:"Choose accent"}));
    expect(document.querySelector(".brand-reveal-enter-active")).toBeTruthy();
    custom.rerender(<ColorPicker hideTrigger/>);
    expect(custom.container.querySelector(".c-color-picker-panel")).toBeTruthy();
  } finally {
    css.remove();
    ColorPicker.setPropsDefaults({hideTrigger:undefined,showText:undefined});
  }
});

it("uses an explicit FormItem label target only for the native trigger", () => {
  const field = (inline: boolean, target?: string) => (
    <FormItem label="Brand" htmlFor={target}>
      <ColorPicker id="brand" hideTrigger={inline} />
    </FormItem>
  );
  const view = render(field(true, "brand"));
  const panel = view.container.querySelector("#brand")!;
  expect(panel.hasAttribute("data-form-composite")).toBe(true);
  expect(panel.getAttribute("aria-labelledby")).toBeNull();
  expect(panel.getAttribute("role")).toBeNull();
  view.rerender(field(true));
  expect(view.getByRole("group", { name: "Brand" })).toBe(panel);
  view.rerender(field(false, "brand"));
  const button = view.getByRole("button", { name: "Brand 选择颜色" });
  expect(view.container.querySelector("label")?.control).toBe(button);
});

it("closes the format menu with Escape before closing the color picker", () => {
  const changed = vi.fn(), opened = vi.fn();
  const {getByRole, queryByRole, getByLabelText} = render(<ColorPicker hideTrigger={false}
    aria-label="Brand" defaultValue="#123456" onChange={changed} onOpenChange={opened}/>);
  fireEvent.click(getByRole("button", {name:"Brand"}));
  const format = getByRole("combobox");
  format.focus();
  fireEvent.keyDown(format, {key:"Enter"});
  expect(getByRole("listbox")).toBeTruthy();
  fireEvent.keyDown(format, {key:"Escape"});
  expect(queryByRole("listbox")).toBeNull();
  expect(getByLabelText("十六进制颜色")).toBeTruthy();
  expect(document.activeElement).toBe(format);
  expect(changed).not.toHaveBeenCalled();
  expect(opened.mock.calls).toEqual([[true,"#123456"]]);
  fireEvent.keyDown(format, {key:"Escape"});
  expect(opened.mock.calls).toEqual([[true,"#123456"],[false,"#123456"]]);
});

it("updates the trigger, portaled controls and format menu with the current class prefix", () => {
  const draw = (prefixCls: string) => <ConfigProvider prefixCls={prefixCls}>
    <ColorPicker aria-label="Brand" hideTrigger={false} defaultValue="#123456"/>
  </ConfigProvider>;
  const {getByRole, getByLabelText, rerender} = render(draw("brand"));
  const trigger = getByRole("button", {name:"Brand"});
  expect(trigger.classList.contains("brand-color-picker")).toBe(true);
  fireEvent.click(trigger);
  fireEvent.keyDown(getByRole("combobox"), {key:"Enter"});
  expect(getByRole("listbox").closest(".brand-color-picker-select-popup")).toBeTruthy();
  expect(getByRole("slider", {name:"色相"}).classList.contains("brand-color-picker-control-bar-hue")).toBe(true);
  rerender(draw("accent"));
  expect(trigger.classList.contains("accent-color-picker")).toBe(true);
  expect(getByRole("application").classList.contains("accent-color-picker-palette")).toBe(true);
  expect(getByRole("listbox").closest(".accent-color-picker-select-popup")).toBeTruthy();
  expect(getByLabelText("十六进制颜色").closest(".accent-color-picker-input-hex")).toBeTruthy();
});

it("emits a controlled color proposal before change and leaves external synchronization silent", () => {
  const update = vi.fn(), change = vi.fn();
  const draw = (value: string) => <ColorPicker value={value} showPreset presetColors={["#00FF00"]}
    onValueChange={update} onChange={change}/>;
  const view = render(draw("#123456"));
  fireEvent.click(view.getByRole("button", {name:"Select color #00FF00"}));
  expect(update.mock.calls).toEqual([["#00FF00"]]);
  expect(change.mock.calls).toEqual([["#00FF00"]]);
  expect(update).toHaveBeenCalledBefore(change);
  expect((view.getByLabelText("十六进制颜色") as HTMLInputElement).value).toBe("123456");
  view.rerender(draw("#00FF00"));
  fireEvent.click(view.getByRole("button", {name:"Select color #00FF00"}));
  expect(update).toHaveBeenCalledTimes(1);
  expect(change).toHaveBeenCalledTimes(1);
});
