import {act, cleanup, fireEvent, render} from "@testing-library/react";
import {afterEach, expect, it, vi} from "vitest";
import type {TreeNodeData, TreeNodeStatus} from "../../tree/model";
import {TreeSelectPanel} from "../TreeSelectPanel";

afterEach(() => {cleanup(); vi.useRealTimers();});
const names = {value:"id",label:"name",children:"items"};
const data = [{id:"root",name:"Depot",items:[{id:0,name:"North"}, {id:"0",name:"South"}, {id:"blocked",name:"Closed",disabled:true}]}];
const props = {data, keys:[], fieldNames:names, onChange:vi.fn(), empty:<p>No routes</p>};

it("retains ancestors for custom-field matches and immediately drops previously filtered rows", () => {
  vi.useFakeTimers();
  const view = render(<TreeSelectPanel {...props} query="north"/>);
  act(() => vi.advanceTimersByTime(100));
  expect(view.getByText("Depot")).toBeTruthy();
  expect(view.getByText("North")).toBeTruthy();
  expect(view.queryByText("South")).toBeNull();
  view.rerender(<TreeSelectPanel {...props} query="south"/>);
  expect(view.queryByText("North")).toBeNull();
  view.rerender(<TreeSelectPanel {...props} query="NORTH" caseSensitive/>);
  act(() => vi.advanceTimersByTime(100));
  expect(view.getByText("No routes")).toBeTruthy();
  view.rerender(<TreeSelectPanel {...props} query="0" searchFields={["value"]}/>);
  act(() => vi.advanceTimersByTime(100));
  expect(view.getAllByRole("treeitem")).toHaveLength(3);
});
it("uses the real checkbox cascade on branch label activation and skips disabled descendants", () => {
  const change = vi.fn();
  const view = render(<TreeSelectPanel {...props} treeCheckable onChange={change}/>);
  fireEvent.click(view.getByText("Depot"));
  expect(change).toHaveBeenLastCalledWith(["root",0,"0"]);
  view.rerender(<TreeSelectPanel {...props} keys={["root"]} treeCheckable onChange={change}/>);
  fireEvent.click(view.getByText("North"));
  expect(change).toHaveBeenLastCalledWith(["0"]);
  fireEvent.click(view.getByText("Closed"));
  expect(change).toHaveBeenCalledTimes(2);
});

it("honors custom matching before case rules and cancels scheduled filtering when bypassed or unmounted", () => {
  vi.useFakeTimers();
  const filter = vi.fn((_query:string, node:typeof data[number] | Record<string,unknown>) => node.id === 0);
  const view = render(<TreeSelectPanel {...props} query="unrelated" caseSensitive filterMethod={filter}/>);
  act(() => vi.advanceTimersByTime(100));
  expect(view.getByText("North")).toBeTruthy();
  expect(view.queryByText("South")).toBeNull();
  filter.mockClear();
  view.rerender(<TreeSelectPanel {...props} query="stale" filterMethod={filter}/>);
  view.rerender(<TreeSelectPanel {...props} query="stale" filterMethod={filter} disableFilter/>);
  expect(view.getByText("South")).toBeTruthy();
  act(() => vi.advanceTimersByTime(100));
  expect(filter).not.toHaveBeenCalled();
  view.rerender(<TreeSelectPanel {...props} query="retired" filterMethod={filter}/>);
  view.unmount();
  act(() => vi.advanceTimersByTime(100));
  expect(filter).not.toHaveBeenCalled();
});

it("renders node content with original data and live status while preserving the mapped label fallback", () => {
  const label = vi.fn((node:TreeNodeData, status:TreeNodeStatus) =>
    node.id === 0 ? <strong>{status.checked ? "Assigned" : "Available"}</strong> : null);
  const view = render(<TreeSelectPanel {...props} treeCheckable renderTreeLabel={label}
    renderTreeExtra={(node,status) => node.id === 0 && status.isLeaf && <small>Bay 4</small>}/>);
  expect(view.getByText("Depot")).toBeTruthy();
  expect(view.getByText("Available")).toBeTruthy();
  expect(view.getByText("Bay 4")).toBeTruthy();
  view.rerender(<TreeSelectPanel {...props} keys={[0]} treeCheckable renderTreeLabel={label}/>);
  expect(view.getByText("Assigned")).toBeTruthy();
  expect(label.mock.calls.some(([node,status]) => node === data[0].items[0] && status.checked)).toBe(true);
});

it("applies separate empty-state rules to header and footer while loading replaces the empty message", () => {
  vi.useFakeTimers();
  const layout = {header:"Routes",footer:"Choose a depot",dropdownClassName:["route-menu","compact"],
    dropdownStyle:{minWidth:200},renderLoader:() => <span>Fetching</span>};
  const view = render(<TreeSelectPanel {...props} {...layout} scrollbar={false}/>);
  expect(view.getByText("Routes")).toBeTruthy();
  expect(view.getByText("Choose a depot")).toBeTruthy();
  expect((view.container.querySelector(".route-menu.compact") as HTMLElement).style.minWidth).toBe("200px");
  expect(view.container.querySelector(".c-scrollbar-container")).toBeNull();
  view.rerender(<TreeSelectPanel {...props} {...layout} query="missing" showFooterOnEmpty/>);
  act(() => vi.advanceTimersByTime(100));
  expect(view.getByText("No routes")).toBeTruthy();
  expect(view.queryByText("Routes")).toBeNull();
  expect(view.getByText("Choose a depot")).toBeTruthy();
  view.rerender(<TreeSelectPanel {...props} {...layout} data={[]} loading showHeaderOnEmpty/>);
  expect(view.getByText("Fetching")).toBeTruthy();
  expect(view.getByText("Routes")).toBeTruthy();
  expect(view.queryByText("No routes")).toBeNull();
  expect(view.queryByText("Choose a depot")).toBeNull();
});
