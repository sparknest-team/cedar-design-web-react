import {createRef} from "react";
import {act,cleanup,fireEvent,render,waitFor} from "@testing-library/react";
import {afterEach,expect,it,vi} from "vitest";
import {FormFieldContext} from "../../form/context";
import {Map as CedarMap,MapSelect,mapProps,mapSelectProps,type MapInstance,type MapSelectInstance,type MapSdk,type MapSdkLngLat,type MapSdkMapOptions,type MapSdkSearchCompletion} from "..";

afterEach(cleanup);
function adapter(){
  let point:MapSdkLngLat,listener=()=>{};
  const init=vi.fn(),destroy=vi.fn();
  class Position{
    constructor(private lng:number,private lat:number){}
    getLng(){return this.lng;}
    getLat(){return this.lat;}
  }
  const geocode=vi.fn(async(lng:number,lat:number)=>({address:lng+","+lat}));
  const sdk:MapSdk={LngLat:Position,MapService:{init},
    Map:class{
      constructor(options:MapSdkMapOptions){point=options.center;}
      setCenter(next:MapSdkLngLat){point=next;listener();}
      getCenter(){return point;}
      on(_name:string,callback:()=>void){listener=callback;}
      off(){listener=()=>{};}
      destroy=destroy;
    },SearchService:class{geocoder=geocode;search(){}},
  };
  return {sdk,init,destroy,geocode,drag(lng:number,lat:number){point=new Position(lng,lat);listener();},center:()=>[point.getLng(),point.getLat()]};
}
it("initializes with aliased zero coordinates and returns to the controlled center after a rejected drag",async()=>{
  const a=adapter(),init=vi.fn(),change=vi.fn(),loaded=vi.fn();
  render(<CedarMap sdk={a.sdk} value={{x:0,y:20,address:"Office",tenant:4}} valueKeyAlias={{longitude:"x",latitude:"y"}}
    onInit={init} onValueChange={change} onLoadedAddress={loaded}/>);
  await waitFor(()=>expect(init).toHaveBeenCalledTimes(1));
  expect(init.mock.calls[0][1].address).toBe("Office");
  await act(async()=>a.drag(3,40));
  expect(change).toHaveBeenCalledWith(expect.objectContaining({x:3,y:40,tenant:4,address:"3,40"}));
  expect(a.center()).toEqual([0,20]);
  expect(loaded).toHaveBeenCalledTimes(1);
});
it("commits geolocation when the SDK sets its center without emitting moveend", async () => {
  const a = adapter(), changed = vi.fn(), loaded = vi.fn();
  a.sdk.Map = class extends a.sdk.Map {
    setCenter(_next: MapSdkLngLat) {}
  };
  const original = Object.getOwnPropertyDescriptor(navigator, "geolocation");
  Object.defineProperty(navigator, "geolocation", {configurable:true, value:{
    getCurrentPosition(success: PositionCallback) {
      success({coords:{longitude:0, latitude:16}} as GeolocationPosition);
    },
  }});
  try {
    const view = render(<CedarMap sdk={a.sdk} value={{longitude:2,latitude:3,tenant:4}}
      showLocateMeButton onValueChange={changed} onLoadedAddress={loaded}/>);
    const button = view.getByRole("button", {name:"定位到当前位置"}) as HTMLButtonElement;
    await waitFor(() => expect(button.disabled).toBe(false));
    await act(async () => fireEvent.click(button));
    expect(changed).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({
      longitude:0, latitude:16, address:"0,16", tenant:4,
    }));
    expect(loaded).toHaveBeenCalledTimes(1);
    expect(button.hasAttribute("aria-busy")).toBe(false);
  } finally {
    if (original) Object.defineProperty(navigator, "geolocation", original);
    else Reflect.deleteProperty(navigator, "geolocation");
  }
});

