import { Activity, StrictMode, useState } from "react";
import { Input } from "../../input";
import { FormFieldContext } from "../../form/context";
import { act, cleanup, fireEvent, render, screen, within, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import Search from "..";
import { flushSync } from "react-dom";

afterEach(cleanup);

it("discards queued searches after a committed disable and accepts a new search after re-enable", async () => {
  const search = vi.fn();
  function Example() {
    const [disabled, setDisabled] = useState(false);
    return <Search label="Keyword" defaultValue="Dispatch" disabled={disabled} onSearch={result => {
      search(result.modelValue);
      if (search.mock.calls.length === 1) {
        flushSync(() => setDisabled(true));
        flushSync(() => setDisabled(false));
      }
    }} />;
  }
  render(<Example />);
  const input = screen.getByRole("textbox", { name: "Keyword" });
  const enter = () => fireEvent.keyDown(input, { key: "Enter" });
  await act(async () => {
    enter();
    enter();
  });
  expect(search.mock.calls).toEqual([["Dispatch"]]);

  fireEvent.change(input, { target: { value: "Confirmed" } });
  await act(async () => { enter(); });
  expect(search.mock.calls).toEqual([["Dispatch"], ["Confirmed"]]);
});

it("submits the accepted keyword with distinct trimmed history, while preserving the event", async () => {
  const search=vi.fn(), history=[" first ","next","last"];
  render(<Search label="Tickets" recentSearches={history} maxSearchHistoryCount={2} onSearch={search}/>);
  const input=screen.getByRole("textbox",{name:"Tickets"});
  fireEvent.change(input,{target:{value:"  next "}});
  fireEvent.keyDown(input,{key:"Enter",isComposing:true});
  expect(search).not.toHaveBeenCalled();
  fireEvent.keyDown(input,{key:"Enter"});
  await waitFor(() => expect(search.mock.calls[0][0]).toMatchObject({modelValue:"  next ",recentSearches:["next","first"]}));
  expect(search.mock.calls[0][1].type).toBe("keydown");
  expect(history).toEqual([" first ","next","last"]);
});

it("proposes a new field model without mutating the supplied model or overriding controlled input", async () => {
  const model=Object.freeze({name:"Ada",city:"Rome",extra:42}), proposal=vi.fn(), field=vi.fn(), search=vi.fn();
  render(<Search fields={[{label:"Name",value:"name"},{label:"City",value:"city"}]} model={model} modelField="name"
    onModelChange={proposal} onModelFieldChange={field} onSearch={search} searchButton buttonText="Find"/>);
  fireEvent.click(screen.getByRole("combobox"));
  fireEvent.click(screen.getByRole("option",{name:"City"}));
  expect(field).toHaveBeenCalledWith("city");
  expect(proposal).toHaveBeenCalledWith({name:undefined,city:"",extra:42});
  fireEvent.click(screen.getByRole("button",{name:"Find"}));
  await waitFor(() => expect(search.mock.calls[0][0]).toMatchObject({modelField:"name",modelValue:"Ada",model}));
});

it.each([false,true])("assigns same-batch typing to the active criterion (controlled=%s)", async controlled => {
  const proposals=vi.fn(), search=vi.fn();
  const fields = [{value:"name",label:"Name"},{value:"code",label:"Code"}];
  function Example() {
    const [model,setModel] = useState<Record<string,unknown>>({name:"Harbor",code:"",unrelated:1});
    return <Search fields={fields} model={model} modelField={controlled ? "name" : undefined}
      onModelChange={next=>{proposals(next);setModel(next);}} onSearch={search}/>;
  }
  render(<Example/>);
  const input=screen.getByRole("textbox");
  fireEvent.keyDown(screen.getByRole("combobox"), {key:"Enter"});
  const code=await screen.findByRole("option",{name:"Code"});
  act(()=>{
    fireEvent.click(code);
    fireEvent.change(input,{target:{value:"42"}});
    fireEvent.keyDown(input,{key:"Enter"});
  });
  const modelField=controlled ? "name" : "code";
  const model={name:undefined,code:undefined,unrelated:1,[modelField]:"42"};
  expect(proposals.mock.calls).toEqual([
    [{name:undefined,code:"",unrelated:1}],
    [model],
  ]);
  await waitFor(()=>expect(search).toHaveBeenCalledOnce());
  expect(search.mock.calls[0][0]).toMatchObject({modelField,modelValue:"42",model});
});

it("keeps search blocked during loading and clears the keyword on cancel", () => {
  const cancel=vi.fn(),search=vi.fn();
  const common={showAction:true,actionText:"Cancel",defaultValue:"draft",onCancel:cancel,onSearch:search};
  const view=render(<Search {...common} loading/>);
  const input=screen.getByRole("textbox") as HTMLInputElement;
  fireEvent.keyDown(input,{key:"Enter"});
  expect(search).not.toHaveBeenCalled();
  view.rerender(<Search {...common}/>);
  fireEvent.click(screen.getByRole("button",{name:"Cancel"}));
  expect(input.value).toBe("");
  expect(cancel).toHaveBeenCalledTimes(1);
});

it("submits the accepted controlled value after choosing a history entry", async () => {
  const propose=vi.fn(), search=vi.fn();
  render(<Search value="accepted" recentSearches={["candidate"]} onChange={propose} onSearch={search}/>);
  fireEvent.focus(screen.getByRole("textbox"));
  fireEvent.click(await screen.findByText("candidate"));
  expect(propose).toHaveBeenCalledWith("candidate", expect.any(Event));
  await waitFor(() => expect(search.mock.calls[0][0]).toMatchObject({modelValue:"accepted",recentSearches:["accepted","candidate"]}));
  expect(search.mock.calls[0][1].type).toBe("click");
});

it("consumes the pending edit on cancel without publishing a stale trimmed value or validating twice", () => {
  const raw=vi.fn(), commit=vi.fn(), notify=vi.fn(), value=vi.fn(), blur=vi.fn();
  render(<FormFieldContext.Provider value={{notify}}>
    <Search showAction actionText="Cancel" defaultValue="before" modelModifiers={{trim:true}}
      onInput={raw} onChange={value} onCommit={commit} onBlur={blur}/>
  </FormFieldContext.Provider>);
  const input=screen.getByRole("textbox") as HTMLInputElement;
  act(()=>input.focus());
  fireEvent.change(input,{target:{value:" draft "}});
  expect(raw.mock.calls.map(([text])=>text)).toEqual([" draft "]);
  expect(value.mock.calls.map(([next])=>next)).toEqual(["draft"]);
  const cancel=screen.getByRole("button",{name:"Cancel"});
  expect(fireEvent.mouseDown(cancel)).toBe(false);
  fireEvent.click(cancel);
  expect(input.value).toBe("");
  expect(value.mock.calls.map(([next])=>next)).toEqual(["draft",""]);
  expect(commit).not.toHaveBeenCalled();
  expect(notify.mock.calls.map(([name])=>name)).toEqual(["focus","input","change","blur"]);
  expect(blur).toHaveBeenCalledTimes(1);
});

it("notifies one form change for a committed input, criterion change and history selection", async () => {
  const notify=vi.fn(), change=vi.fn(), commit=vi.fn();
  render(<FormFieldContext.Provider value={{notify}}>
    <Search fields={[{value:"name",label:"Name"},{value:"city",label:"City"}]} recentSearches={["London"]}
      onChange={change} onCommit={commit}/>
  </FormFieldContext.Provider>);
  const input=screen.getByRole("textbox");
  act(()=>input.focus());
  fireEvent.change(input,{target:{value:"Ada"}});
  act(()=>input.blur());
  fireEvent.click(screen.getByRole("combobox"));
  fireEvent.click(screen.getByRole("option",{name:"City"}));
  expect(document.activeElement).toBe(input);
  fireEvent.click(await screen.findByText("London"));
  expect(change.mock.calls.map(([next])=>next)).toEqual(["Ada","","London"]);
  expect(commit.mock.calls.map(([next])=>next)).toEqual(["Ada"]);
  expect(notify.mock.calls.filter(([name])=>name==="change")).toHaveLength(3);
});

it("associates a custom label with the keyword input and keeps custom action content accessible", () => {
  const view=render(<Search searchButton buttonText="Submit query" renderLabel={()=><b>Ticket keywords</b>}
    renderButtonIcon={()=><span aria-hidden="true">→</span>} renderButtonContent={()=><em>Submit</em>}/>);
  expect(screen.getByRole("textbox",{name:"Ticket keywords"})).toBeTruthy();
  expect(screen.getByRole("button",{name:"Submit query"}).textContent).toContain("Submit");
  view.rerender(<Search showAction actionText="Reset keyword" renderAction={()=><em>Reset</em>}/>);
  expect(screen.getByRole("button",{name:"Reset keyword"}).textContent).toBe("Reset");
});

it("forwards native input attributes and inherits the form reading presentation", () => {
  const props={value:"Ada",status:"danger" as const,name:"keyword",autoComplete:"off","aria-describedby":"help"};
  const view=render(<Search {...props}/>);
  const input=screen.getByRole("textbox");
  expect(input.getAttribute("aria-invalid")).toBe("true");
  expect(input.getAttribute("aria-describedby")).toBe("help");
  expect(input.getAttribute("name")).toBe("keyword");
  expect(input.getAttribute("autocomplete")).toBe("off");
  view.rerender(<FormFieldContext.Provider value={{readPretty:true}}>
    <Search {...props} searchButton renderRead={({text})=><strong>Keyword {text}</strong>}/>
  </FormFieldContext.Provider>);
  expect(screen.getByText("Keyword Ada")).toBeTruthy();
  expect(screen.queryByRole("textbox")).toBeNull();
  expect(screen.queryByRole("button")).toBeNull();
});

it.each(["click","dblclick"] as const)("inherits %s editing, discards cancelled drafts and submits only the confirmed text", async editMode => {
  const update=vi.fn(), search=vi.fn();
  render(<FormFieldContext.Provider value={{editMode}}>
    <Search label="Tickets" defaultValue="Old" recentSearches={["Recent"]} onChange={update}
      onSearch={search} modelModifiers={{trim:true}} buttonText="Find"/>
  </FormFieldContext.Provider>);
  const field=screen.getByRole("button",{name:"Tickets"});
  const open=()=>editMode==="click" ? fireEvent.click(field) : fireEvent.doubleClick(field);
  if (editMode==="dblclick") fireEvent.click(field);
  expect(screen.queryByRole("dialog")).toBeNull();
  open();
  const draft=within(screen.getByRole("dialog")).getByRole("textbox");
  fireEvent.change(draft,{target:{value:"Cancelled"}});
  expect(screen.queryByText("Recent")).toBeNull();
  expect(update).not.toHaveBeenCalled();
  fireEvent.keyDown(draft,{key:"Escape"});
  expect(field.textContent).toBe("Old");
  open();
  const next=within(screen.getByRole("dialog")).getByRole("textbox");
  fireEvent.change(next,{target:{value:"  New  "}});
  fireEvent.keyDown(next,{key:"Enter"});
  await waitFor(()=>expect(screen.queryByRole("dialog")).toBeNull());
  expect(update.mock.calls.map(([v])=>v)).toEqual(["New"]);
  expect(search).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button",{name:"Find"}));
  await waitFor(() => expect(search.mock.calls[0][0].modelValue).toBe("New"));
});

it("emits normalized input before the model proposal and clears with the actual event and empty policy", () => {
  const order:string[]=[], events:Event[]=[];
  const empty=vi.fn(()=>null);
  render(<Search defaultValue="1" clearable type="number" emptyValue={empty}
    onClear={event=>{order.push("clear");events.push(event);}}
    onInput={(text,event)=>{order.push("input="+text);events.push(event);}}
    onChange={next=>order.push("change="+String(next))} onCommit={next=>order.push("commit="+String(next))}/>);
  const input=screen.getByRole("textbox");
  act(()=>input.focus());
  fireEvent.input(input,{target:{value:"2x3"}});
  expect(order).toEqual(["input=23","change=23"]);
  order.length=0;
  fireEvent.click(screen.getByRole("button",{name:/清空|清除|Clear/i}));
  expect(order).toEqual(["clear","input=","change=null","commit=null"]);
  expect(events[1]).toBe(events[2]);
  expect(empty).toHaveBeenCalledTimes(1);
});

it("isolates an independent input rendered inside a custom prefix", () => {
  const input=vi.fn();
  render(<Search label="Keyword" prefix={<Input aria-label="Independent"/>} onInput={input}/>);
  fireEvent.input(screen.getByRole("textbox",{name:"Independent"}),{target:{value:"nested"}});
  expect(input).not.toHaveBeenCalled();
  fireEvent.input(screen.getByRole("textbox",{name:"Keyword"}),{target:{value:"actual"}});
  expect(input.mock.calls.map(([text])=>text)).toEqual(["actual"]);
});

it("submits the displayed keyword for both error-only and truncating text limits", async () => {
  const submit = vi.fn();
  const draw = (errorOnly: boolean) => <Search label="Keyword" onSearch={submit}
    maxLength={{length: 2, errorOnly}} wordLength={text => Array.from(text).length}
    wordSlice={(text, limit) => Array.from(text).slice(0, limit).join("")}/>;
  const view = render(draw(true));
  const field = screen.getByRole("textbox", {name: "Keyword"}) as HTMLInputElement;
  fireEvent.change(field, {target: {value: "🌲ab"}});
  expect(field.value).toBe("🌲ab");
  expect(field.getAttribute("aria-invalid")).toBe("true");
  fireEvent.keyDown(field, {key: "Enter"});
  await waitFor(() => expect(submit.mock.lastCall?.[0].modelValue).toBe("🌲ab"));
  view.rerender(draw(false));
  fireEvent.change(field, {target: {value: "🌲abc"}});
  expect(field.value).toBe("🌲a");
  expect(field.getAttribute("aria-invalid")).not.toBe("true");
  fireEvent.keyDown(field, {key: "Enter"});
  await waitFor(() => expect(submit.mock.lastCall?.[0].modelValue).toBe("🌲a"));
});

it("delivers every Enter in the same React batch with its original event", async () => {
  const search = vi.fn();
  render(<Search value="accepted" onSearch={search} />);
  const input = screen.getByRole("textbox");
  const events = Array.from({length: 2}, () => new KeyboardEvent("keydown", {key: "Enter", bubbles: true}));
  act(() => { for (const event of events) input.dispatchEvent(event); });
  await waitFor(() => expect(search).toHaveBeenCalledTimes(2));
  events.forEach((event, index) => {
    expect(search.mock.calls[index][0].modelValue).toBe("accepted");
    expect(search.mock.calls[index][1]).toBe(event);
  });
});

it.each(["replace", "disable", "unmount"] as const)("respects an owner that changes Search via %s during the first callback", async action => {
  const received = vi.fn();
  function Owner() {
    const [value, setValue] = useState("before");
    const [disabled, setDisabled] = useState(false);
    const [visible, setVisible] = useState(true);
    return visible && <Search value={value} disabled={disabled} onSearch={(result, event) => {
      received(result.modelValue, event);
      if (received.mock.calls.length !== 1) return;
      flushSync(() => {
        if (action === "replace") setValue("after");
        if (action === "disable") setDisabled(true);
        if (action === "unmount") setVisible(false);
      });
    }}/>;
  }
  render(<Owner/>);
  const input = screen.getByRole("textbox");
  const first = new KeyboardEvent("keydown", {key:"Enter", bubbles:true});
  const second = new KeyboardEvent("keydown", {key:"Enter", bubbles:true});
  act(() => {
    input.dispatchEvent(first);
    input.dispatchEvent(second);
  });
  expect(received).not.toHaveBeenCalled();
  await act(async () => {});
  expect(received.mock.calls).toEqual(action === "replace" ? [["before", first], ["after", second]] : [["before", first]]);
});

it("closes an open history menu when the number of suggestions changes", async () => {
  const view = render(<Search recentSearches={["Saved"]} />);
  const input = screen.getByRole("textbox");
  fireEvent.focus(input);
  expect(await screen.findByText("Saved")).toBeTruthy();
  view.rerender(<Search recentSearches={["Saved", "New"]} />);
  await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
  fireEvent.blur(input);
  fireEvent.focus(input);
  expect(await screen.findByText("New")).toBeTruthy();
});

it.each(["default", "line"] as const)("keeps keyword edits and clear while %s loading blocks searches", async loadingMode => {
  const propose = vi.fn(), submit = vi.fn();
  const field = (loading: boolean) => <Search loading={loading} loadingMode={loadingMode} clearable
    defaultValue="Pier" emptyValue={null} recentSearches={["Saved"]}
    onChange={propose} onSearch={submit}/>;
  const view = render(field(true));
  const input = screen.getByRole<HTMLInputElement>("textbox");
  fireEvent.focus(input);
  fireEvent.change(input, {target:{value:"Harbor"}});
  expect(propose.mock.calls.map(([v]) => v)).toEqual(["Harbor"]);
  expect(input.value).toBe("Harbor");
  fireEvent.keyDown(input, {key:"Enter"});
  expect(submit).not.toHaveBeenCalled();
  expect(screen.queryByText("Saved")).toBeNull();
  fireEvent.click(screen.getByRole("button", {name:/清空|清除|Clear/i}));
  expect(propose.mock.calls.map(([v]) => v)).toEqual(["Harbor", null]);
  expect(input.value).toBe("");
  view.rerender(field(false));
  fireEvent.keyDown(input, {key:"Enter"});
  await waitFor(() => expect(submit).toHaveBeenCalledOnce());
  expect(submit.mock.calls[0][0].modelValue).toBeNull();
});

it("discards pending and hidden search submissions when a cached search is shown again", async () => {
  const search = vi.fn();
  const tree = (mode: "hidden" | "visible") => <StrictMode><Activity mode={mode}>
    <Search label="Keyword" value="accepted" recentSearches={["Saved"]} onSearch={search} />
  </Activity></StrictMode>;
  const view = render(tree("visible"));
  const icon = view.container.querySelector<HTMLButtonElement>(".c-search__icon-button")!;
  act(() => {
    fireEvent.click(icon);
    view.rerender(tree("hidden"));
  });
  fireEvent.click(icon);
  view.rerender(tree("visible"));
  expect(search).not.toHaveBeenCalled();
  fireEvent.click(icon);
  await waitFor(() => expect(search).toHaveBeenCalledTimes(1));
  expect(search.mock.calls[0][0]).toMatchObject({modelValue: "accepted", recentSearches: ["accepted", "Saved"]});
});

it("restores the keyword with history closed when a cached search reappears", async () => {
  const tree = (mode: "hidden" | "visible") => <Activity mode={mode}>
    <Search label="Keyword" defaultValue="draft" recentSearches={["Earlier query"]} />
  </Activity>;
  const view = render(tree("visible"));
  const input = screen.getByRole("textbox") as HTMLInputElement;
  fireEvent.focus(input);
  expect(await screen.findByText("Earlier query")).toBeTruthy();
  view.rerender(tree("hidden"));
  view.rerender(tree("visible"));
  expect(screen.queryByText("Earlier query")).toBeNull();
  expect(input.value).toBe("draft");
  fireEvent.focus(input);
  expect(await screen.findByText("Earlier query")).toBeTruthy();
});

it("keeps the localized search and cancel names when their display text is empty", () => {
  const view = render(<Search showAction />);
  const actions = () => screen.getAllByRole("button").map(button => button.getAttribute("aria-label"));
  const defaults = actions();
  expect(defaults).toHaveLength(2);
  expect(defaults.every(Boolean)).toBe(true);
  view.rerender(<Search showAction buttonText="" actionText="" />);
  expect(actions()).toEqual(defaults);
  view.rerender(<Search searchButton />);
  const search = actions();
  view.rerender(<Search searchButton buttonText="" />);
  expect(actions()).toEqual(search);
});

it("forwards link action events and respects cancellation before submitting the current keyword", async () => {
  const search = vi.fn();
  const down = vi.fn();
  const clicked = vi.fn();
  const example = (cancel: boolean) => <Search defaultValue="report" searchButton buttonText="Find"
    onSearch={search} buttonProps={{component: "a", href: "#results", onMouseDown: event => down(event.currentTarget.href),
      onClick: event => { clicked(event.currentTarget.hash); if (cancel) event.preventDefault(); }}} />;
  const view = render(example(true));
  const link = screen.getByRole("link", {name: "Find"});
  fireEvent.mouseDown(link);
  expect(down.mock.calls[0][0]).toMatch(/#results$/);
  expect(fireEvent.click(link)).toBe(false);
  expect(clicked).toHaveBeenCalledWith("#results");
  expect(search).not.toHaveBeenCalled();
  view.rerender(example(false));
  expect(fireEvent.click(link)).toBe(true);
  await waitFor(() => expect(search.mock.calls[0][0].modelValue).toBe("report"));
});

it("submits an associated external form with the search button as the native submitter", async () => {
  const submit = vi.fn();
  const search = vi.fn();
  render(<><form id="results" onSubmit={event => {
    event.preventDefault();
    submit((event.nativeEvent as SubmitEvent).submitter);
  }} />
    <Search defaultValue="station" searchButton buttonText="Find" onSearch={search}
      buttonProps={{htmlType: "submit", form: "results"}} /></>);
  const button = screen.getByRole("button", {name: "Find"});
  fireEvent.click(button);
  expect(submit).toHaveBeenCalledExactlyOnceWith(button);
  await waitFor(() => expect(search.mock.calls[0][0].modelValue).toBe("station"));
});

it("cancels a queued search and ignores an obsolete history item", async () => {
  const onSearch = vi.fn();
  const onChange = vi.fn();
  const onCancel = vi.fn();
  render(<Search label="Keyword" defaultValue="Dock" recentSearches={["Saved"]} showAction
    onSearch={onSearch} onChange={onChange} onCancel={onCancel} />);
  const input = screen.getByRole("textbox", { name: "Keyword" });
  fireEvent.focus(input);
  const stale = await screen.findByText("Saved");
  const cancel = screen.getByRole("button", { name: "取消" });
  await act(async () => {
    fireEvent.keyDown(input, { key: "Enter" });
    fireEvent.click(cancel);
    fireEvent.click(stale);
  });
  expect(onChange.mock.calls.map(([v]) => v)).toEqual([""]);
  expect(onCancel).toHaveBeenCalledOnce();
  expect(onSearch).not.toHaveBeenCalled();
  fireEvent.focus(input);
  fireEvent.click(await screen.findByText("Saved"));
  await waitFor(() => expect(onSearch).toHaveBeenCalledOnce());
  expect(onSearch.mock.calls[0][0].modelValue).toBe("Saved");
});

it("retires rendered history options before switching to a new search field", async () => {
  const onSearch = vi.fn();
  const onModelChange = vi.fn();
  const fields = [{ label: "Dock name", value: "name" }, { label: "Dock code", value: "code" }];
  render(<Search label="Keyword" fields={fields} model={{ name: "Harbor", keep: true }}
    recentSearches={["Saved"]} onSearch={onSearch} onModelChange={onModelChange} />);
  const input = screen.getByRole("textbox");
  fireEvent.focus(input);
  const historyItem = await screen.findByText("Saved");
  fireEvent.keyDown(screen.getByRole("combobox"), { key: "Enter" });
  const code = await screen.findByRole("option", { name: "Dock code" });
  expect(historyItem.isConnected).toBe(true);
  await act(async () => {
    fireEvent.click(code);
    fireEvent.click(historyItem);
  });
  expect(onModelChange.mock.calls).toEqual([[{ name: undefined, code: "", keep: true }]]);
  expect(onSearch).not.toHaveBeenCalled();
});
