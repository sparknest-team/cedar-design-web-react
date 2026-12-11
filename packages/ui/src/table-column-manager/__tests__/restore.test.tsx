import {act, cleanup, renderHook} from "@testing-library/react";
import {afterEach, expect, it, vi} from "vitest";
import {useTableColumnManager} from "../use-table-column-manager";
import type {ColumnDefinition, ColumnDefinitionSearchResult, ColumnDefinitionSource, ManagedTableColumn} from "../types";

afterEach(cleanup);
const defaults: ManagedTableColumn[] = [{dataIndex:"id",title:"ID",manager:{required:true},fixed:"left"}];
const saved = (key: string) => ({version:2,items:[{dataIndex:key,width:131},{dataIndex:key}]});
function pending<T>() {
  let resolve!: (value:T) => void;
  const promise = new Promise<T>(done => {resolve = done;});
  return {resolve,promise};
}
it("restores remote columns once per key, reinstates required defaults and opens with saved widths", async () => {
  const columnSource = {search:vi.fn(),resolve:vi.fn(async () => [{dataIndex:"qty",title:"Quantity"}])};
  const view = renderHook(() => useTableColumnManager({defaultColumns:defaults,columnSource}));
  await act(async () => view.result.current.restore(saved("qty")));
  expect(columnSource.resolve.mock.calls).toEqual([[["qty"]]]);
  expect(view.result.current.columns[1]).toMatchObject({dataIndex:"qty",title:"Quantity",width:131});
  act(() => view.result.current.open());
  expect(view.result.current.managerProps.value).toEqual([{dataIndex:"id",fixed:"left"},{dataIndex:"qty",width:131}]);
});
it("retains a local edit over a late restore and leaves current columns intact on resolution failure", async () => {
  const old = pending<ColumnDefinition[]>();
  const error = new Error("network");
  const resolve = vi.fn().mockReturnValueOnce(old.promise).mockRejectedValueOnce(error);
  const columnSource = {resolve,search:vi.fn()};
  const view = renderHook(() => useTableColumnManager({defaultColumns:defaults,columnSource}));
  let running!: Promise<void>;
  act(() => {running = view.result.current.restore(saved("old")); view.result.current.handleColumnResize("id",92);});
  await act(async () => {old.resolve([{dataIndex:"old",title:"Old"}]); await running;});
  await act(async () => {await expect(view.result.current.restore(saved("other"))).rejects.toBe(error);});
  expect(view.result.current.state.items).toEqual([{dataIndex:"id",fixed:"left",width:92}]);
});
it("keeps only the most recent search page and never follows a next cursor automatically", async () => {
  const old = pending<ColumnDefinitionSearchResult>();
  const search = vi.fn().mockReturnValueOnce(old.promise).mockResolvedValueOnce({items:[{dataIndex:"new",title:"New"}],nextCursor:"later"});
  const columnSource = {resolve:vi.fn(),search};
  const view = renderHook(() => useTableColumnManager({defaultColumns:defaults,columnSource}));
  let first!: Promise<unknown>;
  act(() => {first = view.result.current.managerProps.loadOptions!();});
  await act(async () => view.result.current.managerProps.remoteSearch!("new"));
  await act(async () => {old.resolve({items:[{dataIndex:"old",title:"Old"}]}); await first;});
  expect(search.mock.calls).toEqual([[{keyword:""}],[{keyword:"new"}]]);
  expect(view.result.current.managerProps.options).toEqual([{dataIndex:"new",title:"New"},{dataIndex:"id",title:"ID",required:true}]);
});
it("keeps the newer restore when an earlier resolution finishes last", async () => {
  const first = pending<ColumnDefinition[]>(), second = pending<ColumnDefinition[]>();
  const columnSource = {resolve:vi.fn().mockReturnValueOnce(first.promise).mockReturnValueOnce(second.promise), search:vi.fn()};
  const view = renderHook(() => useTableColumnManager({defaultColumns:defaults,columnSource}));
  let a!: Promise<void>, b!: Promise<void>;
  act(() => {a = view.result.current.restore(saved("a")); b = view.result.current.restore(saved("b"));});
  await act(async () => {second.resolve([{dataIndex:"b",title:"B"}]); await b;});
  await act(async () => {first.resolve([{dataIndex:"a",title:"A"}]); await a;});
  expect(view.result.current.columns.map(column => column.dataIndex)).toEqual(["id","b"]);
  expect(view.result.current.managerProps.options).not.toContainEqual({dataIndex:"a",title:"A"});
});
it("uses the active source and catalog when an earlier restore callback is retained", async () => {
  const oldSource = {search:vi.fn(),resolve:vi.fn(async () => [{dataIndex:"qty",title:"Old quantity"}])};
  const newSource = {search:vi.fn(),resolve:vi.fn(async () => [{dataIndex:"qty",title:"Current quantity"}])};
  const view = renderHook(
    ({columnSource}) => useTableColumnManager({defaultColumns:defaults,columnSource}),
    {initialProps:{columnSource:oldSource}},
  );
  const restore = view.result.current.restore;
  view.rerender({columnSource:newSource});
  await act(async () => restore(saved("qty")));
  expect(oldSource.resolve).not.toHaveBeenCalled();
  expect(newSource.resolve).toHaveBeenCalledExactlyOnceWith(["qty"]);
  expect(view.result.current.columns[1]).toMatchObject({dataIndex:"qty",title:"Current quantity",width:131});
});

it("uses the replacement column source for catalog commands retained by the caller", async () => {
  const oldSearch = pending<ColumnDefinitionSearchResult>();
  const oldSource = { search: vi.fn(() => oldSearch.promise), resolve: vi.fn() };
  const newSource = { search: vi.fn(async ({ keyword }: { keyword: string }) => ({
    items: [{ dataIndex: "qty", title: keyword ? "Matched quantity" : "Current quantity" }],
  })), resolve: vi.fn() };
  const view = renderHook<ReturnType<typeof useTableColumnManager>, { columnSource: ColumnDefinitionSource }>(
    ({ columnSource }) => useTableColumnManager({ defaultColumns: defaults, columnSource }),
    { initialProps: { columnSource: oldSource } },
  );
  const { loadOptions, remoteSearch } = view.result.current.managerProps;
  let previous!: Promise<unknown>;
  act(() => { previous = loadOptions!(); });
  view.rerender({ columnSource: newSource });

  await act(async () => {
    expect(await loadOptions!()).toContainEqual({ dataIndex: "qty", title: "Current quantity" });
    await remoteSearch!("quantity");
  });
  await act(async () => {
    oldSearch.resolve({ items: [{ dataIndex: "old", title: "Retired column" }] });
    await previous;
  });
  expect(oldSource.search).toHaveBeenCalledExactlyOnceWith({ keyword: "" });
  expect(newSource.search.mock.calls).toEqual([[{ keyword: "" }], [{ keyword: "quantity" }]]);
  expect(view.result.current.managerProps.options).toContainEqual({ dataIndex: "qty", title: "Matched quantity" });
  expect(view.result.current.managerProps.options).not.toContainEqual({ dataIndex: "old", title: "Retired column" });
});