it.each(["resolve", "reject"] as const)("ignores a late geolocation geocoder %s after the owner changes the location", async outcome => {
  const a = adapter(), changed = vi.fn(), error = vi.fn(), loaded = vi.fn();
  a.sdk.Map = class extends a.sdk.Map { setCenter(_next: MapSdkLngLat) {} };
  let resolve!: (result: {address:string}) => void;
  let reject!: (error: Error) => void;
  const pending = new Promise<{address:string}>((accept, fail) => {resolve=accept;reject=fail;});
  const original = Object.getOwnPropertyDescriptor(navigator, "geolocation");
  Object.defineProperty(navigator, "geolocation", {configurable:true, value:{
    getCurrentPosition(success: PositionCallback) {
      success({coords:{longitude:0, latitude:16}} as GeolocationPosition);
    },
  }});
  const initial = {longitude:2,latitude:3};
  const next = {longitude:5,latitude:6};
  const map = (value: typeof initial) => <CedarMap sdk={a.sdk} value={value} showLocateMeButton
    onValueChange={changed} onError={error} onLoadedAddress={loaded}/>;
  try {
    const view = render(map(initial));
    const button = view.getByRole("button", {name:"定位到当前位置"}) as HTMLButtonElement;
    await waitFor(() => expect(button.disabled).toBe(false));
    a.geocode.mockReturnValueOnce(pending);
    await act(async () => fireEvent.click(button));
    view.rerender(map(next));
    await act(async () => {
      if (outcome === "resolve") resolve({address:"Obsolete"});
      else reject(new Error("Obsolete error"));
    });
    expect(changed).not.toHaveBeenCalled();
    expect(error).not.toHaveBeenCalled();
    expect(loaded).toHaveBeenCalledTimes(1);
    expect(button.hasAttribute("aria-busy")).toBe(false);
  } finally {
    if (original) Object.defineProperty(navigator, "geolocation", original);
    else Reflect.deleteProperty(navigator, "geolocation");
  }
});

