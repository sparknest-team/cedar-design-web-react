import { flushSync } from "react-dom";
import { useState } from "react";
import { onTestFinished } from "vitest";
import { act, cleanup, fireEvent, render, screen, within, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { FormFieldContext } from "../../form/context";
import Select, { Option, Optgroup, type SelectProps } from "..";

afterEach(cleanup);

it.each([false, true])("keeps the reopened direct Select and its query during selection (multiple=%s)", async multiple => {
  const visibility = vi.fn(), queryChanged = vi.fn(), selected = vi.fn();
  function Owner() {
    const [open, setOpen] = useState(true);
    const [query, setQuery] = useState("Ha");
    const [value, setValue] = useState<SelectProps["value"]>(multiple ? [] : "");
    return <Select editMode="direct" open={open} value={value} inputValue={query} multiple={multiple}
      filterable={multiple ? true : {retainInputValue: true}} showExtraOptions={false}
      options={["Harbor", "Pier"]}
      onOpenChange={next => { visibility(next); setOpen(next); }}
      onInputValueChange={next => { queryChanged(next); setQuery(next); }}
      onChange={next => {
        selected(next);
        if (selected.mock.calls.length > 1) { setValue(next); return; }
        flushSync(() => { setValue(next); setOpen(false); });
        flushSync(() => { setQuery("Pi"); setOpen(true); });
        queryChanged.mockClear();
      }} />;
  }
  render(<Owner />);
  fireEvent.click(await screen.findByRole("option", {name: "Harbor"}));
  expect(queryChanged).not.toHaveBeenCalled();
  expect(visibility).not.toHaveBeenCalled();
  expect(screen.getByRole<HTMLInputElement>("combobox").value).toBe("Pi");

  fireEvent.click(await screen.findByRole("option", {name: "Pier"}));
  expect(selected.mock.calls.map(([value]) => value)).toEqual(multiple ? [["Harbor"], ["Harbor", "Pier"]] : ["Harbor", "Pier"]);
  expect(visibility.mock.calls).toEqual(multiple ? [] : [[false]]);
});

it.each([["direct", false], ["direct", true], ["click", false], ["click", true]] as const)(
  "confirms the latest key in one batch (%s, scroll interaction: %s)",
  async (editMode, scroll) => {
    const changed = vi.fn();
    const options = ["North", { value: "Closed", disabled: true }, "West", "South"];
    render(<Select editMode={editMode} defaultOpen filterable defaultValue="North"
      options={options} onChange={(val) => changed(val)} />);
    const field = screen.getByRole("combobox");
    const menu = screen.getByRole("listbox");
    act(() => {
      fireEvent.keyDown(field, { key: "ArrowDown" });
      if (scroll) fireEvent.wheel(menu);
      fireEvent.keyDown(field, { key: "ArrowDown" });
      fireEvent.keyDown(field, { key: "Enter" });
    });
    await waitFor(() => expect(changed).toHaveBeenCalledExactlyOnceWith("South"));
  },
);


it.each([["direct", false], ["direct", true]] as const)("repositions a resolved selected row in %s mode only while automatic scrolling is active", (editMode, manual) => {
  const props = { editMode, defaultOpen:true, filterable:true, scrollbar:false as const, defaultValue:"port" };
  const view = render(<Select {...props} options={[]} />);
  const input = screen.getByRole("combobox");
  const fallback = screen.getByRole("option", {name:"port"});
  const viewport = screen.getByRole("listbox").parentElement!;
  expect(input.getAttribute("aria-activedescendant")).toBe(fallback.id);
  Object.defineProperties(viewport, {clientHeight:{value:50}, offsetHeight:{value:50}});
  vi.spyOn(viewport, "getBoundingClientRect").mockReturnValue(new DOMRect(0, 0, 100, 50));
  // The resolved row keeps the same id and DOM node, but moves below disabled rows.
  vi.spyOn(fallback, "getBoundingClientRect").mockReturnValue(new DOMRect(0, 120, 100, 20));
  const scrollTo = vi.fn();
  Object.defineProperty(viewport, "scrollTo", { value:scrollTo });
  if (manual) fireEvent.wheel(viewport);

  const options = [
    ...Array.from({length:6}, (_, i) => ({value:"closed-" + i, disabled:true})),
    {value:"port", label:"Harbor"},
  ];
  view.rerender(<Select {...props} options={options} />);
  expect(screen.getByRole("option", {name:"Harbor"})).toBe(fallback);
  expect(input.getAttribute("aria-activedescendant")).toBe(fallback.id);
  expect(scrollTo.mock.calls).toEqual(manual ? [] : [[0,90]]);
});

it.each([["empty", []], ["populated", ["Pier"]]] as const)(
  "activates the first enabled result after replacing a previously %s option list", async (_initialList, initialOptions) => {
    const change = vi.fn();
    const props = {defaultOpen: true, filterable: true, defaultActiveFirstOption: false, onChange: (val: unknown) => change(val)};
    const options = [{ value: "Disabled", disabled: true }, "Harbor", "Estuary"];
    const view = render(<Select {...props} options={initialOptions} />);
    const input = screen.getByRole("combobox");
    expect(input.hasAttribute("aria-activedescendant")).toBe(false);
    fireEvent.keyDown(input, { key: "Enter" });
    expect(change).not.toHaveBeenCalled();

    view.rerender(<Select {...props} options={[...initialOptions]} />);
    expect(input.hasAttribute("aria-activedescendant")).toBe(false);

    view.rerender(<Select {...props} options={options} />);
    const harbor = await screen.findByRole("option", { name: "Harbor" });
    expect(input.getAttribute("aria-activedescendant")).toBe(harbor.id);
    fireEvent.keyDown(input, { key: "Enter" });
    await waitFor(() => expect(change).toHaveBeenCalledExactlyOnceWith("Harbor"));
  },
);

it("filters a declarative group and emits one form change when choosing a row", async () => {
  const notify=vi.fn(), change=vi.fn();
  render(<FormFieldContext.Provider value={{notify}}>
    <Select filterable aria-label="Stop" defaultValue="Harbor" onChange={(val) => change(val)}>
      <Select.OptGroup label="Coast" renderLabel={() => <strong>Coastal ports</strong>}><Select.Option value="Harbor">Harbor</Select.Option>
        <Option value="Pier" icon={<i aria-hidden="true">⚓</i>} suffix={<small>Ferry</small>}>Pier</Option></Select.OptGroup>
    </Select>
  </FormFieldContext.Provider>);
  expect(Select.Option).toBe(Option);
  expect(Select.OptGroup).toBe(Optgroup);
  const input=screen.getByRole("combobox",{name:"Stop"}) as HTMLInputElement;
  fireEvent.click(input);
  fireEvent.change(input,{target:{value:"pi"}});
  const group=await screen.findByRole("group",{name:"Coastal ports"});
  expect(within(group).queryByRole("option",{name:"Harbor"})).toBeNull();
  const pier = within(group).getByRole("option",{name:"Pier Ferry"});
  expect(pier.querySelector(".c-select-option-icon")?.textContent).toBe("⚓");
  fireEvent.click(pier);
  expect(change).toHaveBeenCalledWith("Pier");
  expect(notify.mock.calls.filter(([kind])=>kind==="change")).toHaveLength(1);
  expect(input.value).toBe("Pier");
});


it.each(["direct", "click"] as const)("reveals the replacement keyboard target in a scrolled %s list", async editMode => {
  const oldOptions = Array.from({ length: 100 }, (_, index) => "Old " + index);
  const newOptions = [
    { value: "Closed", disabled: true },
    ...Array.from({ length: 99 }, (_, index) => "New " + index),
  ];
  const change = vi.fn();
  const props = {
    editMode, defaultOpen: true, filterable: true, defaultValue: "Old 99", showExtraOptions: false,
    virtualListProps: { height: 60, estimatedSize: 20, fixedSize: true, buffer: 0 },
    onChange: (val: unknown) => change(val),
  };
  const view = render(<Select {...props} options={oldOptions} />);
  const input = screen.getByRole("combobox");
  const active = () => document.getElementById(input.getAttribute("aria-activedescendant") ?? "");
  await waitFor(() => expect(active()?.textContent).toContain("Old 99"));
  const viewport = screen.getByRole("listbox").querySelector<HTMLElement>("[data-virtual-list-viewport]")!;
  expect(viewport.scrollTop).toBeGreaterThan(1000);
  fireEvent.wheel(viewport);

  view.rerender(<Select {...props} options={newOptions} />);
  await waitFor(() => expect(active()).toBe(screen.getByRole("option", { name: "New 0" })));
  expect(viewport.scrollTop).toBeLessThan(60);
  fireEvent.keyDown(input, {key: "Enter"});
  await waitFor(() => expect(change).toHaveBeenCalledExactlyOnceWith("New 0"));
});

it("opens a virtual menu at the selected row and wraps to an unmounted keyboard target", async () => {
  const options=Array.from({length:200},(_,i)=>i);
  const change=vi.fn();
  render(<Select options={options} defaultOpen defaultValue={199} virtualListProps={{height:60,estimatedSize:20,buffer:1}}
    onChange={(val) => change(val)}/>);
  const input=screen.getByRole("combobox");
  expect(await screen.findByRole("option",{name:"199"})).toBeTruthy();
  expect(screen.getAllByRole("option").length).toBeLessThan(10);
  fireEvent.keyDown(input,{key:"ArrowDown"});
  expect(await screen.findByRole("option",{name:"0"})).toBeTruthy();
  fireEvent.keyDown(input,{key:"Enter"});
  expect(change).toHaveBeenCalledWith(0);
});

it("applies field decoration and sends native focus and blur to the form once each", () => {
  const focus=vi.fn(),blur=vi.fn(),notify=vi.fn();
  render(<FormFieldContext.Provider value={{size:"xl",status:"danger",labelId:"field-label",descriptionId:"field-help",notify}}>
    <label id="field-label">Warehouse</label>
    <Select variant="filled" textAlign="right" aria-describedby="extra-help" prefix="From" suffix="km"
      onFocus={focus} onBlur={blur} options={["Depot"]}/>
  </FormFieldContext.Provider>);
  const field=screen.getByRole("combobox",{name:"Warehouse"}) as HTMLInputElement;
  expect(field.getAttribute("aria-invalid")).toBe("true");
  expect(field.getAttribute("aria-describedby")).toBe("extra-help field-help");
  expect(field.getAttribute("autocomplete")).toBe("off");
  expect((field.closest(".c-select") as HTMLElement).style.getPropertyValue("--c-select-input-align")).toBe("right");
  expect(field.closest(".c-field-decorator--size-xl.c-field-decorator--variant-filled")).toBeTruthy();
  expect(screen.getByText("From")).toBeTruthy();
  expect(screen.getByText("km")).toBeTruthy();
  fireEvent.focus(field);
  fireEvent.blur(field);
  expect(focus.mock.calls[0][0].target).toBe(field);
  expect(blur.mock.calls[0][0].target).toBe(field);
  expect(notify.mock.calls).toEqual([["focus"],["blur"]]);
});

it("retains an editable search input during loading and restores explicit ARIA busy afterwards", () => {
  const common={filterable:true,loadingMode:"line" as const,"aria-busy":false as const};
  const view=render(<Select {...common} loading/>);
  const field=screen.getByRole("combobox") as HTMLInputElement;
  expect(field.getAttribute("aria-busy")).toBe("true");
  expect(field.readOnly).toBe(false);
  expect(document.querySelector(".c-field-decorator__loading-line")).toBeTruthy();
  view.rerender(<Select {...common} readOnly/>);
  expect(field.getAttribute("aria-busy")).toBe("false");
  expect(field.readOnly).toBe(true);
  fireEvent.click(field);
  expect(field.getAttribute("aria-expanded")).toBe("false");
});

it("clears a selected value by default and preserves a closed menu until unmountOnClose is enabled", async () => {
  const common={defaultValue:"a",options:["a","b"]};
  const change=vi.fn();
  const notify=vi.fn();
  const view=render(<FormFieldContext.Provider value={{notify}}><Select {...common} onChange={(val) => change(val)}/></FormFieldContext.Provider>);
  const field=screen.getByRole("combobox");
  fireEvent.click(screen.getByRole("button",{name:/清空|清除|clear/i}));
  expect(change).toHaveBeenCalledWith("");
  expect(notify.mock.calls).toEqual([["change"],["clear"]]);
  fireEvent.click(field);
  const list=await screen.findByRole("listbox");
  fireEvent.keyDown(field,{key:"Escape"});
  expect(list.isConnected).toBe(true);
  view.rerender(<FormFieldContext.Provider value={{notify}}><Select {...common} unmountOnClose onChange={(val) => change(val)}/></FormFieldContext.Provider>);
  await waitFor(()=>expect(list.isConnected).toBe(false));
});

it.each([false,{type:"track" as const,outerClass:"route-scroll"}])("uses the actual scroll viewport for keyboard navigation and bottom events with scrollbar %j", scrollbar=>{
  const events:Event[]=[], order:string[]=[];
  render(<Select defaultOpen options={["a","b"]} scrollbar={scrollbar}
    onDropdownReachBottom={e=>{events.push(e);order.push("bottom");}}
    onDropdownScroll={e=>{events.push(e);order.push("scroll");}}/>);
  const viewport=screen.getByRole("listbox").parentElement!;
  expect(!!viewport.closest(".route-scroll.c-scrollbar-type-track")).toBe(Boolean(scrollbar));
  expect(viewport.classList.contains("c-scrollbar-container")).toBe(Boolean(scrollbar));
  Object.defineProperties(viewport,{clientHeight:{value:50},offsetHeight:{value:50},scrollHeight:{value:120}});
  vi.spyOn(viewport,"getBoundingClientRect").mockReturnValue({top:10,height:50} as DOMRect);
  vi.spyOn(screen.getByRole("option",{name:"b"}),"getBoundingClientRect").mockReturnValue({top:64,bottom:80} as DOMRect);
  const scrollTo=vi.fn();
  Object.defineProperty(viewport,"scrollTo",{value:scrollTo});
  fireEvent.keyDown(screen.getByRole("combobox"),{key:"ArrowDown"});
  expect(scrollTo).toHaveBeenCalledWith(0,20);
  viewport.scrollTop=69.5;
  fireEvent.scroll(viewport);
  viewport.scrollTop=70;
  fireEvent.scroll(viewport);
  expect(order).toEqual(["scroll","bottom","scroll"]);
  expect(events[1]).toBe(events[2]);
  expect(events[1].target).toBe(viewport);
});

it("opens from the icon while preserving independent text, suffix and clear actions", async () => {
  const suffix=vi.fn();
  render(<Select openTriggerTarget="icon" placeholder="Choose route" defaultValue="North" options={["North","South"]}
    filterable suffix={<button onClick={suffix}>Details</button>}
    renderArrowIcon={({menuOpen})=>menuOpen ? "Opened":"Arrow"} renderSearchIcon={()=>"Lookup"}/>);
  const input=screen.getByRole("combobox") as HTMLInputElement;
  fireEvent.click(input);
  fireEvent.click(screen.getByRole("button",{name:"Details"}));
  expect(suffix).toHaveBeenCalledTimes(1);
  expect(input.getAttribute("aria-expanded")).toBe("false");
  const arrow=screen.getByRole("button",{name:"Choose route"});
  expect(arrow.textContent).toBe("Arrow");
  fireEvent.click(arrow);
  const list=await screen.findByRole("listbox");
  expect(arrow.textContent).toBe("Lookup");
  expect(arrow.getAttribute("aria-controls")).toBe(list.id);
  expect(document.activeElement).toBe(input);
  fireEvent.keyDown(input,{key:"ArrowDown"});
  fireEvent.keyDown(input,{key:"Enter"});
  expect(input.value).toBe("South");
  fireEvent.click(screen.getByRole("button",{name:/clear|清空|清除/i}));
  expect(input.value).toBe("");
  expect(input.getAttribute("aria-expanded")).toBe("false");
});

it("preserves selected input text on a field click and still permits explicit expansion", async () => {
  render(<Select defaultValue="North" options={["North"]} placeholder="Routes"/>);
  const input=screen.getByRole("combobox") as HTMLInputElement;
  input.setSelectionRange(1,4);
  fireEvent.click(input);
  expect(input.selectionEnd).toBe(4);
  expect(input.getAttribute("aria-expanded")).toBe("false");
  fireEvent.click(screen.getByRole("button",{name:"Routes"}));
  expect(await screen.findByRole("listbox")).toBeTruthy();
});

it("resolves configured group and option props again for retained JSX", async () => {
  const rows = <Select.OptGroup><Select.Option/><Select.Option label="Explicit" value={1}/></Select.OptGroup>;
  const selected = vi.fn();
  const field = () => <Select editMode="direct" defaultOpen onChange={(val) => selected(val)}>{rows}</Select>;
  Select.OptGroup.setPropsDefaults({label:"Places"});
  Select.Option.setPropsDefaults({label:"Harbor", value:0, disabled:true});
  onTestFinished(() => {
    Select.OptGroup.setPropsDefaults({label:undefined});
    Select.Option.setPropsDefaults({label:undefined, value:undefined, disabled:undefined});
  });
  const view = render(field());
  expect(await view.findByRole("group",{name:"Places"})).toBeTruthy();
  const harbor = view.getByRole("option",{name:"Harbor"});
  fireEvent.click(harbor);
  expect(selected).not.toHaveBeenCalled();
  Select.OptGroup.setPropsDefaults({label:"Ports"});
  Select.Option.setPropsDefaults({label:"Pier", disabled:false});
  view.rerender(field());
  expect(await view.findByRole("group",{name:"Ports"})).toBeTruthy();
  expect(view.getByRole("option",{name:"Explicit"})).toBeTruthy();
  fireEvent.click(view.getByRole("option",{name:"Pier"}));
  expect(selected.mock.calls).toEqual([[0]]);
});

it("clears from a custom direct-mode button once without opening the menu", () => {
  const change = vi.fn(), clear = vi.fn(), open = vi.fn();
  render(<Select editMode="direct" multiple options={[{value:"locked",disabled:true},"free"]}
    defaultValue={["locked","free"]} clearable onChange={(val) => change(val)} onClear={clear} onOpenChange={open}
    renderClearIcon={({buttonProps}) => <button {...buttonProps}>Reset stops</button>}/>);
  const button = screen.getByText("Reset stops");
  expect(button.getAttribute("aria-label")).toBeTruthy();
  const click = new MouseEvent("click", {bubbles:true});
  fireEvent(button, click);
  expect(change.mock.calls).toEqual([[["locked"]]]);
  expect(clear.mock.calls).toEqual([[click]]);
  expect(open).not.toHaveBeenCalled();
});

it("replaces the selected region while keeping single search and multiple removal available", () => {
  const content = () => <strong>Custom selection</strong>;
  const page = render(<Select editMode="direct" filterable defaultValue="Pier" options={["Pier","Hill"]}
    renderSelected={content} renderLabel={() => "Individual label"}/>);
  const field = screen.getByRole("combobox") as HTMLInputElement;
  expect(screen.getByText("Custom selection")).toBeTruthy();
  expect(screen.queryByText("Individual label")).toBeNull();
  expect(field.value).toBe("");
  fireEvent.change(field, {target:{value:"Hi"}});
  expect(field.value).toBe("Hi");
  expect(screen.queryByText("Custom selection")).toBeNull();
  fireEvent.keyDown(field, {key:"Escape"});
  expect(screen.getByText("Custom selection")).toBeTruthy();
  page.unmount();
  render(<Select editMode="direct" multiple clearable defaultValue={["Pier"]} options={["Pier"]}
    renderSelected={content}/>);
  expect(screen.getByText("Custom selection")).toBeTruthy();
  expect(screen.getByRole("combobox").closest(".c-select")?.textContent).not.toContain("Pier");
  fireEvent.keyDown(screen.getByRole("combobox"), {key:"Backspace"});
  expect(screen.queryByText("Custom selection")).toBeNull();
});

it("renders the custom loading icon only for the default busy field", () => {
  const draw = (loading: boolean, loadingMode: "line" | "default") => <Select editMode="direct"
    loading={loading} loadingMode={loadingMode} loadingIcon={<span>Loading routes</span>} options={["Pier"]}/>;
  const page = render(draw(true, "default"));
  expect(screen.getByText("Loading routes").closest('[aria-hidden="true"]')).toBeTruthy();
  expect(screen.getByRole("combobox").getAttribute("aria-busy")).toBe("true");
  expect(page.container.querySelector("[data-field-open-trigger]")).toBeNull();
  page.rerender(draw(true, "line"));
  expect(screen.queryByText("Loading routes")).toBeNull();
  expect(page.container.querySelector("[data-field-open-trigger]")).toBeTruthy();
  expect(page.container.querySelector('[class$="__loading-line"]')).toBeTruthy();
  page.rerender(draw(false, "default"));
  expect(screen.queryByText("Loading routes")).toBeNull();
  expect(page.container.querySelector('[class$="__loading-line"]')).toBeNull();
});

it("anchors a custom trigger and supports keyboard selection on that button", () => {
  const changed = vi.fn();
  render(<Select editMode="direct" options={["Pier","Hill"]} aria-label="Delivery stop"
    onChange={(val) => changed(val)} renderTrigger={({buttonProps,text}) => <button {...buttonProps}>{text || "Choose"}</button>}/>);
  const button = screen.getByRole("combobox", {name:"Delivery stop"});
  expect(button.tagName).toBe("BUTTON");
  button.focus();
  fireEvent.keyDown(button,{key:"ArrowDown"});
  expect(button.getAttribute("aria-controls")).toBe(screen.getByRole("listbox").id);
  expect(document.getElementById(button.getAttribute("aria-activedescendant") ?? "")?.textContent).toBe("Pier");
  fireEvent.keyDown(button,{key:"Enter"});
  expect(changed.mock.calls).toEqual([["Pier"]]);
  expect(button.textContent).toBe("Pier");
  expect(button.getAttribute("aria-expanded")).toBe("false");
  expect(document.activeElement).toBe(button);
  fireEvent.click(button);
  expect(button.getAttribute("aria-expanded")).toBe("true");
  fireEvent.keyDown(button,{key:"Escape"});
  expect(button.getAttribute("aria-expanded")).toBe("false");
});

it("keeps a query typed with icon-only opening until the user opens the menu", async () => {
  const load = vi.fn(async (query: string) => query ? ["Pier"] : ["Harbor"]);
  const opened = vi.fn(), search = vi.fn();
  render(<Select editMode="direct" openTriggerTarget="icon" filterable placeholder="Find a stop"
    options={load} searchDelay={0} onOpenChange={opened} onSearch={search}/>);
  const input = screen.getByRole("combobox") as HTMLInputElement;
  await waitFor(() => expect(input.getAttribute("aria-busy")).not.toBe("true"));
  fireEvent.change(input,{target:{value:"Pi"}});
  expect(input.value).toBe("Pi");
  expect(input.getAttribute("aria-expanded")).toBe("false");
  expect(opened).not.toHaveBeenCalled();
  expect(search).not.toHaveBeenCalled();
  expect(load.mock.calls).toEqual([["", expect.anything()]]);
  fireEvent.click(screen.getByRole("button",{name:"Find a stop"}));
  expect(await screen.findByRole("option",{name:"Pier"})).toBeTruthy();
  expect(search.mock.calls).toEqual([["Pi"]]);
  expect(load.mock.calls).toEqual([["", expect.anything()], ["Pi",expect.anything()]]);
});

it.each([false,true])("waits for a controlled menu to close before clearing its query (retain: %s)", retainInputValue => {
  const requested = vi.fn(), queryChanged = vi.fn();
  const draw = (open: boolean) => <Select editMode="direct" open={open} options={["Pier","Harbor"]}
    defaultValue="Harbor" filterable={{retainInputValue}} onOpenChange={requested} onInputValueChange={queryChanged}/>;
  const page = render(draw(true));
  const input = screen.getByRole("combobox") as HTMLInputElement;
  fireEvent.change(input,{target:{value:"Pi"}});
  fireEvent.keyDown(input,{key:"Escape"});
  expect(requested.mock.calls).toEqual([[false]]);
  expect(input.getAttribute("aria-expanded")).toBe("true");
  expect(input.value).toBe("Pi");
  expect(queryChanged.mock.calls).toEqual([["Pi"]]);
  page.rerender(draw(false));
  expect(input.value).toBe(retainInputValue ? "Pi" : "Harbor");
  expect(queryChanged.mock.calls).toEqual(retainInputValue ? [["Pi"]] : [["Pi"],[""]]);
  page.rerender(draw(true));
  expect(input.value).toBe(retainInputValue ? "Pi" : "");
});

it.each(["uncontrolled", "accepted", "refused"] as const)(
  "invalidates old options on dismissal and preserves the visibility owner (%s)",
  async (visibility) => {
    const changed = vi.fn();
    const requested = vi.fn();
    function Fixture() {
      const [open, setOpen] = useState(true);
      return <Select editMode="direct" unmountOnClose={false} defaultOpen filterable
        open={visibility === "uncontrolled" ? undefined : open}
        options={["Harbor", "West"]} onChange={(val) => changed(val)}
        onOpenChange={next => {
          requested(next);
          if (visibility === "accepted") setOpen(next);
        }}/>;
    }
    render(<Fixture/>);
    const field = screen.getByRole("combobox");
    const west = await screen.findByRole("option", { name: "West" });

    act(() => {
      fireEvent.keyDown(field, { key: "Escape" });
      fireEvent.keyDown(field, { key: "Enter" });
      fireEvent.click(west);
    });
    expect(changed).not.toHaveBeenCalled();
    expect(requested.mock.calls).toEqual([[false]]);
    await act(async () => {});
    expect(field.getAttribute("aria-expanded")).toBe(visibility === "refused" ? "true" : "false");

    if (visibility !== "refused") {
      fireEvent.click(west);
      fireEvent.keyDown(field, { key: "Enter" });
    }
    expect(changed).not.toHaveBeenCalled();
    fireEvent.click(await screen.findByRole("option", { name: "West" }));
    expect(changed).toHaveBeenCalledExactlyOnceWith("West");
  },
);
