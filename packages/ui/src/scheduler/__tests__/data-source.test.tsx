import {act,cleanup,renderHook,waitFor} from "@testing-library/react";
import {afterEach,expect,it,vi} from "vitest";
import {useSchedulerDataSource,type SchedulerRequestEvents} from "../use-data-source";
import type {SchedulerEvent} from "../core";
afterEach(cleanup);
const range=(day:number)=>({start:new Date(2026,8,day),end:new Date(2026,8,day+1)});
const item=(id:string):SchedulerEvent=>({id,title:id,start:new Date(2026,8,9,8),end:new Date(2026,8,9,9)});
function deferred(){
  let resolve!:(rows:SchedulerEvent[])=>void;
  const promise=new Promise<SchedulerEvent[]>(done=>{resolve=done;});
  return {promise,resolve};
}
it("aborts obsolete queries and ignores their late results, including after unmount",async()=>{
  const a=deferred(),b=deferred();
  const requestEvents=vi.fn<SchedulerRequestEvents>().mockReturnValueOnce(a.promise).mockReturnValueOnce(b.promise);
  const view=renderHook(({day})=>useSchedulerDataSource({requestEvents,range:range(day)}),{initialProps:{day:8}});
  view.rerender({day:9});
  expect(requestEvents.mock.calls[0][0].signal.aborted).toBe(true);
  await act(async()=>a.resolve([item("old")]));
  expect(view.result.current.loading).toBe(true);
  view.unmount();
  expect(requestEvents.mock.calls[1][0].signal.aborted).toBe(true);
  await act(async()=>b.resolve([item("unmounted")]));
});
it("caches normalized resource queries, isolates dates, and lets local edits supersede refresh",async()=>{
  const original=item("first"),requestEvents=vi.fn<SchedulerRequestEvents>().mockResolvedValue([original]);
  const view=renderHook(({day,ids})=>useSchedulerDataSource({requestEvents,range:range(day),resourceIds:ids}),{initialProps:{day:8,ids:["b","a","b"]}});
  await waitFor(()=>expect(view.result.current.events).toHaveLength(1));
  view.rerender({day:8,ids:["a","b"]});
  expect(requestEvents).toHaveBeenCalledTimes(1);
  expect(requestEvents.mock.calls[0][0].resourceIds).toEqual(["a","b"]);
  (original.start as Date).setFullYear(2000);
  view.rerender({day:9,ids:["a","b"]});
  await waitFor(()=>expect(view.result.current.loading).toBe(false));
  view.rerender({day:8,ids:["a","b"]});
  expect(requestEvents).toHaveBeenCalledTimes(2);
  expect((view.result.current.events[0].start as Date).getFullYear()).toBe(2026);
  const stale=deferred();requestEvents.mockReturnValueOnce(stale.promise);
  let refresh!:Promise<boolean>;
  act(()=>{refresh=view.result.current.refresh();view.result.current.setEvents([item("local")]);});
  await act(async()=>{stale.resolve([]);expect(await refresh).toBe(false);});
  expect(view.result.current.events[0].id).toBe("local");
});
it("rejects duplicate ids atomically and can retry",async()=>{
  const requestEvents=vi.fn<SchedulerRequestEvents>().mockResolvedValueOnce([item("a"),item("a")]).mockResolvedValueOnce([item("fixed")]);
  const view=renderHook(()=>useSchedulerDataSource({requestEvents,range:range(8)}));
  await waitFor(()=>expect(view.result.current.error).toBeInstanceOf(Error));
  expect(view.result.current.events).toEqual([]);
  await act(async()=>{expect(await view.result.current.refresh()).toBe(true);});
  expect(view.result.current.events[0].id).toBe("fixed");
});
it("refreshes the current range and provider through a retained handle", async () => {
  const old = vi.fn<SchedulerRequestEvents>().mockResolvedValue([item("old")]);
  const fresh = vi.fn<SchedulerRequestEvents>().mockResolvedValue([item("fresh")]);
  const view = renderHook(({provider, day}) => useSchedulerDataSource({requestEvents: provider, range: range(day)}),
    {initialProps: {provider: old, day: 8}});
  const refresh = view.result.current.refresh;
  await waitFor(() => expect(view.result.current.events[0]?.id).toBe("old"));

  view.rerender({provider: fresh, day: 9});
  await act(async () => { expect(await refresh()).toBe(true); });

  expect(old).toHaveBeenCalledTimes(1);
  expect(fresh).toHaveBeenCalledTimes(2);
  expect(fresh.mock.lastCall?.[0]).toMatchObject(range(9));
  expect(view.result.current.events[0]?.id).toBe("fresh");
  expect(view.result.current.loadedRange).toEqual(range(9));
});
it("invalidates cached windows when the provider changes and leaves disabled ranges empty",async()=>{
  const old=vi.fn<SchedulerRequestEvents>().mockResolvedValue([item("old")]);
  const fresh=vi.fn<SchedulerRequestEvents>().mockResolvedValue([item("fresh")]);
  const view=renderHook(({provider,enabled})=>useSchedulerDataSource({requestEvents:provider,range:range(8),enabled}),
    {initialProps:{provider:old,enabled:true}});
  await waitFor(()=>expect(view.result.current.events[0]?.id).toBe("old"));
  view.rerender({provider:fresh,enabled:false});
  expect(view.result.current.events).toEqual([]);
  expect(view.result.current.loadedRange).toBeUndefined();
  expect(fresh).not.toHaveBeenCalled();
  view.rerender({provider:fresh,enabled:true});
  await waitFor(()=>expect(view.result.current.events[0]?.id).toBe("fresh"));
});
it("evicts the least recently used window and enforces cache expiration",async()=>{
  let now=10_000;
  const clock=vi.spyOn(Date,"now").mockImplementation(()=>now);
  const requestEvents=vi.fn<SchedulerRequestEvents>().mockResolvedValue([item("entry")]);
  try{
    const view=renderHook(({day})=>useSchedulerDataSource({requestEvents,range:range(day),cacheTime:100,maxCacheEntries:2}),{initialProps:{day:8}});
    await waitFor(()=>expect(view.result.current.events.length).toBe(1));
    for(const day of [9,8,10,9]){
      view.rerender({day});
      await waitFor(()=>expect(view.result.current.loadedRange).toEqual(range(day)));
    }
    expect(requestEvents).toHaveBeenCalledTimes(4);
    now+=101;
    view.rerender({day:10});
    await waitFor(()=>expect(view.result.current.loadedRange).toEqual(range(10)));
    expect(requestEvents).toHaveBeenCalledTimes(5);
  }finally{clock.mockRestore();}
});
