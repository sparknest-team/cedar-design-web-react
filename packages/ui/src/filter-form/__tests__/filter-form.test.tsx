import {act,cleanup,fireEvent,render} from "@testing-library/react";
import {Activity,createRef,useLayoutEffect} from "react";
import {afterEach,expect,it,vi} from "vitest";
import {Input} from "../../input";
import {FilterForm,type FilterFormInstance} from "..";
afterEach(()=>{cleanup();vi.useRealTimers();vi.restoreAllMocks();vi.unstubAllGlobals();});
const fields=[{field:"person.name",component:"text",props:{"aria-label":"Name"}}];
const fieldMap={text:{component:Input,defaultProps:{placeholder:"Search"}}};
it("keeps cycles and shared references connected to each edited model snapshot", () => {
  vi.useFakeTimers();
  const person = { name: "Initial" };
  const source: Record<string, unknown> = { person, alias: person, integer: BigInt(13) };
  source.self = source;
  const value = vi.fn<(model: Record<string, unknown>) => void>();
  const change = vi.fn<(model: Record<string, unknown>, field: string) => void>();
  const view = render(<FilterForm fields={fields} fieldMap={fieldMap} value={source} onValueChange={value} onChange={change} />);
  fireEvent.change(view.getByRole("textbox", { name: "Name" }), { target: { value: "Edited" } });
  const proposal = value.mock.calls[0][0];
  expect(proposal.self).toBe(proposal);
  expect(proposal.person).not.toBe(person);
  expect(proposal.person).toBe(proposal.alias);
  expect(proposal.person).toEqual({ name: "Edited" });
  expect(proposal.integer).toBe(BigInt(13));
  (proposal.person as { name: string }).name = "Consumer edit";
  act(() => vi.runAllTimers());
  const [published, field] = change.mock.calls[0];
  expect(field).toBe("person.name");
  expect(published.self).toBe(published);
  expect(published.person).toBe(published.alias);
  expect(published.person).toEqual({ name: "Edited" });
  expect(person.name).toBe("Initial");
});

it("adopts nested external edits to the same model object and cancels a stale notification", () => {
  vi.useFakeTimers();
  const source = { person: { name: "Initial" } };
  const change = vi.fn();
  const form = () => <FilterForm fields={fields} fieldMap={fieldMap} value={source} onChange={change} />;
  const view = render(form());
  const input = view.getByRole("textbox", { name: "Name" }) as HTMLInputElement;
  fireEvent.change(input, { target: { value: "Local edit" } });
  expect(input.value).toBe("Local edit");
  view.rerender(form());
  expect(input.value).toBe("Local edit");
  source.person.name = "External";
  view.rerender(form());
  expect(input.value).toBe("External");
  act(() => vi.runAllTimers());
  expect(change).not.toHaveBeenCalled();
  fireEvent.change(input, { target: { value: "Next edit" } });
  act(() => vi.runAllTimers());
  expect(change).toHaveBeenCalledExactlyOnceWith({ person: { name: "Next edit" } }, "person.name");
});

it("creates missing paths, preserves date values and cancels the delayed notification after Enter",()=>{
  vi.useFakeTimers();
  const value=vi.fn(),change=vi.fn();
  const date=new Date(2025,1,2);
  const view=render(<FilterForm fields={fields} fieldMap={fieldMap} defaultValue={{date}} onChange={change} onValueChange={value}/>);
  const input=view.getByRole("textbox",{name:"Name"});
  fireEvent.change(input,{target:{value:"Ada"}});
  expect(value.mock.lastCall?.[0]).toEqual({date,person:{name:"Ada"}});
  expect(value.mock.lastCall?.[0].date).not.toBe(date);
  fireEvent.keyUp(input,{key:"Enter"});
  act(()=>vi.runAllTimers());
  expect(change).toHaveBeenCalledTimes(1);
  expect(change.mock.lastCall?.[1]).toBe("person.name");
});
it("retains a structurally equal controlled echo and invalidates an external replacement",()=>{
  vi.useFakeTimers();
  const change=vi.fn();
  const form=(name:string,delay:number)=><FilterForm fields={fields} fieldMap={fieldMap} value={{person:{name}}} changeDebounce={delay} onChange={change}/>;
  const view=render(form("A",200)),input=view.getByRole("textbox",{name:"Name"});
  fireEvent.change(input,{target:{value:"B"}});
  view.rerender(form("B",0));
  expect(change).toHaveBeenCalledWith({person:{name:"B"}},"person.name");
  view.rerender(form("B",200));
  fireEvent.change(input,{target:{value:"C"}});
  view.rerender(form("External",200));
  act(()=>vi.runAllTimers());
  expect(change).toHaveBeenCalledTimes(1);
  expect((input as HTMLInputElement).value).toBe("External");
});
it("applies registration defaults, hides unknown controls and only publishes a manual field on blur",()=>{
  vi.useFakeTimers();
  const change=vi.fn(),notify=vi.fn(),ref=createRef<FilterFormInstance>();
  const view=render(<FilterForm ref={ref} fields={[{...fields[0],autoEmitChange:false},{field:"unknown",component:"missing"}]}
    fieldMap={fieldMap} defaultValue={{person:{name:"Initial"}}} onValueChange={notify} onChange={change}/>);
  const input=view.getByPlaceholderText("Search");
  fireEvent.change(input,{target:{value:"Typed"}});
  act(()=>vi.runAllTimers());
  expect(change).not.toHaveBeenCalled();
  fireEvent.blur(input);act(()=>vi.runAllTimers());
  expect(change).toHaveBeenCalledTimes(1);
  act(()=>ref.current!.formRef!.resetFields());
  expect((input as HTMLInputElement).value).toBe("Initial");
  expect(notify).toHaveBeenCalledTimes(1);
});

