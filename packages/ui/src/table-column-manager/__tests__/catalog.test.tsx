import {act, cleanup, renderHook} from "@testing-library/react";
import {afterEach, expect, it, vi} from "vitest";
import {useColumnCatalog, type CatalogOptions} from "../use-column-catalog";
import type {ColumnCatalog} from "../types";

afterEach(cleanup);
function deferred<T>() {
  let resolve!: (value: T) => void;
  let reject!: (error: Error) => void;
  const promise = new Promise<T>((done, fail) => {resolve = done; reject = fail;});
  return {resolve, reject, promise};
}
const items = (key: string): ColumnCatalog => [{dataIndex:key, title:key}];

it("lets local options supersede an outstanding load without launching another request", async () => {
  const task = deferred<ColumnCatalog>(), loadOptions = vi.fn(() => task.promise);
  const view = renderHook((props: CatalogOptions) => useColumnCatalog(props), {initialProps:{options:items("a"),loadOptions}});
  view.rerender({options:items("b"),loadOptions});
  await act(async () => task.resolve(items("old")));
  expect(view.result.current.catalog).toEqual(items("b"));
  expect(view.result.current.pending).toBe(false);
  expect(loadOptions).toHaveBeenCalledTimes(1);
});

it("retains the search lock after the catalog resolves and ignores an earlier search failure", async () => {
  const load = deferred<ColumnCatalog>(), first = deferred<void>(), second = deferred<void>();
  const remoteSearch = vi.fn().mockReturnValueOnce(first.promise).mockReturnValueOnce(second.promise);
  const loadOptions = () => load.promise, onLoadError = vi.fn();
  const view = renderHook(() => useColumnCatalog({loadOptions, remoteSearch, onLoadError}));
  act(() => {void view.result.current.search("old"); void view.result.current.search("new");});
  await act(async () => {load.resolve(items("ready")); first.reject(new Error("stale"));});
  expect(view.result.current.pending).toBe(true);
  expect(view.result.current.catalog).toEqual(items("ready"));
  expect(onLoadError).not.toHaveBeenCalled();
  const cause = new Error("current");
  await act(async () => second.reject(cause));
  expect(view.result.current.pending).toBe(false);
  expect(onLoadError).toHaveBeenCalledWith(cause,"search");
});

it("propagates explicit reload failures and suppresses notifications after unmount", async () => {
  const first = deferred<ColumnCatalog>(), second = deferred<ColumnCatalog>();
  const loadOptions = vi.fn().mockReturnValueOnce(first.promise).mockReturnValueOnce(second.promise);
  const onLoadError = vi.fn(), cause = new Error("reload failed");
  const view = renderHook(() => useColumnCatalog({loadOptions,onLoadError}));
  let reloaded!: Promise<void>;
  act(() => {reloaded = view.result.current.loadCatalog();});
  await act(async () => {second.reject(cause); await expect(reloaded).rejects.toBe(cause);});
  view.unmount();
  await act(async () => first.reject(new Error("disposed")));
  expect(onLoadError.mock.calls).toEqual([[cause,"catalog"]]);
});

it.each(["throw", "reject"] as const)("reports a load-error callback %s and keeps the operation results intact", async failure => {
  const catalogError = new Error("Catalog unavailable");
  const searchError = new Error("Search unavailable");
  const observerError = new Error("Load-error callback failed");
  const reportError = vi.fn();
  const loadOptions = vi.fn().mockResolvedValueOnce(items("initial"))
    .mockRejectedValueOnce(catalogError).mockResolvedValueOnce(items("recovered"));
  const remoteSearch = vi.fn().mockRejectedValueOnce(searchError).mockResolvedValueOnce(undefined);
  const onLoadError = vi.fn(() => {
    if (failure === "throw") throw observerError;
    return Promise.reject(observerError);
  });
  vi.stubGlobal("reportError",reportError);
  try {
    const view = renderHook(() => useColumnCatalog({loadOptions,remoteSearch,onLoadError}));
    await act(async()=>{});
    await act(async()=>{
      await expect(view.result.current.loadCatalog()).rejects.toBe(catalogError);
    });
    expect(view.result.current.catalog).toEqual(items("initial"));
    expect(view.result.current.pending).toBe(false);
    await act(async()=>{
      await expect(view.result.current.search("first")).resolves.toBeUndefined();
    });
    expect(view.result.current.pending).toBe(false);
    expect(onLoadError.mock.calls).toEqual([[catalogError,"catalog"],[searchError,"search"]]);
    expect(reportError.mock.calls).toEqual([[observerError],[observerError]]);
    await act(async()=>{
      await view.result.current.loadCatalog();
      await view.result.current.search("second");
    });
    expect(view.result.current.catalog).toEqual(items("recovered"));
    expect(view.result.current.pending).toBe(false);
    expect(remoteSearch.mock.calls).toEqual([["first"],["second"]]);
  } finally {
    vi.unstubAllGlobals();
  }
});
