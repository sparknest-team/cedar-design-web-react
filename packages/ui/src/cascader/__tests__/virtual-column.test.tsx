import {act,cleanup,fireEvent,render,within} from "@testing-library/react";
import {afterEach,expect,it,vi} from "vitest";
import {Cascader,CascaderPanel} from "../index";

afterEach(cleanup);
const options=Array.from({length:250},(_,value)=>({value,label:"Zone "+value,disabled:value===248}));
const viewport={height:64,estimatedSize:32,fixedSize:true,buffer:0};

it("moves focus across windows, skips disabled rows and commits the offscreen choice",()=>{
  const change=vi.fn();
  const view=render(<CascaderPanel options={options} virtualListProps={viewport} onChange={change}/>);
  expect(view.queryByTitle("Zone 249")).toBeNull();
  const first=view.getByTitle("Zone 0");
  act(()=>first.focus());
  fireEvent.keyDown(first,{key:"ArrowUp"});
  const last=view.getByTitle("Zone 249");
  expect(document.activeElement).toBe(last);
  fireEvent.keyDown(last,{key:"ArrowUp"});
  const next=view.getByTitle("Zone 247");
  expect(document.activeElement).toBe(next);
  fireEvent.keyDown(next,{key:"Enter"});
  expect(change).toHaveBeenCalledExactlyOnceWith(247);
});

it("opens the virtual window on the selected entry and follows an external selection without stealing focus",()=>{
  const view=render(<CascaderPanel options={options} virtualListProps={viewport} value={150}/>);
  expect(view.getByTitle("Zone 150").tabIndex).toBe(0);
  view.rerender(<CascaderPanel options={options} virtualListProps={viewport} value={201}/>);
  expect(view.getByTitle("Zone 201").tabIndex).toBe(0);
  expect(document.activeElement).toBe(document.body);
});

it("links a branch to its windowed child menu in the direct field and focuses the first enabled child",()=>{
  const children=options.map((item,index)=>({...item,disabled:index<130}));
  const view=render(<Cascader defaultOpen options={[{value:"branch",label:"Branch",children}]} virtualListProps={viewport}/>);
  const branch=view.getByTitle("Branch");
  act(()=>branch.focus());
  fireEvent.keyDown(branch,{key:"ArrowRight"});
  const menu=view.getByRole("menu",{name:"Branch"});
  expect(branch.getAttribute("aria-controls")).toBe(menu.id);
  expect(document.activeElement).toBe(within(menu).getByTitle("Zone 130"));
});

it("preserves one keyboard entry after manual scrolling and honors an explicit multiple viewport tab index",()=>{
  const view=render(<CascaderPanel multiple options={options} virtualListProps={{...viewport,tabIndex:2}}/>);
  const scroller=view.container.querySelector<HTMLElement>(".c-virtual-list")!;
  expect(scroller.tabIndex).toBe(2);
  fireEvent.scroll(scroller,{target:{scrollTop:3200}});
  const entries=view.container.querySelectorAll('[data-cascader-key][tabindex="0"]');
  expect(entries).toHaveLength(1);
  expect(entries[0].getAttribute("title")).toBe("Zone 100");
  expect(document.activeElement).toBe(document.body);
});