it("only resolves registered names, including fields whose names also exist on Object.prototype", () => {
  const view = render(<FilterForm fields={[
    { field: "missing", label: "Missing", component: "constructor" },
    { field: "inherited", label: "Inherited", component: "toString" },
    { field: "person", label: "Name", component: "hasOwnProperty", props: { "aria-label": "Name" } },
  ]} fieldMap={{ hasOwnProperty: Input }} defaultValue={{ person: "Ada" }} />);

  expect(view.queryByText("Missing")).toBeNull();
  expect(view.queryByText("Inherited")).toBeNull();
  expect((view.getByRole("textbox", { name: "Name" }) as HTMLInputElement).value).toBe("Ada");
});
it("preserves hidden field values across expanding and collapsing without actions",()=>{
  const f=[0,1,2,3,4].map(n=>({field:"q"+n,component:Input,props:{"aria-label":"Filter "+n}}));
  const view=render(<FilterForm fields={f} cols={3} defaultValue={{q4:"Retained"}}/>);
  const expand=view.getByRole("button",{name:"展开"});
  expect(view.queryByRole("textbox",{name:"Filter 4"})).toBeNull();
  fireEvent.click(expand);
  expect((view.getByRole("textbox",{name:"Filter 4"}) as HTMLInputElement).value).toBe("Retained");
  fireEvent.change(view.getByRole("textbox",{name:"Filter 4"}),{target:{value:"Updated"}});
  fireEvent.click(view.getByRole("button",{name:"收起"}));
  fireEvent.click(view.getByRole("button",{name:"展开"}));
  expect((view.getByRole("textbox",{name:"Filter 4"}) as HTMLInputElement).value).toBe("Updated");
});
it("keeps a local collapse proposal until the parent supplies a different collapse state",()=>{
  const change=vi.fn();
  const fields=[0,1,2,3].map(n=>({field:"q"+n,component:Input,props:{"aria-label":"Filter "+n}}));
  const form=(collapsed:boolean)=><FilterForm fields={fields} cols={3} collapsed={collapsed} onCollapsedChange={change}/>;
  const view=render(form(true));
  fireEvent.click(view.getByRole("button",{name:"展开"}));
  expect(change).toHaveBeenCalledExactlyOnceWith(false);
  expect(view.getByRole("textbox",{name:"Filter 3"})).toBeTruthy();
  view.rerender(form(true));
  expect(view.getByRole("button",{name:"收起"}).getAttribute("aria-expanded")).toBe("true");
  view.rerender(form(false));
  view.rerender(form(true));
  expect(view.queryByRole("textbox",{name:"Filter 3"})).toBeNull();
  expect(change).toHaveBeenCalledTimes(1);
});
it("applies each collapse click in the same React batch", () => {
  const change = vi.fn();
  const fields = [0, 1, 2, 3].map(index => ({
    field: "q" + index, component: Input, props: { "aria-label": "Filter " + index },
  }));
  const view = render(<FilterForm fields={fields} cols={3} onCollapsedChange={change} />);
  const toggle = view.getByRole("button", { name: "展开" });

  act(() => {
    toggle.click();
    toggle.click();
  });

  expect(change.mock.calls).toEqual([[false], [true]]);
  expect(toggle.getAttribute("aria-expanded")).toBe("false");
  expect(view.queryByRole("textbox", { name: "Filter 3" })).toBeNull();
});
it("uses the accepted collapse state in a reentrant change callback", () => {
  const fields = [0, 1, 2, 3].map(index => ({
    field: "q" + index, component: Input, props: { "aria-label": "Filter " + index },
  }));
  const change = vi.fn(() => { if (change.mock.calls.length === 1) toggle.click(); });
  const view = render(<FilterForm fields={fields} cols={3} onCollapsedChange={change} />);
  const toggle = view.getByRole("button", { name: "展开" });

  fireEvent.click(toggle);

  expect(change.mock.calls).toEqual([[false], [true]]);
  expect(toggle.getAttribute("aria-expanded")).toBe("false");
});
it("remeasures the reserved action columns on viewport resize without ResizeObserver",()=>{
  vi.stubGlobal("ResizeObserver",undefined);
  let width=1200, actionsWidth=60;
  vi.spyOn(HTMLElement.prototype,"getBoundingClientRect").mockImplementation(function(this:HTMLElement){
    const size=this.matches(".c-grid") ? width : this.matches(".c-filter-form__action-slot") ? actionsWidth : 30;
    return {width:size,height:30,x:0,y:0,left:0,top:0,right:size,bottom:30,toJSON:()=>({})};
  });
  const fields=[0,1,2,3,4,5].map(n=>({field:"q"+n,component:Input,props:{"aria-label":"Filter "+n}}));
  const view=render(<FilterForm fields={fields} cols={6} actions={<button>Reset</button>}/>);
  expect(view.getAllByRole("textbox")).toHaveLength(5);
  width=600;
  actionsWidth=310;
  act(()=>window.dispatchEvent(new Event("resize")));
  expect(view.getAllByRole("textbox")).toHaveLength(2);
  width=1200;
  actionsWidth=60;
  act(()=>window.dispatchEvent(new Event("resize")));
  expect(view.getAllByRole("textbox")).toHaveLength(5);
});
it("cancels pending notifications on unmount",()=>{
  vi.useFakeTimers();
  const change=vi.fn(),view=render(<FilterForm fields={fields} fieldMap={fieldMap} onChange={change}/>);
  fireEvent.change(view.getByRole("textbox",{name:"Name"}),{target:{value:"Leaving"}});
  view.unmount();
  act(()=>vi.runAllTimers());
  expect(change).not.toHaveBeenCalled();
});