it("retries the current adapter after failed initialization",async()=>{
  const a=adapter(),onError=vi.fn(),onInit=vi.fn();
  a.init.mockRejectedValueOnce(Error("offline"));
  const ref=createRef<MapInstance>();
  const view=render(<CedarMap ref={ref} sdk={a.sdk} value={{}} onError={onError} onInit={onInit}/>);
  const wrapper=ref.current;
  expect(wrapper).toBe(view.container.querySelector(".map-wrapper"));
  const retry=await view.findByRole("button");
  expect(onError).toHaveBeenCalledTimes(1);
  fireEvent.click(retry);
  await waitFor(()=>expect(onInit).toHaveBeenCalledTimes(1));
  expect(a.init).toHaveBeenCalledTimes(2);
  expect(ref.current).toBe(wrapper);
  view.unmount();
  expect(ref.current).toBeNull();
});
it("enables search when the map resolves its legacy SDK from an iframe",async()=>{
  const frame=document.body.appendChild(document.createElement("iframe"));
  const a=adapter(), init=vi.fn();
  const mount=frame.contentDocument!.body.appendChild(frame.contentDocument!.createElement("div"));
  Object.assign(frame.contentWindow!, a.sdk);
  const view=render(<CedarMap value={{longitude:2,latitude:3}} onInit={init}/>, {container:mount});
  try{
    await waitFor(()=>expect(init).toHaveBeenCalledTimes(1));
    expect((view.getByRole("textbox") as HTMLInputElement).disabled).toBe(false);
    expect(view.queryByText(/Map SDK unavailable/)).toBeNull();
  }finally{view.unmount();frame.remove();}
});
it("keeps fallback geocoding scoped and discards stale address responses",async()=>{
  let resolveFirst!:(data:{address:string})=>void;
  const geocoder=vi.fn().mockImplementationOnce(()=>new Promise(done=>{resolveFirst=done;})).mockResolvedValue({address:"New"});
  const changed=vi.fn();
  const picker=(lng:number)=><MapSelect value={{longitude:lng,latitude:0,tenant:5}} geocoderHandler={geocoder} onValueChange={changed}/>;
  const view=render(picker(1));
  view.rerender(picker(2));
  await waitFor(()=>expect(changed).toHaveBeenCalledTimes(1));
  await act(async()=>resolveFirst({address:"Stale"}));
  expect(changed).toHaveBeenCalledTimes(1);
  expect(changed.mock.lastCall?.[0]).toMatchObject({longitude:2,latitude:0,address:"New",tenant:5});
  expect(CedarMap.Select).toBe(MapSelect);
});
it("allows retry after location denial, coalesces clicks and ignores positions from a replaced adapter",async()=>{
  const first=adapter(),second=adapter(),changed=vi.fn(),error=vi.fn(),init=vi.fn();
  const requests:{success:PositionCallback;failure:PositionErrorCallback}[]=[];
  const original=Object.getOwnPropertyDescriptor(navigator,"geolocation");
  Object.defineProperty(navigator,"geolocation",{configurable:true,value:{
    getCurrentPosition(success:PositionCallback,failure:PositionErrorCallback){requests.push({success,failure});}
  }});
  const point={coords:{longitude:0,latitude:16}} as GeolocationPosition;
  const map=(sdk:MapSdk)=><CedarMap value={{longitude:2,latitude:3}} sdk={sdk} showLocateMeButton onInit={init} onValueChange={changed} onError={error}/>;
  try{
    const view=render(map(first.sdk));
    await waitFor(()=>expect(init).toHaveBeenCalledTimes(1));
    const button=view.getByRole("button",{name:"定位到当前位置"});
    fireEvent.click(button);fireEvent.click(button);
    expect(requests).toHaveLength(1);
    const denied={code:1,message:"permission denied"} as GeolocationPositionError;
    await act(async()=>requests[0].failure(denied));
    expect(error).toHaveBeenCalledWith(denied);
    fireEvent.click(button);
    view.rerender(map(second.sdk));
    await waitFor(()=>expect(init).toHaveBeenCalledTimes(2));
    fireEvent.click(button);
    await act(async()=>requests[1].success(point));
    expect(changed).not.toHaveBeenCalled();
    expect(button.getAttribute("aria-busy")).toBe("true");
    await act(async()=>requests[2].success(point));
    expect(changed).toHaveBeenCalledWith(expect.objectContaining({longitude:0,latitude:16}));
    expect(button.hasAttribute("aria-busy")).toBe(false);
    fireEvent.click(button);
    view.unmount();
    await act(async()=>requests[3].success(point));
    expect(changed).toHaveBeenCalledTimes(1);
  }finally{
    if(original)Object.defineProperty(navigator,"geolocation",original);
    else Reflect.deleteProperty(navigator,"geolocation");
  }
});
it("confirms only the edited address and starts a new draft from the controlled value on reopen",()=>{
  const change=vi.fn();
  const view=render(<CedarMap value={{street:"Old",tenant:5}} valueKeyScope={["address"]} valueKeyAlias={{address:"street"}}
    onValueChange={change} showEditAddressButton popupContainer={false}/>);
  const edit=view.getByRole("button",{name:"编辑地址"});
  fireEvent.click(edit);
  const draft=view.getByRole("textbox",{name:"编辑地址"}) as HTMLTextAreaElement;
  expect(draft.value).toBe("Old");
  fireEvent.change(draft,{target:{value:"New"}});
  fireEvent.click(view.getByRole("button",{name:"确定"}));
  expect(change).toHaveBeenCalledWith({street:"New",tenant:5});
  expect(view.getByText("Old")).toBeTruthy();
  fireEvent.click(edit);
  expect((view.getByRole("textbox",{name:"编辑地址"}) as HTMLTextAreaElement).value).toBe("Old");
  fireEvent.click(view.getByRole("button",{name:"取消"}));
  expect(change).toHaveBeenCalledTimes(1);
});
it("ignores late GIS suggestions and preserves zero longitude and typed coordinates",async()=>{
  const a=adapter(),change=vi.fn(),init=vi.fn();
  let late!:(value:unknown)=>void;
  const get=vi.fn().mockImplementationOnce(()=>new Promise(resolve=>{late=resolve;}))
    .mockResolvedValue({data:[{name:"Station",address:"Entrance",lng:0,lat:10}]});
  const view=render(<CedarMap sdk={a.sdk} fetch={{get,post:vi.fn()}} enableGisSearch basePath="/office" value={{longitude:0,latitude:42}}
    onValueChange={change} onInit={init}/>);
  await waitFor(()=>expect(init).toHaveBeenCalledTimes(1));
  const input=view.getByRole("textbox");
  fireEvent.change(input,{target:{value:"old"}});
  fireEvent.change(input,{target:{value:"station"}});
  const station=await view.findByRole("button",{name:/Station/});
  expect(get.mock.lastCall).toEqual(["/office/gis/v2/in/map/suggest",{params:{keywords:"station",location:"0.000000,42.000000"}}]);
  await act(async()=>late({data:[]}));
  await act(async()=>fireEvent.click(station));
  expect(change.mock.lastCall?.[0]).toMatchObject({address:"Entrance",longitude:0,latitude:10});
  await act(async()=>fireEvent.change(input,{target:{value:"-3, 0"}}));
  expect(change.mock.lastCall?.[0]).toMatchObject({address:"-3,0",longitude:-3,latitude:0});
  expect(get).toHaveBeenCalledTimes(2);
  expect(view.getByRole("button",{name:/-3,0/})).toBeTruthy();
  view.rerender(<CedarMap value={{longitude:0,latitude:42}}/>);
  expect(view.queryByRole("button",{name:/-3,0/})).toBeNull();
  expect(view.getByRole("status").textContent).toContain("地图服务未配置");
  expect((input as HTMLInputElement).value).toBe("");
});

