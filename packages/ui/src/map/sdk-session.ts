import { notifyService } from "../_utils/notify-service";
import type { MapSdk, MapSdkMap, MapSdkSearchCompletion, MapSdkSearchOptions, MapSdkSearchService } from "./sdk";

type Coordinates = readonly [longitude:number, latitude:number];
interface SessionOptions extends Omit<MapSdkSearchOptions,"map"|"complete"> {
  sdk:MapSdk;
  type:"amaps"|"google"|"qqmaps";
  key:string;
  container:HTMLElement;
  center():Coordinates;
  moved(center:Coordinates):void;
  legacyComplete?:MapSdkSearchCompletion;
  cleanupError(error:unknown):void;
}

/** Owns exactly one SDK configuration, including resources acquired during asynchronous initialization. */
export function startMapSession(options:SessionOptions,signal:AbortSignal) {
  const {sdk}=options;
  let map:MapSdkMap|undefined, service:MapSdkSearchService|undefined;
  let listening=false, closed=false, queryVersion=0;
  function moved() {
    if(closed || !map)return;
    const center=map.getCenter();
    if(!closed)options.moved([center.getLng(),center.getLat()]);
  }
  function dispose() {
    closed=true;
    queryVersion++;
    signal.removeEventListener("abort",dispose);
    const previousMap=map, previousService=service;
    map=undefined;
    service=undefined;
    const detach=listening;
    listening=false;
    const errors: unknown[] = [];
    function cleanup(fn:()=>void) {
      try {fn();} catch(error) {errors.push(error);}
    }
    if(detach)cleanup(()=>previousMap?.off?.("moveend",moved,null));
    cleanup(()=>previousService?.destroy?.());
    cleanup(()=>previousMap?.destroy?.());
    for(const error of errors)notifyService(options.container.ownerDocument, options.cleanupError, error);
  }
  async function init() {
    if(signal.aborted){dispose();return;}
    signal.addEventListener("abort",dispose,{once:true});
    try {
      await sdk.MapService.init(options.type,options.key);
      if(closed)return;
      const center=new sdk.LngLat(...options.center());
      if(closed)return;
      map=new sdk.Map({zoom:15,center,container:options.container,panControl:false,zoomEnable:true,zoomControlPosition:"RB"});
      if(closed){dispose();return;}
      service=new sdk.SearchService({
        map,driver:options.driver,fetch:options.fetch,geocoderUrl:options.geocoderUrl,geocoderHandler:options.geocoderHandler,
        complete(results,status){if(!closed)options.legacyComplete?.(results,status);},
      });
      if(closed){dispose();return;}
      listening=true;
      map.on("moveend",moved,null);
    } catch(error) {
      const cancelled=closed;
      dispose();
      if(!cancelled)throw error;
    }
  }
  const ready=init();
  return {
    ready,dispose,
    setCenter(center:Coordinates){if(!closed)map?.setCenter(new sdk.LngLat(...center));},
    geocode(center:Coordinates){return service?.geocoder(...center);},
    cancelSearch(){queryVersion++;},
    async search(query:string,complete:MapSdkSearchCompletion){
      const version=++queryVersion, owner=service;
      if(closed || !owner)return;
      let consumed=false;
      const current=()=>!closed && version===queryVersion && owner===service;
      try {
        if(options.legacyComplete)await (owner.search as (query:string)=>void|Promise<void>)(query);
        else await owner.search(query,(results,status)=>{
          if(consumed || !current())return;
          consumed=true;
          complete(results,status);
        });
      } catch(error){if(current())throw error;}
    },
  };
}