it("ignores a cached editor's late changes and Enter while hidden, then accepts fresh edits", () => {
  vi.useFakeTimers();
  const change = vi.fn(), notify = vi.fn();
  let edit: (value: string) => void = () => {};
  function Editor({ value, onChange, onKeyUp }: {
    value: string;
    onChange: (value: string) => void;
    onKeyUp: React.KeyboardEventHandler<HTMLInputElement>;
  }) {
    useLayoutEffect(() => { edit = onChange; }, [onChange]);
    return <input aria-label="Query" value={value} onKeyUp={onKeyUp}
      onChange={event => onChange(event.currentTarget.value)} />;
  }
  const fields = [{ field: "query", component: Editor }];
  const form = (mode: "visible" | "hidden") => <Activity mode={mode}>
    <FilterForm fields={fields} defaultValue={{ query: "Initial" }}
      onChange={change} onValueChange={notify} />
  </Activity>;
  const view = render(form("visible"));
  const input = view.getByRole("textbox", { name: "Query" }) as HTMLInputElement;
  fireEvent.change(input, { target: { value: "Before hiding" } });
  const lateEdit = edit;
  view.rerender(form("hidden"));

  act(() => lateEdit("Late result"));
  fireEvent.keyUp(input, { key: "Enter" });
  act(() => vi.runAllTimers());
  expect(change).not.toHaveBeenCalled();
  expect(notify.mock.calls).toEqual([[{ query: "Before hiding" }]]);

  view.rerender(form("visible"));
  expect(input.value).toBe("Before hiding");
  fireEvent.change(input, { target: { value: "Fresh edit" } });
  fireEvent.keyUp(input, { key: "Enter" });
  act(() => vi.runAllTimers());
  expect(change).toHaveBeenCalledExactlyOnceWith({ query: "Fresh edit" }, "query");
  expect(notify.mock.lastCall).toEqual([{ query: "Fresh edit" }]);
});

it("clears a previously absent Input field when the parent resets the model",()=>{
  const form=(value:Record<string,unknown>)=><FilterForm value={value} fieldMap={fieldMap} fields={fields}/>;
  const view=render(form({}));
  const input=view.getByRole("textbox",{name:"Name"}) as HTMLInputElement;
  fireEvent.change(input,{target:{value:"Atlas"}});
  view.rerender(form({person:{name:"Atlas"}}));
  view.rerender(form({}));
  expect(input.value).toBe("");
});