it("invalidates results when switching search providers without recreating the map", async () => {
  const a = adapter();
  const sdkSearch = vi.fn<(_query: string, complete: MapSdkSearchCompletion) => void>();
  a.sdk.SearchService = class extends a.sdk.SearchService { search = sdkSearch; };
  let resolveLate!: (results: unknown) => void;
  const late = new Promise(resolve => { resolveLate = resolve; });
  const get = vi.fn()
    .mockResolvedValueOnce({data:[{name:"Previously shown",lng:0,lat:10}]})
    .mockReturnValueOnce(late);
  const fetch = {get, post:vi.fn()};
  const value = {longitude:0, latitude:42, address:"Original"};
  const error = vi.fn();
  const map = (enableGisSearch: boolean) => <CedarMap sdk={a.sdk} value={value}
    enableGisSearch={enableGisSearch} fetch={fetch} onError={error} />;
  const view = render(map(true));
  const input = view.getByRole("textbox") as HTMLInputElement;
  await waitFor(() => expect(input.disabled).toBe(false));
  fireEvent.change(input, {target:{value:"shown"}});
  await view.findByRole("button", {name:"Previously shown"});

  view.rerender(map(false));
  expect(view.queryByRole("button", {name:"Previously shown"})).toBeNull();
  expect(input.value).toBe("shown");
  fireEvent.change(input, {target:{value:"old sdk"}});
  expect(sdkSearch).toHaveBeenCalledExactlyOnceWith("old sdk", expect.any(Function));
  view.rerender(map(true));
  await act(async () => sdkSearch.mock.calls[0][1]({list:[{name:"Stale SDK"}]}, "success"));
  expect(view.queryByRole("button", {name:"Stale SDK"})).toBeNull();

  fireEvent.change(input, {target:{value:"old gis"}});
  view.rerender(map(false));
  await act(async () => resolveLate({data:[{name:"Stale GIS",lng:0,lat:10}]}));
  expect(view.queryByRole("button", {name:"Stale GIS"})).toBeNull();
  expect(error).not.toHaveBeenCalled();
  fireEvent.change(input, {target:{value:"current sdk"}});
  await act(async () => sdkSearch.mock.calls[1][1]({list:[{name:"Current SDK"}]}, "success"));
  expect(view.getByRole("button", {name:"Current SDK"})).toBeTruthy();
  expect(a.init).toHaveBeenCalledTimes(1);
  expect(a.destroy).not.toHaveBeenCalled();
});

it("discards unfinished place selection on a provider switch and preserves independent drag geocoding", async () => {
  const a = adapter();
  let resolvePlace!: () => void;
  let resolveDrag!: (result: {address:string}) => void;
  const placeDetail = new Promise<void>(resolve => { resolvePlace = resolve; });
  const dragAddress = new Promise<{address:string}>(resolve => { resolveDrag = resolve; });
  const sdkSearch = vi.fn<(_query: string, complete: MapSdkSearchCompletion) => void>();
  a.sdk.SearchService = class extends a.sdk.SearchService { search = sdkSearch; };
  const value = {longitude:1, latitude:2};
  const change = vi.fn(), error = vi.fn(), loaded = vi.fn();
  const map = (enableGisSearch: boolean) => <CedarMap sdk={a.sdk} value={value}
    enableGisSearch={enableGisSearch} onValueChange={change} onError={error} onLoadedAddress={loaded} />;
  const view = render(map(false));
  const input = view.getByRole("textbox") as HTMLInputElement;
  await waitFor(() => expect(input.disabled).toBe(false));
  fireEvent.change(input, {target:{value:"depot"}});
  await act(async () => sdkSearch.mock.calls[0][1]({list:[{
    name:"Depot", longitude:6, latitude:7, updatePlaceDetail:() => placeDetail,
  }]}, "success"));
  fireEvent.click(view.getByRole("button", {name:"Depot"}));
  view.rerender(map(true));
  await act(async () => resolvePlace());
  expect(a.geocode.mock.calls).toEqual([[1,2]]);
  expect(change).not.toHaveBeenCalled();
  expect(error).not.toHaveBeenCalled();

  a.geocode.mockReturnValueOnce(dragAddress);
  await act(async () => a.drag(5,8));
  view.rerender(map(false));
  expect(loaded).not.toHaveBeenCalled();
  await act(async () => resolveDrag({address:"Dragged center"}));
  expect(loaded).toHaveBeenCalledTimes(1);
  expect(change).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({longitude:5, latitude:8, address:"Dragged center"}));
});

