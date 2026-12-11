import { createRef, useState } from "react";
import { flushSync } from "react-dom";
import {act,cleanup,fireEvent,render,screen,within} from "@testing-library/react";
import {afterEach,expect,it,vi} from "vitest";
import Cascader, {CascaderPanel,cascaderPanelProps,cascaderProps,type CascaderPanelInstance,type CascaderSlots} from "../index";

afterEach(cleanup);

it("uses the published initial value for each selection mode, preserving explicit null",()=>{
  const cases=[{}, {pathMode:true}, {multiple:true}, {multiple:true,pathMode:true}];
  for(const mode of cases) {
    const renderRead=vi.fn(()=>null);
    const view=render(<Cascader {...mode} readPretty renderRead={renderRead}/>);
    expect(renderRead.mock.lastCall).toEqual([{value:cascaderProps.defaultValue.default(mode),text:"-"}]);
    view.unmount();
  }
  const read=vi.fn(()=>null);
  render(<Cascader value={null} defaultValue="ignored" readPretty renderRead={read}/>);
  expect(read.mock.lastCall).toEqual([{value:null,text:"-"}]);
  expect(cascaderPanelProps.defaultValue.default({multiple:true})).not.toBe(cascaderPanelProps.defaultValue.default({multiple:true}));
});

it("forwards a standalone panel ref to its rendered root and clears it on unmount",()=>{
  const ref=createRef<CascaderPanelInstance>();
  const view=render(<CascaderPanel ref={ref} id="delivery-panel" options={[{value:"port"}]}/>);
  expect(ref.current?.id).toBe("delivery-panel");
  expect(ref.current?.contains(view.getByRole("menuitemradio"))).toBe(true);
  view.unmount();
  expect(ref.current).toBeNull();
});

it("uses the fallback for a former leaf and restores its path label when branch selection is enabled", () => {
  const change = vi.fn();
  const fallback = vi.fn((value: unknown) => ({ value, label: "Archived port" }));
  const path = ["east", "port"];
  const field = (branch: boolean, strict: boolean, allowFallback: boolean, reading: boolean) =>
    <Cascader pathMode editMode="click" defaultValue={path} checkStrictly={strict} readPretty={reading}
      emptyText="No destination" aria-label="Destination" fallbackOption={allowFallback ? fallback : false}
      options={[{value:"east", label:"East", children:[{value:"port", label:"Port",
        children:branch ? [{value:"dock", label:"Dock"}] : undefined}]}]} onChange={change}/>;
  const view = render(field(false, false, true, false));
  expect(view.getByRole("button", {name:"Destination"}).textContent).toBe("East / Port");
  view.rerender(field(true, false, true, true));
  expect(view.getByRole("group", {name:"Destination"}).textContent).toBe("Archived port");
  expect(fallback).toHaveBeenCalledWith(path);
  view.rerender(field(true, false, false, true));
  expect(view.getByText("No destination")).toBeTruthy();
  view.rerender(field(true, true, false, false));
  expect(view.getByRole("button", {name:"Destination"}).textContent).toBe("East / Port");
  expect(change).not.toHaveBeenCalled();
});

it("opens the field at the accepted leaf and allows browsing a different branch without publishing", () => {
  const change = vi.fn();
  const options = [
    {value:"east",label:"East",children:[{value:"port",label:"Port"}]},
    {value:"west",label:"West",children:[{value:"hill",label:"Hill"}]},
  ];
  const view = render(<Cascader editMode="click" defaultValue={["east","port"]} pathMode
    options={options} aria-label="Destination" onChange={change}/>);
  fireEvent.click(view.getByRole("button",{name:"Destination"}));
  expect(view.getByRole("menuitemradio",{name:"Port"}).getAttribute("aria-checked")).toBe("true");
  fireEvent.click(view.getByRole("menuitem",{name:"West"}));
  expect(view.getByRole("menuitemradio",{name:"Hill"})).toBeTruthy();
  expect(view.queryByRole("menuitemradio",{name:"Port"})).toBeNull();
  expect(change).not.toHaveBeenCalled();
});

