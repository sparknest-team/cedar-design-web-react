import {act,cleanup,fireEvent,render,waitFor,within} from "@testing-library/react";
import {afterEach,expect,it,vi} from "vitest";
import {createRef} from "react";
import {Form, type FormInstance} from "../../form";
import {FormFieldContext} from "../../form/context";
import {Transfer} from "../Transfer";

afterEach(cleanup);
const data=[{value:"a",label:"Alpha"},{value:"b",label:"Beta"}];

it("keeps drafts local through cancellation and a rejected commit, then notifies the form once",async()=>{
  const notify=vi.fn(),change=vi.fn(),valueChange=vi.fn(),guard=vi.fn().mockReturnValueOnce(false).mockReturnValueOnce(true);
  const view=render(<FormFieldContext.Provider value={{editMode:"dblclick",notify}}>
    <Transfer data={data} aria-label="Edit targets" onValueChange={valueChange} onChange={change} beforeCommit={guard}/>
  </FormFieldContext.Provider>);
  const trigger=view.getByRole("button",{name:"Edit targets"});
  fireEvent.click(trigger);
  expect(view.queryByRole("dialog")).toBeNull();
  fireEvent.doubleClick(trigger);
  fireEvent.click(view.getByRole("checkbox",{name:"Alpha"}));
  fireEvent.keyDown(view.getByRole("dialog"),{key:"Escape"});
  expect(change).not.toHaveBeenCalled();
  expect(valueChange).not.toHaveBeenCalled();
  fireEvent.doubleClick(trigger);
  expect((view.getByRole("checkbox",{name:"Alpha"}) as HTMLInputElement).checked).toBe(false);
  fireEvent.click(view.getByRole("checkbox",{name:"Beta"}));
  const confirm=within(view.getByRole("dialog")).getByRole("button",{name:"确定"});
  fireEvent.click(confirm);
  await waitFor(()=>expect(guard).toHaveBeenCalledTimes(1));
  expect(valueChange).not.toHaveBeenCalled();
  expect(notify).not.toHaveBeenCalled();
  fireEvent.click(confirm);
  await waitFor(()=>expect(change).toHaveBeenCalledWith([{value:"b"}]));
  expect(valueChange).toHaveBeenCalledExactlyOnceWith([{value:"b"}]);
  expect(valueChange.mock.invocationCallOrder[0]).toBeLessThan(change.mock.invocationCallOrder[0]);
  expect(change.mock.invocationCallOrder[0]).toBeLessThan(notify.mock.invocationCallOrder[0]);
  expect(notify.mock.calls).toEqual([["change"]]);
});

it("commits the configured empty value and preserves null in read mode",async()=>{
  const emptyValue=vi.fn(()=>null),change=vi.fn(),read=vi.fn((_v:unknown,text:string)=>text);
  const props={data,defaultValue:[{value:"a",label:"Alpha"}],emptyText:"None",onChange:change};
  const view=render(<Transfer {...props} editMode="click" clearable emptyValue={emptyValue}/>);
  fireEvent.click(view.getByRole("button",{name:"Alpha"}));
  const panel=within(view.getByRole("dialog"));
  fireEvent.click(panel.getByRole("button",{name:"清空"}));
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(panel.getByRole("button",{name:"确定"}));
  await waitFor(()=>expect(change).toHaveBeenCalledWith(null));
  view.rerender(<Transfer {...props} readPretty renderRead={read}/>);
  expect(view.getByText("None")).toBeTruthy();
  expect(read).toHaveBeenCalledWith(null,"None");
});

