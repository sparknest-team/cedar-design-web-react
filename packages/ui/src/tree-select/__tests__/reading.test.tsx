import {act,cleanup,fireEvent,render,waitFor} from "@testing-library/react";
import {createRef} from "react";
import {afterEach,expect,it,vi} from "vitest";
import {FormFieldContext} from "../../form/context";
import {TreeSelect,type TreeSelectInstance} from "../TreeSelect";
afterEach(cleanup);

it("inherits read mode and empty text and keeps the form label and descriptions on the reading group", () => {
  const read = vi.fn(({text}:{text:string}) => text);
  const field = (override?:boolean) => <FormFieldContext.Provider value={{readPretty:true,emptyText:"No depot",labelId:"name",descriptionId:"help",emptyValues:[0]}}>
    <label id="name">Depot</label><TreeSelect value={0} id="depot" aria-describedby="hint" readPretty={override} renderRead={read}/>
  </FormFieldContext.Provider>;
  const view = render(field());
  const group = view.getByRole("group",{name:"Depot"});
  expect(group.id).toBe("depot");
  expect(group.getAttribute("aria-describedby")).toBe("hint help");
  expect(read).toHaveBeenCalledWith({value:0,text:""});
  view.rerender(field(false));
  expect(view.getByRole("combobox",{name:"Depot"}).id).toBe("depot");
});

it("preserves the uncontrolled labeled selection on a round trip through read mode", async () => {
  const options = [{value:1,label:"North"},{value:2,label:"South"}];
  const read = vi.fn(({text}:{text:string}) => text);
  const view = render(<TreeSelect data={options} labelInValue defaultOpen/>);
  fireEvent.click(await view.findByText("South"));
  view.rerender(<TreeSelect data={options} labelInValue readPretty renderRead={read}/>);
  expect(view.getByRole("group").textContent).toBe("South");
  expect(read).toHaveBeenCalledWith({value:{value:2,label:"South"},text:"South"});
  view.rerender(<TreeSelect data={options} labelInValue/>);
  expect((view.getByRole("combobox") as HTMLInputElement).value).toBe("South");
  expect(view.queryByRole("tree")).toBeNull();
});

it("retires pending work on entering read mode and retains the last successful remote label", async () => {
  let finish!: (nodes:{value:string;label:string}[])=>void;
  const load = vi.fn().mockResolvedValueOnce([{value:"n",label:"North"}])
    .mockImplementationOnce(()=>new Promise(done=>{finish=done;}));
  const ref = createRef<TreeSelectInstance>();
  const props = {ref,data:load,value:"n"};
  const view = render(<TreeSelect {...props}/>);
  await waitFor(()=>expect((view.getByRole("combobox") as HTMLInputElement).value).toBe("North"));
  let pending!:Promise<void>;
  act(()=>{pending=ref.current!.refresh();});
  view.rerender(<TreeSelect {...props} readPretty/>);
  expect(load.mock.calls[1][1].signal.aborted).toBe(true);
  await act(async()=>{finish([{value:"n",label:"Old"}]);await pending;await ref.current!.refresh();});
  expect(load).toHaveBeenCalledTimes(2);
  expect(view.getByRole("group").textContent).toBe("North");
});

it("reports form changes and blur, clearing search only when retention is disabled", async () => {
  const notify = vi.fn(), changeQuery = vi.fn();
  const data = [{value:"s",label:"South"}];
  const field = (retain:boolean) => <FormFieldContext.Provider value={{notify}}>
    <TreeSelect filterable data={data} onInputValueChange={changeQuery} retainInputValue={retain}/>
  </FormFieldContext.Provider>;
  const view = render(field(true));
  const input = view.getByRole("combobox") as HTMLInputElement;
  fireEvent.change(input,{target:{value:"Sou"}});
  fireEvent.click(await view.findByText("South"));
  await waitFor(() => expect(notify).toHaveBeenCalledWith("change"));
  fireEvent.blur(input);
  expect(input.value).toBe("Sou");
  view.rerender(field(false));
  fireEvent.blur(input);
  expect(notify).toHaveBeenCalledWith("blur");
  expect(changeQuery).toHaveBeenLastCalledWith("");
  expect(input.value).toBe("");
});