it.each([true, false])("forwards direct field focus and cancellable keys with filterable=%s", filterable => {
  const onFocus = vi.fn(), onBlur = vi.fn(), onOpenChange = vi.fn(), onValueChange = vi.fn();
  const onKeyDown = vi.fn((event: React.KeyboardEvent<HTMLElement>) => event.preventDefault());
  const view = render(<Cascader aria-label="Destination" filterable={filterable} options={[{value:"port", label:"Port"}]}
    onFocus={onFocus} onBlur={onBlur} onOpenChange={onOpenChange} onKeyDown={onKeyDown} onValueChange={onValueChange}/>);
  const reference = view.getByRole("combobox", {name:"Destination"});
  fireEvent.focusIn(reference);
  fireEvent.keyDown(reference, {key:"ArrowDown"});
  fireEvent.focusOut(reference);
  expect(onFocus).toHaveBeenCalledOnce();
  expect(onBlur).toHaveBeenCalledOnce();
  expect(onKeyDown).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({key:"ArrowDown", target:reference}));
  expect(onOpenChange).not.toHaveBeenCalled();
  fireEvent.click(view.container.querySelector("[data-field-open-trigger]")!);
  const option = view.getByRole("menuitemradio", {name:"Port"});
  fireEvent.keyDown(option, {key:"Enter"});
  expect(onKeyDown).toHaveBeenCalledTimes(2);
  expect(onKeyDown).toHaveBeenLastCalledWith(expect.objectContaining({key:"Enter", target:option}));
  expect(onValueChange).not.toHaveBeenCalled();
});

it("forwards popup reference events and lets the editor key handler keep the popup open", () => {
  const onFocus = vi.fn(), onBlur = vi.fn(), onOpenChange = vi.fn();
  const onKeyDown = vi.fn((event: React.KeyboardEvent<HTMLElement>) => event.preventDefault());
  const view = render(<Cascader editMode="click" filterable aria-label="Destination" options={[{value:"port", label:"Port"}]}
    onFocus={onFocus} onBlur={onBlur} onKeyDown={onKeyDown} onOpenChange={onOpenChange}/>);
  const reference = view.getByRole("button", {name:"Destination"});
  fireEvent.focusIn(reference);
  fireEvent.keyDown(reference, {key:"Enter"});
  fireEvent.focusOut(reference);
  expect(onFocus).toHaveBeenCalledOnce();
  expect(onBlur).toHaveBeenCalledOnce();
  expect(onKeyDown).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({key:"Enter", target:reference}));
  expect(onOpenChange).not.toHaveBeenCalled();
  fireEvent.click(reference);
  const search = view.getByRole("searchbox");
  fireEvent.keyDown(search, {key:"Escape"});
  expect(onKeyDown).toHaveBeenCalledTimes(2);
  expect(onKeyDown).toHaveBeenLastCalledWith(expect.objectContaining({key:"Escape", target:search}));
  expect(onOpenChange.mock.calls).toEqual([[true]]);
  expect(view.getByRole("dialog", {name:"Destination"})).toBeTruthy();
});

it("renders custom labels and selected content while preserving tag and search behavior", () => {
  const onValueChange = vi.fn();
  const renderLabel = vi.fn<NonNullable<CascaderSlots["renderLabel"]>>(item => <strong>{item.label} depot</strong>);
  const field = (slots: CascaderSlots = {}, showTags = true) =>
    <Cascader multiple aria-label="Destination" defaultValue={["port", "hill"]} onValueChange={onValueChange}
      options={[{value:"port",label:"Port"},{value:"hill",label:"Hill",disabled:true}]}
      separator=" / " showTags={showTags} renderLabel={renderLabel} {...slots}/>;
  const view = render(field());
  expect(view.getByText("Port depot")).toBeTruthy();
  expect(renderLabel).toHaveBeenCalledWith(expect.objectContaining({value:"port",label:"Port",closable:true}));
  expect(renderLabel).toHaveBeenCalledWith(expect.objectContaining({value:"hill",label:"Hill",closable:false}));
  expect(view.getAllByRole("button", {name:/Port|Hill/})).toHaveLength(1);
  fireEvent.click(view.getByRole("button", {name:/Port/}));
  expect(onValueChange).toHaveBeenCalledExactlyOnceWith(["hill"]);
  view.rerender(field({}, false));
  expect(view.getByText("Hill depot")).toBeTruthy();
  view.rerender(field({renderSelected: () => <strong>Custom destination summary</strong>}));
  expect(view.getByText("Custom destination summary")).toBeTruthy();
  expect(view.queryByText("Hill depot")).toBeNull();
  fireEvent.change(view.getByRole("combobox", {name:"Destination"}), {target:{value:"hill"}});
  expect(view.getByRole("checkbox", {name:"Hill"})).toHaveProperty("disabled", true);
});

