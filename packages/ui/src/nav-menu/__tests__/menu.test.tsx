import {act,cleanup,fireEvent,render,waitFor,within} from "@testing-library/react";
import {Activity,createRef} from "react";
import {afterEach,onTestFinished,expect,it,vi} from "vitest";
import {NavMenu,type NavMenuInstance,type NavMenuItemInstance,type NavMenuOption} from "..";

afterEach(cleanup);

it.each([undefined, "open", "closed"] as const)("respects application focus during Item open and close in %s roots", async mode => {
  const host = document.body.appendChild(document.createElement("div"));
  const root = mode ? host.attachShadow({mode}) : host;
  const container = root.appendChild(document.createElement("div"));
  const destination = createRef<HTMLButtonElement>();
  let redirect = true;
  const view = render(<><button ref={destination}>Destination</button>
    <NavMenu mode="horizontal" popupContainer={false}>
      <NavMenu.Item label="Filters" onOpenChange={() => {if (redirect) destination.current?.focus();}}
        content={({close}) => <button onClick={close}>Done</button>}/>
    </NavMenu></>, {container});
  onTestFinished(() => {view.unmount(); host.remove();});
  const active = () => mode ? (root as ShadowRoot).activeElement : document.activeElement;
  const entry = within(container).getByRole("menuitem", {name: "Filters"});
  act(() => entry.focus());
  await act(async () => fireEvent.keyDown(entry, {key: "ArrowDown"}));
  expect(active()).toBe(destination.current);
  const done = within(container).getByRole("button", {name: "Done"});
  act(() => done.focus());
  await act(async () => fireEvent.click(done));
  expect(active()).toBe(destination.current);

  redirect = false;
  act(() => entry.focus());
  await act(async () => fireEvent.keyDown(entry, {key: "ArrowDown"}));
  expect(active()).toBe(done);
  await act(async () => fireEvent.keyDown(done, {key: "Escape"}));
  expect(active()).toBe(entry);
});

const leaf={key:0,label:"Inbox"};
it.each([undefined, "open", "closed"] as const)("preserves Item selection callback focus in %s roots", async mode => {
  const host = document.body.appendChild(document.createElement("div"));
  const root = mode ? host.attachShadow({mode}) : host;
  const container = root.appendChild(document.createElement("div"));
  const destination = createRef<HTMLButtonElement>();
  const view = render(<><button ref={destination}>Destination</button>
    <NavMenu mode="horizontal" popupContainer={false}>
      <NavMenu.Item label="Mail" options={[leaf]} onSelect={() => destination.current?.focus()}/>
    </NavMenu></>, {container});
  onTestFinished(() => {view.unmount(); host.remove();});
  const menu = within(container);
  const entry = menu.getByRole("menuitem", {name: "Mail"});
  act(() => entry.focus());
  await act(async () => fireEvent.keyDown(entry, {key: "ArrowDown"}));
  await act(async () => fireEvent.keyDown(menu.getByRole("menuitem", {name: "Inbox"}), {key: "Enter"}));
  expect(entry.getAttribute("aria-expanded")).toBe("false");
  expect(mode ? (root as ShadowRoot).activeElement : document.activeElement).toBe(destination.current);
});

const options:NavMenuOption[]=[{key:"main",label:"Workspace",children:[
  {type:"group",label:"Messages",children:[leaf,{key:"locked",label:"Locked",disabled:true}]},
  {key:"archive",label:"Archive"}]},
  {key:"labs",label:"Labs",children:[{key:"new",label:"Experiments"}]}];

it("uses current root and item callbacks through retained handles and ignores suspended calls", () => {
  const root = createRef<NavMenuInstance>(), item = createRef<NavMenuItemInstance>();
  const old = vi.fn(), report = vi.fn();
  const menu = (mode: "visible" | "hidden", blocked: boolean, notify: typeof report) =>
    <Activity mode={mode}><NavMenu ref={root} onActiveItemChange={key => notify("active", key)}
      onCollapsedChange={next => notify("collapsed", next)}>
      <NavMenu.Item ref={item} name="mail" label="Mail" popupContainer={false}
        options={[{...leaf, disabled:blocked}]} onValueChange={key => notify("model", key)}
        onSelect={key => notify("select", key)} onOpenChange={next => notify("open", next)}/>
    </NavMenu></Activity>;
  const view = render(menu("visible", false, old));
  const retainedRoot = root.current!, retainedItem = item.current!;
  view.rerender(menu("visible", true, report));
  act(() => retainedItem.select(0));
  expect(report).not.toHaveBeenCalled();

  view.rerender(menu("visible", false, report));
  act(() => retainedRoot.setCollapsed(true));
  act(() => retainedItem.setOpen(true));
  act(() => retainedItem.select(0));
  expect(old).not.toHaveBeenCalled();
  expect(report.mock.calls).toEqual([
    ["collapsed", true], ["open", true], ["active", "mail"], ["model", 0], ["select", 0], ["open", false],
  ]);

  const operate = () => {
    retainedRoot.setActiveItem("elsewhere");
    retainedRoot.setCollapsed(false);
    retainedItem.setOpen(true);
    retainedItem.select(0);
  };
  view.rerender(menu("hidden", false, report));
  report.mockClear();
  act(operate);
  expect(report).not.toHaveBeenCalled();

  view.rerender(menu("visible", false, report));
  act(() => retainedRoot.setActiveItem("elsewhere"));
  expect(report).toHaveBeenCalledExactlyOnceWith("active", "elsewhere");
  view.unmount();
  act(operate);
  expect(report).toHaveBeenCalledTimes(1);
});

