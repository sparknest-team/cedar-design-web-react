import {act, cleanup, fireEvent, render, waitFor, within} from "@testing-library/react";
import {createRef} from "react";
import {afterEach, expect, it, vi} from "vitest";
import {TableColumnManager, type TableColumnManagerInstance} from "../TableColumnManager";
import {useTableColumnManager} from "../use-table-column-manager";
import type { ColumnDefinitionSource } from "../types";

afterEach(cleanup);
const defaults = [{dataIndex:"id",title:"ID",manager:{required:true},width:80}];
const definitions = [{dataIndex:"qty",title:"Quantity"}];
function OrderColumns() {
  const manager = useTableColumnManager({defaultColumns:defaults,columnDefinitions:definitions});
  return <>
    <button onClick={manager.open}>Manage</button>
    <button onClick={() => manager.handleColumnResize("id",128)}>Resize</button>
    <output>{JSON.stringify(manager.state.items)}</output>
    <TableColumnManager ref={manager.managerRef} {...manager.managerProps} drawerTitle="Order columns"/>
  </>;
}
it("discards a canceled draft on reopening and applies confirmed items with the resized width", async () => {
  const view = render(<OrderColumns/>);
  const output = view.getByRole("status");
  fireEvent.click(view.getByText("Resize"));
  const initial = [{dataIndex:"id",width:128}];
  expect(JSON.parse(output.textContent!)).toEqual(initial);
  for (const save of [false,true]) {
    fireEvent.click(view.getByText("Manage"));
    const drawer = within(view.getByRole("dialog",{name:"Order columns"}));
    const quantity = drawer.getByRole("checkbox",{name:"Quantity"}) as HTMLInputElement;
    expect(quantity.checked).toBe(false);
    fireEvent.click(quantity);
    expect(JSON.parse(output.textContent!)).toEqual(initial);
    fireEvent.click(drawer.getByRole("button",{name:save ? "确定" : "取消"}));
    await waitFor(() => expect(view.queryByRole("dialog")).toBeNull());
    expect(JSON.parse(output.textContent!)).toEqual(save ? [...initial,{dataIndex:"qty"}] : initial);
  }
});

it("delivers the column result before the close request and respects parent-controlled visibility", async () => {
  const events: string[] = [];
  const view = render(<TableColumnManager open drawerTitle="Manage invoice" columns={defaults} value={[{dataIndex:"id"}]}
    onConfirm={result => events.push(result.columns[0].dataIndex!)} onOpenChange={open => events.push(String(open))}/>);
  const drawer = view.getByRole("dialog",{name:"Manage invoice"});
  fireEvent.click(within(drawer).getByRole("button",{name:"确定"}));
  await waitFor(() => expect(events).toEqual(["id","false"]));
  expect(view.getByRole("dialog")).toBe(drawer);
});

it("loads asynchronous candidates on first opening and after replacing the source", async () => {
  const columnSource = {
    search: async () => ({ items: definitions }),
    resolve: async () => definitions,
  };
  function RemoteColumns({ columnSource }: { columnSource: ColumnDefinitionSource }) {
    const manager = useTableColumnManager({ defaultColumns: defaults, columnSource });
    return <>
      <button onClick={manager.open}>Manage remote columns</button>
      <TableColumnManager {...manager.managerProps} drawerTitle="Remote columns" />
    </>;
  }
  const view = render(<RemoteColumns columnSource={columnSource} />);
  fireEvent.click(view.getByRole("button", { name: "Manage remote columns" }));
  const drawer = within(view.getByRole("dialog", { name: "Remote columns" }));
  expect(await drawer.findByRole("checkbox", { name: "Quantity" })).toBeTruthy();
  const replacement = {
    search: vi.fn(async () => ({ items: [{ dataIndex: "weight", title: "Weight" }] })),
    resolve: async () => [],
  };
  view.rerender(<RemoteColumns columnSource={replacement} />);
  expect(await drawer.findByRole("checkbox", { name: "Weight" })).toBeTruthy();
  expect(drawer.queryByRole("checkbox", { name: "Quantity" })).toBeNull();
  expect(replacement.search).toHaveBeenCalledExactlyOnceWith({ keyword: "" });
});

it("reloads the current catalog through a method saved before the loader changes", async () => {
  const ref = createRef<TableColumnManagerInstance>();
  const previous = vi.fn(async () => [{ dataIndex: "old", title: "Retired column" }]);
  const current = vi.fn()
    .mockResolvedValueOnce([{ dataIndex: "qty", title: "Current quantity" }])
    .mockResolvedValueOnce([{ dataIndex: "qty", title: "Reloaded quantity" }]);
  const view = render(<TableColumnManager ref={ref} inline loadOptions={previous} />);
  expect(await view.findByRole("checkbox", { name: "Retired column" })).toBeTruthy();
  const reload = ref.current!.loadCatalog;
  view.rerender(<TableColumnManager ref={ref} inline loadOptions={current} />);
  expect(await view.findByRole("checkbox", { name: "Current quantity" })).toBeTruthy();

  await act(reload);
  expect(view.getByRole("checkbox", { name: "Reloaded quantity" })).toBeTruthy();
  expect(view.queryByRole("checkbox", { name: "Retired column" })).toBeNull();
  expect(previous).toHaveBeenCalledTimes(1);
  expect(current).toHaveBeenCalledTimes(2);
});