it("keeps the outer draft open through menu pointer events and rename-dialog shortcuts",async()=>{
  const change=vi.fn();
  const view=render(<Transfer data={data} editMode="click" aria-label="Edit targets" onChange={change}
    defaultValue={[{value:"a"}]} targetOperation="menu" targetTitle="Targets"/>);
  fireEvent.click(view.getByRole("button",{name:"Edit targets"}));
  const outer=view.getByRole("dialog",{name:"Edit targets"});
  fireEvent.click(within(outer).getByRole("checkbox",{name:"Beta"}));
  const menuButton=within(outer).getByRole("region",{name:"Targets"}).querySelector("button.c-transfer-list-item-operation-btn")!;
  function rename() {
    fireEvent.click(menuButton);
    const command=view.getByText("重命名");
    fireEvent.pointerDown(command);
    fireEvent.click(command);
    return view.getByRole("textbox",{name:"名称"});
  }
  const first=rename();
  fireEvent.pointerDown(first);
  fireEvent.keyDown(first,{key:"Escape"});
  await waitFor(()=>expect(view.queryByRole("textbox",{name:"名称"})).toBeNull());
  expect(view.getByRole("dialog",{name:"Edit targets"})).toBe(outer);
  const second=rename();
  fireEvent.change(second,{target:{value:"Renamed"}});
  fireEvent.keyDown(second,{key:"Enter",ctrlKey:true});
  await waitFor(()=>expect(within(outer).getByRole("checkbox",{name:"Renamed"})).toBeTruthy());
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(within(outer).getByRole("button",{name:"确定"}));
  await waitFor(()=>expect(change).toHaveBeenCalledWith([{value:"a",label:"Renamed"},{value:"b"}]));
});

it("uses the same draft for consecutive target removals and source selection before confirmation", async () => {
  const change = vi.fn();
  const view = render(<Transfer editMode="click" defaultOpen aria-label="Edit targets"
    data={[...data, { value: "c", label: "Gamma" }, { value: "fixed", label: "Required", required: true }]}
    defaultValue={[{ value: "a" }, { value: "b" }, { value: "fixed" }]} onChange={change} />);
  const panel = within(view.getByRole("dialog"));
  const alpha = panel.getByRole("button", { name: /移回候选：Alpha|Remove Alpha/ });
  const beta = panel.getByRole("button", { name: /移回候选：Beta|Remove Beta/ });
  const gamma = panel.getByRole("checkbox", { name: "Gamma" });
  const confirm = panel.getByRole("button", { name: "确定" });

  await act(async () => {
    fireEvent.click(alpha);
    fireEvent.click(beta);
    fireEvent.click(gamma);
    expect(change).not.toHaveBeenCalled();
    fireEvent.click(confirm);
  });
  expect(change).toHaveBeenCalledExactlyOnceWith([{ value: "fixed" }, { value: "c" }]);
});

it("keeps form feedback on the transfer group when its editor opens outside the form root", async () => {
  const form = createRef<FormInstance>();
  const host = document.body.appendChild(document.createElement("div"));
  const root = host.attachShadow({ mode: "closed" });
  const container = root.appendChild(document.createElement("div"));
  const popup = document.body.appendChild(document.createElement("div"));
  const advice = popup.appendChild(document.createElement("p"));
  advice.id = "transfer-advice";
  const searchHint = popup.appendChild(document.createElement("p"));
  searchHint.id = "transfer-search-advice";
  const model = { targets: [] };
  const field = (help?: string) => <Form ref={form} model={model}>
    <Form.Item field="targets" label="Reviewers" help={help}>
      <Transfer data={data} editMode="click" open popupContainer={popup} showSearch
        aria-label="Reviewers" aria-describedby={advice.id}
        sourceSearchProps={{ "aria-describedby": searchHint.id }} />
    </Form.Item>
  </Form>;
  const view = render(field("Choose at least one reviewer"), { container });
  try {
    const dialog = within(popup).getByRole("dialog", { name: "Reviewers" });
    const group = within(dialog).getByRole("group", { name: "Reviewers" });
    const search = within(group).getAllByRole("searchbox")[0];
    const option = within(group).getByRole("checkbox", { name: "Alpha" });
    const description = dialog.getAttribute("aria-describedby")!;
    const feedbackId = description.split(" ")[1];
    expect(document.getElementById(feedbackId)?.textContent).toBe("Choose at least one reviewer");
    expect(group.getAttribute("aria-describedby")).toBe(description);
    expect(search.getAttribute("aria-describedby")).toBe(searchHint.id);
    expect(option.hasAttribute("aria-describedby")).toBe(false);

    await act(async () => { form.current!.setFields({ targets: { message: "These reviewers are unavailable" } }); });
    expect(group.getAttribute("aria-describedby")).toBe(description);
    expect(document.getElementById(feedbackId)?.textContent).toBe("These reviewers are unavailable");
    await act(async () => { form.current!.clearValidate(); });
    view.rerender(field());
    expect(group.getAttribute("aria-describedby")).toBe(advice.id);
    expect(document.getElementById(feedbackId)).toBeNull();
  } finally {
    view.unmount();
    host.remove();
    popup.remove();
  }
});