it("keeps property factories independent and applies defaults through both public components",()=>{
  expect(mapProps.valueKeyScope.default()).not.toBe(mapProps.valueKeyScope.default());
  expect(mapProps.valueKeyAlias.default()).toEqual(Object.fromEntries(mapProps.valueKeyScope.default().map(key=>[key,key])));
  expect(mapSelectProps.mapStyle.default()).not.toBe(mapSelectProps.mapStyle.default());
  CedarMap.setPropsDefaults({showMapTips:false});
  CedarMap.Select.setPropsDefaults({disabled:true});
  try {
    const page=render(<><CedarMap value={{}}/><MapSelect value={{}}/></>);
    expect(page.container.querySelector(".map-tips")).toBeNull();
    expect(page.getByRole("button").getAttribute("aria-disabled")).toBe("true");
    page.rerender(<><CedarMap showMapTips value={{}}/><MapSelect disabled={false} value={{}}/></>);
    expect(page.container.querySelector(".map-tips")).toBeTruthy();
    expect(page.getByRole("button").hasAttribute("aria-disabled")).toBe(false);
  } finally {
    CedarMap.setPropsDefaults({showMapTips:undefined});
    MapSelect.setPropsDefaults({disabled:undefined});
  }
});

it("passes the selected field scope to the map inside the picker", async () => {
  const a = adapter(), init = vi.fn(), changed = vi.fn();
  const value = {x:0,y:20,street:"Original",name:"Order label",tenant:4};
  const view = render(<MapSelect sdk={a.sdk} value={value} valueKeyScope={["longitude","latitude","address"]}
    valueKeyAlias={{longitude:"x",latitude:"y",address:"street"}} popupContainer={false}
    onInit={init} onValueChange={changed}/>);
  fireEvent.click(view.getByRole("button", {name:"请选择"}));
  await waitFor(() => expect(init).toHaveBeenCalledTimes(1));
  expect(init.mock.calls[0][0]).toEqual({x:0,y:20,street:"Original"});
  await act(async () => a.drag(5,6));
  fireEvent.click(view.getByRole("button", {name:"确定"}));
  expect(changed).toHaveBeenCalledExactlyOnceWith({...value,x:5,y:6,street:"5,6"});
});

it("keeps form validation and error descriptions on the address field",()=>{
  const notify=vi.fn();
  const field=(invalid:boolean)=><FormFieldContext.Provider value={{status: invalid ? "danger" : undefined,descriptionId:invalid ? "error" : undefined,notify}}>
    <MapSelect value={{address:"Depot"}} aria-describedby="help" popupContainer={false}/>
  </FormFieldContext.Provider>;
  const page=render(field(true)), trigger=page.getByRole("button");
  expect(trigger.getAttribute("aria-describedby")).toBe("help error");
  expect(trigger.getAttribute("aria-invalid")).toBe("true");
  fireEvent.focus(trigger);
  expect(notify).toHaveBeenCalledWith("focus");
  fireEvent.keyDown(trigger,{key:"Enter"});
  const search=page.getByRole("textbox");
  notify.mockClear();
  fireEvent.focus(search);
  expect(notify).not.toHaveBeenCalled();
  expect(search.getAttribute("aria-describedby")).toBeNull();
  expect(search.getAttribute("aria-invalid")).toBeNull();
  page.rerender(field(false));
  expect(trigger.getAttribute("aria-describedby")).toBe("help");
});
it("releases confirmation when the SDK changes during a drag and ignores the obsolete address",async()=>{
  const first=adapter(),second=adapter(),init=vi.fn(),loaded=vi.fn(),change=vi.fn();
  const value={longitude:1,latitude:2,address:"Original"};
  const ref=createRef<MapSelectInstance>();
  const picker=(sdk:MapSdk)=><MapSelect ref={ref} sdk={sdk} value={value} onInit={init} onLoadedAddress={loaded} onValueChange={change}/>;
  const view=render(picker(first.sdk));
  fireEvent.click(view.getByRole("button",{name:"请选择"}));
  await waitFor(()=>expect(init).toHaveBeenCalledTimes(1));
  let resolve!:(data:{address:string})=>void;
  first.geocode.mockImplementationOnce(()=>new Promise(done=>{resolve=done;}));
  await act(async()=>first.drag(5,6));
  const confirm=view.getByRole("button",{name:"确定"}) as HTMLButtonElement;
  expect(confirm.disabled).toBe(true);
  view.rerender(picker(second.sdk));
  await waitFor(()=>expect(init).toHaveBeenCalledTimes(2));
  expect(confirm.disabled).toBe(false);
  await act(async()=>resolve({address:"Obsolete"}));
  expect(loaded).toHaveBeenCalledTimes(1);
  fireEvent.click(confirm);
  expect(change).toHaveBeenCalledWith(expect.objectContaining(value));
  expect(ref.current).toBe(view.getByRole("button",{name:"请选择"}));
  view.unmount();
  expect(ref.current).toBeNull();
});
