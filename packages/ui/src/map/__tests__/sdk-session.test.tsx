import {expect,it,vi} from "vitest";
import type {MapSdk,MapSdkSearchCompletion} from "../sdk";
import {startMapSession} from "../sdk-session";

function fixture() {
  const controller=new AbortController(), events:string[]=[];
  const callbacks:MapSdkSearchCompletion[]=[];
  class Point {
    constructor(readonly lng:number, readonly lat:number){}
    getLng(){return this.lng;}
    getLat(){return this.lat;}
  }
  let listener=()=>{};
  class Canvas {
    getCenter(){return new Point(0,15);}
    setCenter(){}
    on(_name:string,fn:()=>void){listener=fn;events.push("on");}
    off(){events.push("off");}
    destroy(){events.push("map");}
  }
  class Search {
    destroy(){events.push("service");}
    search(_query:string,complete:MapSdkSearchCompletion){callbacks.push(complete);}
    geocoder(){return {};}
  }
  const sdk:MapSdk={MapService:{init:vi.fn()},LngLat:Point,Map:Canvas,SearchService:Search};
  const moved=vi.fn(),cleanupError=vi.fn();
  const options={sdk,type:"google" as const,key:"fixture",geocoderUrl:"/geo",container:document.createElement("div"),
    center:()=>[1,2] as const,moved,cleanupError};
  return {controller,events,sdk,options,callbacks,move:()=>listener()};
}
it("releases listeners, service and map once and ignores callbacks retained after abort",async()=>{
  const f=fixture(),session=startMapSession(f.options,f.controller.signal);
  await session.ready;
  f.move();
  expect(f.options.moved).toHaveBeenCalledWith([0,15]);
  f.controller.abort();
  session.dispose();f.move();
  expect(f.events).toEqual(["on","off","service","map"]);
  expect(f.options.moved).toHaveBeenCalledTimes(1);
});
it("does not construct a map after a suspended SDK init is replaced",async()=>{
  const f=fixture();
  let resolve!:()=>void;
  f.sdk.MapService.init=()=>new Promise<void>(done=>{resolve=done;});
  const create=vi.fn();
  f.sdk.Map=class extends f.sdk.Map {constructor(...args:ConstructorParameters<MapSdk["Map"]>){super(...args);create();}};
  const session=startMapSession(f.options,f.controller.signal);
  f.controller.abort();resolve();await session.ready;
  expect(create).not.toHaveBeenCalled();
});
it("disposes partial initialization when the search constructor fails",async()=>{
  const f=fixture();
  f.sdk.SearchService=class extends f.sdk.SearchService {constructor(...args:ConstructorParameters<MapSdk["SearchService"]>){super(...args);throw Error("search unavailable");}};
  await expect(startMapSession(f.options,f.controller.signal).ready).rejects.toThrow("search unavailable");
  expect(f.events).toEqual(["map"]);
});
it("releases all SDK resources when the adapter and the error callback throw", async () => {
  const f = fixture();
  const detachError = new Error("SDK listener cleanup failed");
  const callbackError = new Error("Application error handler failed");
  const report = vi.fn();
  vi.stubGlobal("reportError", report);
  try {
    f.sdk.Map = class extends f.sdk.Map {
      off() { super.off?.("moveend", () => {}); throw detachError; }
    };
    const eventsAtCallback: string[][] = [];
    f.options.cleanupError.mockImplementation(() => {
      eventsAtCallback.push([...f.events]);
      throw callbackError;
    });
    const session = startMapSession(f.options, f.controller.signal);
    await session.ready;
    session.dispose();
    expect(f.events).toEqual(["on", "off", "service", "map"]);
    expect(eventsAtCallback).toEqual([f.events]);
    expect(f.options.cleanupError).toHaveBeenCalledExactlyOnceWith(detachError);
    await Promise.resolve();
    expect(report).toHaveBeenCalledExactlyOnceWith(callbackError);
  } finally { vi.unstubAllGlobals(); }
});
it("publishes only the latest explicit search once and ignores cancelled results",async()=>{
  const f=fixture(),session=startMapSession(f.options,f.controller.signal),publish=vi.fn();
  await session.ready;
  await session.search("a",publish);
  await session.search("ab",publish);
  for(const done of [f.callbacks[0],f.callbacks[1],f.callbacks[1]])done({list:[]},0);
  await session.search("abc",publish);session.cancelSearch();f.callbacks[2]({list:[]},0);
  expect(publish).toHaveBeenCalledTimes(1);
  f.controller.abort();
});