it("renders adornments and exposes clear and trigger behavior to custom icons", () => {
  const onClear = vi.fn(), onValueChange = vi.fn();
  const renderArrowIcon = vi.fn<NonNullable<CascaderSlots["renderArrowIcon"]>>(({focus}) =>
    <span>{focus ? "Focused arrow" : "Idle arrow"}</span>);
  const field = (loading: boolean, loadingMode: "line" | "default" = "line") => <Cascader aria-label="Destination" placeholder="Choose a destination" filterable
    defaultValue="port" options={[{value:"port",label:"Port"}]} clearable onClear={onClear} onValueChange={onValueChange}
    prefix={<span>Origin</span>} suffix={<span>Zone</span>} loading={loading} loadingMode={loadingMode}
    loadingIcon={<span>Loading destinations</span>} renderArrowIcon={renderArrowIcon}
    renderSearchIcon={() => <span>Search icon</span>}
    renderClearIcon={({buttonProps}) => <button {...buttonProps}>Clear icon</button>}/>;
  const view = render(field(false));
  expect(view.getByText("Origin")).toBeTruthy();
  expect(view.getByText("Zone")).toBeTruthy();
  const trigger = view.getByRole("button", {name:"Choose a destination"});
  expect(within(trigger).getByText("Idle arrow")).toBeTruthy();
  fireEvent.focusIn(view.getByRole("combobox", {name:"Destination"}));
  expect(renderArrowIcon).toHaveBeenLastCalledWith({focus:true,menuOpen:false});
  view.rerender(field(true));
  expect(view.getByRole("button", {name:"Choose a destination"})).toBe(trigger);
  expect(view.queryByText("Clear icon")).toBeNull();
  view.rerender(field(true, "default"));
  expect(view.getByText("Loading destinations")).toBeTruthy();
  expect(view.queryByRole("button", {name:"Choose a destination"})).toBeNull();
  view.rerender(field(false));
  const reopenedTrigger = view.getByRole("button", {name:"Choose a destination"});
  fireEvent.click(reopenedTrigger);
  expect(within(reopenedTrigger).getByText("Search icon")).toBeTruthy();
  fireEvent.click(view.getByText("Clear icon"));
  expect(onValueChange).toHaveBeenCalledExactlyOnceWith("");
  expect(onClear).toHaveBeenCalledOnce();
  expect(view.queryByText("Clear icon")).toBeNull();
});

it.each(["emptyValue", "onClear"] as const)("keeps the replacement popup draft when %s updates it", async callback => {
  const updated = vi.fn(), cleared = vi.fn();
  function Owner() {
    const [value, setValue] = useState(["north"]);
    return <Cascader editMode="click" open multiple clearable needConfirm
      aria-label="Destination" value={value} onValueChange={updated} onClear={event => {
        cleared(event);
        if (callback === "onClear") flushSync(() => setValue(["south"]));
      }}
      options={[{ value: "north", label: "North" }, { value: "south", label: "South" }]}
      emptyValue={() => {
        if (callback === "emptyValue") flushSync(() => setValue(["south"]));
        return [];
      }} />;
  }
  render(<Owner />);
  const panel = screen.getByRole("dialog", { name: "Destination" });
  await act(async () => { fireEvent.click(within(panel).getByRole("button", { name: /^(清空|Clear)$/i })); });
  expect(cleared).toHaveBeenCalledTimes(callback === "onClear" ? 1 : 0);
  expect(screen.getByRole<HTMLInputElement>("checkbox", { name: "South" }).checked).toBe(true);
  const confirm = within(screen.getByRole("dialog", { name: "Destination" })).getByRole("button", { name: /确认|确定|confirm/i });
  await act(async () => { fireEvent.click(confirm); });
  expect(updated).not.toHaveBeenCalled();
});

it.each(["direct", "summary"] as const)("retains a selected path disabled during %s clearing", async surface => {
  const updated = vi.fn();
  const cleared = vi.fn();
  function Owner() {
    const [disabled, setDisabled] = useState(false);
    const options = [{ value: "east", label: "East", disabled, children: [{ value: "north", label: "North" }] },
      { value: "west", label: "West", children: [{ value: "south", label: "South" }] }];
    const direct = surface === "direct";
    return <Cascader editMode={direct ? "direct" : "click"} open={direct ? undefined : true}
      multiple pathMode needConfirm clearable aria-label="Routes" options={options}
      defaultValue={[["east", "north"], ["west", "south"]]} onValueChange={updated} onClear={cleared}
      emptyValue={() => { flushSync(() => setDisabled(true)); return []; }} />;
  }
  render(<Owner />);
  const actions = surface === "direct" ? screen : within(screen.getByRole("dialog", { name: "Routes" }));
  fireEvent.click(actions.getByRole("button", { name: /^(清空|Clear)$/i }));
  expect(cleared).toHaveBeenCalledOnce();
  if (surface !== "direct") {
    await act(async () => { fireEvent.click(actions.getByRole("button", { name: /确认|确定|confirm/i })); });
  }
  expect(updated).toHaveBeenCalledExactlyOnceWith([["east", "north"]]);
});