it("reveals the ancestors of the current leaf and keeps selection distinct from the active branch",()=>{
  const select=vi.fn();
  const view=render(<NavMenu options={options} defaultValue={0} onSelect={select}/>);
  const item=(name:string)=>view.getByRole("menuitem",{name});
  expect(item("Workspace").getAttribute("aria-expanded")).toBe("true");
  expect(item("Workspace").hasAttribute("aria-current")).toBe(false);
  expect(item("Inbox").getAttribute("aria-current")).toBe("page");
  fireEvent.click(item("Locked"));
  expect(select).not.toHaveBeenCalled();
  fireEvent.click(item("Archive"));
  expect(select.mock.lastCall?.[1]).toBe(options[0].children![1]);
  expect(item("Archive").getAttribute("aria-current")).toBe("page");
  expect(item("Inbox").hasAttribute("aria-current")).toBe(false);
});
it("emits typed keys and respects rejected controlled expansion and selection",()=>{
  const change=vi.fn(), expand=vi.fn();
  const menu=(keys:string[])=><NavMenu options={options} value="archive" expandedKeys={keys}
    onValueChange={change} onExpandedKeysChange={expand}/>;
  const view=render(menu([]));
  fireEvent.click(view.getByText("Workspace"));
  expect(expand).toHaveBeenLastCalledWith(["main"]);
  expect(view.queryByRole("menuitem",{name:"Inbox"})).toBeNull();
  view.rerender(menu(["main"]));
  fireEvent.click(view.getByText("Inbox"));
  expect(change).toHaveBeenLastCalledWith(0);
  expect(view.getByText("Archive").closest('[role="menuitem"]')?.getAttribute("aria-current")).toBe("page");
});
it("navigates grouped children in RTL and closes sibling branches in accordion mode",async()=>{
  const ref=createRef<NavMenuInstance>();
  const view=render(<NavMenu options={options} dir="rtl" accordion ref={ref}/>);
  const item=(name:string)=>view.getByRole("menuitem",{name});
  act(()=>item("Workspace").focus());
  await act(async()=>fireEvent.keyDown(item("Workspace"),{key:"ArrowLeft"}));
  expect(document.activeElement).toBe(item("Inbox"));
  fireEvent.keyDown(item("Inbox"),{key:"ArrowDown"});
  expect(document.activeElement).toBe(item("Archive"));
  fireEvent.keyDown(item("Archive"),{key:"ArrowRight"});
  expect(document.activeElement).toBe(item("Workspace"));
  expect(view.queryByText("Archive")).toBeNull();
  act(()=>ref.current!.showOption(0));
  fireEvent.click(item("Labs"));
  expect(view.queryByText("Archive")).toBeNull();
  expect(item("Experiments")).toBeTruthy();
});
it("maps business fields, filters hidden rows and rejects duplicate keys",()=>{
  const view=render(<NavMenu options={[{id:"a",title:"Tasks"},{id:"b",title:"Hidden",show:false}]}
    fieldNames={{key:"id",label:"title"}}/>);
  expect(within(view.getByRole("menu")).getAllByRole("menuitem")).toHaveLength(1);
  expect(view.getByText("Tasks")).toBeTruthy();
  expect(()=>view.rerender(<NavMenu options={[leaf,leaf]}/>)).toThrow(/duplicate key/);
});
it.each(["Enter"," ","ArrowDown"])("enters the horizontal popup with %s and restores focus on Escape",async key=>{
  const view=render(<NavMenu mode="horizontal" options={options}/>);
  const workspace=view.getByRole("menuitem",{name:"Workspace"});
  act(()=>workspace.focus());
  await act(async()=>fireEvent.keyDown(workspace,{key,keyCode:229}));
  expect(workspace.getAttribute("aria-expanded")).toBe("false");
  await act(async()=>fireEvent.keyDown(workspace,{key}));
  const inbox=view.getByRole("menuitem",{name:"Inbox"});
  expect(document.activeElement).toBe(inbox);
  await act(async()=>fireEvent.keyDown(inbox,{key:"Escape"}));
  expect(workspace.getAttribute("aria-expanded")).toBe("false");
  expect(document.activeElement).toBe(workspace);
});
it("keeps focus in a controlled popup when its owner rejects closing",async()=>{
  const change=vi.fn();
  const view=render(<NavMenu mode="horizontal" options={options} expandedKeys={["main"]} onExpandedKeysChange={change}/>);
  const inbox=view.getByRole("menuitem",{name:"Inbox"});
  act(()=>inbox.focus());
  await act(async()=>fireEvent.keyDown(inbox,{key:"Escape"}));
  expect(change).toHaveBeenLastCalledWith([]);
  expect(view.getByRole("menuitem",{name:"Workspace"}).getAttribute("aria-expanded")).toBe("true");
  expect(document.activeElement).toBe(inbox);
});
it("tracks named selection separately from panel visibility and preserves custom content between openings",async()=>{
  NavMenu.setPropsDefaults({defaultActiveItem:0});
  NavMenu.Item.setPropsDefaults({label:"Home"});
  onTestFinished(() => {
    NavMenu.setPropsDefaults({defaultActiveItem:undefined});
    NavMenu.Item.setPropsDefaults({label:undefined});
  });
  const changed=vi.fn();
  const view=render(<NavMenu onActiveItemChange={changed}>
    <NavMenu.Item name={0}/>
    <NavMenu.Item name="filters" label="Filters" content={({select})=><><input aria-label="Query"/><button onClick={()=>select("apply")}>Apply</button></>}/>
  </NavMenu>);
  const filters=view.getByRole("menuitem",{name:"Filters"});
  const home=view.getByRole("menuitem",{name:"Home"});
  expect(home.className).toContain("c-nav-menu--active");
  act(()=>filters.focus());
  await act(async()=>fireEvent.keyDown(filters,{key:"ArrowDown"}));
  const input=view.getByRole("textbox",{name:"Query"});
  expect(document.activeElement).toBe(input);
  expect(view.getByRole("dialog",{name:"Filters"})).toBeTruthy();
  expect(changed).not.toHaveBeenCalled();
  fireEvent.change(input,{target:{value:"stored"}});
  await act(async()=>fireEvent.click(view.getByRole("button",{name:"Apply"})));
  expect(changed).toHaveBeenLastCalledWith("filters");
  expect(filters.className).toContain("c-nav-menu--active");
  expect(filters.getAttribute("aria-expanded")).toBe("false");
  fireEvent.click(filters);
  expect((view.getByRole("textbox") as HTMLInputElement).value).toBe("stored");
  fireEvent.click(home);
  expect(filters.getAttribute("aria-expanded")).toBe("false");
  expect(changed).toHaveBeenLastCalledWith(0);
});
it("keeps controlled named selection independent from a child option value",()=>{
  const named=vi.fn(),picked=vi.fn();
  const view=render(<NavMenu activeItem="home" onActiveItemChange={named}>
    <NavMenu.Item name="home" label="Home"/>
    <NavMenu.Item name="mail" label="Mail" options={[leaf]} onSelect={picked}/>
  </NavMenu>);
  fireEvent.click(view.getByText("Mail"));
  fireEvent.click(view.getByRole("menuitem",{name:"Inbox"}));
  expect(named).toHaveBeenLastCalledWith("mail");
  expect(picked.mock.lastCall?.slice(0,2)).toEqual([0,leaf]);
  expect(view.getByRole("menuitem",{name:"Home"}).className).toContain("c-nav-menu--active");
});
it("validates named siblings after batched swaps and distinguishes string and numeric names",()=>{
  const menu=(a:string|number,b:string|number)=><NavMenu>
    <NavMenu.Item name={a} label="One"/><NavMenu.Item name={b} label="Two"/>
  </NavMenu>;
  const view=render(menu(1,"1"));
  view.rerender(menu("1",1));
  expect(()=>view.rerender(menu("same","same"))).toThrow(/duplicate name/);
});
it("moves hidden roots into a non-colliding More menu and restores focus after resizing",async()=>{
  const ref=createRef<NavMenuInstance>(), select=vi.fn();
  const last={key:"archive",label:"Archive"};
  const pages=[{key:"__nav_more",label:"Home"},{key:"mail",label:"Mail"},last];
  const view=render(<NavMenu mode="horizontal" ref={ref} options={pages} defaultValue="archive" overflowLabel="More" onSelect={select}/>);
  const nav=view.getByRole("navigation");
  let width=300;
  Object.defineProperty(nav,"clientWidth",{get:()=>width});
  for(const element of nav.querySelectorAll(".c-nav-menu__measure > div"))
    vi.spyOn(element,"getBoundingClientRect").mockReturnValue({width:70} as DOMRect);
  const item=(name:string)=>view.getByRole("menuitem",{name});
  act(()=>item("Archive").focus());
  width=145;
  act(()=>ref.current!.resize());
  expect(document.activeElement).toBe(item("More"));
  expect(item("More").className).toContain("c-nav-menu--active");
  expect(item("More").getAttribute("data-nav-key")).toBe("__nav_more_");
  await act(async()=>fireEvent.keyDown(item("More"),{key:"ArrowDown"}));
  expect(document.activeElement).toBe(item("Mail"));
  fireEvent.keyDown(item("Mail"),{key:"End"});
  expect(document.activeElement).toBe(item("Archive"));
  expect(item("Archive").getAttribute("aria-current")).toBe("page");
  await act(async()=>fireEvent.keyDown(item("Archive"),{key:"Enter"}));
  expect(select.mock.lastCall?.[1]).toBe(last);
  await waitFor(()=>expect(document.activeElement).toBe(item("More")));
  width=300;
  act(()=>ref.current!.resize());
  expect(view.queryByRole("menuitem",{name:"More"})).toBeNull();
  expect(document.activeElement).toBe(item("Home"));
  expect(item("Archive").getAttribute("aria-current")).toBe("page");
});

it("keeps focus in a controlled popup when the parent rejects closing it",async()=>{
  const change=vi.fn();
  const view=render(<NavMenu mode="horizontal" options={options} expandedKeys={["main"]} onExpandedKeysChange={change}/>);
  const archive=view.getByRole("menuitem",{name:"Archive"});
  act(()=>archive.focus());
  await act(async()=>fireEvent.keyDown(archive,{key:"Enter"}));
  await act(async()=>{await new Promise(resolve=>requestAnimationFrame(resolve));});
  expect(change).toHaveBeenLastCalledWith([]);
  expect(view.getByRole("menuitem",{name:"Workspace"}).getAttribute("aria-expanded")).toBe("true");
  expect(document.activeElement).toBe(archive);
});

it("navigates horizontal items and enters a submenu inside a shadow root", async () => {
  const host = document.body.appendChild(document.createElement("div"));
  const shadow = host.attachShadow({mode: "closed"});
  const container = shadow.appendChild(document.createElement("div"));
  onTestFinished(() => host.remove());
  render(<NavMenu mode="horizontal" responsive={false} popupContainer={false}
    options={options}/>, {container});
  const menu = within(container);
  const workspace = menu.getByRole("menuitem", {name: "Workspace"});
  const labs = menu.getByRole("menuitem", {name: "Labs"});
  act(() => workspace.focus());
  expect(shadow.activeElement).toBe(workspace);

  fireEvent.keyDown(workspace, {key: "ArrowRight"});
  expect(shadow.activeElement).toBe(labs);
  fireEvent.keyDown(labs, {key: "Home"});
  expect(shadow.activeElement).toBe(workspace);

  await act(async () => fireEvent.keyDown(workspace, {key: "ArrowDown"}));
  const inbox = menu.getByRole("menuitem", {name: "Inbox"});
  const archive = menu.getByRole("menuitem", {name: "Archive"});
  expect(shadow.activeElement).toBe(inbox);
  fireEvent.keyDown(inbox, {key: "ArrowDown"});
  expect(shadow.activeElement).toBe(archive);
  await act(async () => fireEvent.keyDown(archive, {key: "Escape"}));
  expect(shadow.activeElement).toBe(workspace);
  expect(workspace.getAttribute("aria-expanded")).toBe("false");
});

it("preserves focus chosen by a selection callback when the popup closes",async()=>{
  const destination=createRef<HTMLButtonElement>();
  const view=render(<><button ref={destination}>Destination</button>
    <NavMenu mode="horizontal" options={options} defaultExpandedKeys={["main"]} onSelect={()=>destination.current?.focus()}/>
  </>);
  const archive=view.getByRole("menuitem",{name:"Archive"});
  act(()=>archive.focus());
  await act(async()=>fireEvent.keyDown(archive,{key:"Enter"}));
  await act(async()=>{await new Promise(resolve=>requestAnimationFrame(resolve));});
  expect(view.getByRole("menuitem",{name:"Workspace"}).getAttribute("aria-expanded")).toBe("false");
  expect(document.activeElement).toBe(destination.current);
});
