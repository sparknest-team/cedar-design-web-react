"use client";
import {withPropsDefaults} from "../_utils/with-props-defaults";
import {mapProps} from "./props";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import {forwardRef,useEffect,useMemo,useRef,useState,type HTMLAttributes} from "react";
import {Popconfirm,type PopconfirmProps} from "../popconfirm";
import {useI18n} from "../locale";
import {mapFields,type MapValue} from "./model";
import {getMapInitData} from "./utils";
import {startMapSession} from "./sdk-session";
import type {MapSdk} from "./sdk";
import type {MapFetch,MapGeocoderHandler,MapPoiKeys} from "./types";

export interface MapProps extends Omit<HTMLAttributes<HTMLDivElement>,"onChange"|"onError"|"defaultValue"> {
  sdk?:MapSdk;
  mapType?:"amaps"|"google"|"qqmaps";
  basePath?:string;
  isInternational?:boolean;
  geocoderUrl?:string;
  enableGisSearch?:boolean;
  geocoderHandler?:MapGeocoderHandler;
  driver?:unknown;
  fetch?:MapFetch;
  value:MapValue;
  defaultValue?:MapValue;
  valueKeyScope?:MapPoiKeys[];
  valueKeyAlias?:Partial<Record<MapPoiKeys,string>>;
  showMapTips?:boolean;
  showName?:boolean;
  showLocateMeButton?:boolean;
  showEditAddressButton?:boolean;
  popupContainer?:PopconfirmProps["popupContainer"];
  onValueChange?:(value:MapValue)=>void;
  onChange?:(changes:MapValue,full:MapValue)=>void;
  onInit?:(initial:MapValue,completed:MapValue)=>void;
  onError?:(error:unknown)=>void;
  onLoadingAddress?:()=>void;
  onLoadedAddress?:()=>void;
}
type Session=ReturnType<typeof startMapSession>;
type Center=readonly [number,number];
const validSdk=(sdk?:MapSdk)=>!!sdk && typeof sdk.Map==="function" && typeof sdk.LngLat==="function" &&
  typeof sdk.MapService?.init==="function" && typeof sdk.SearchService==="function";

const MapViewControl=forwardRef<HTMLDivElement,MapProps>(({sdk,mapType="qqmaps",isInternational=false,basePath="/pe/powerpro",driver,fetch,geocoderHandler,geocoderUrl,
  value,defaultValue,valueKeyScope,valueKeyAlias,onChange,onInit,onValueChange,onError,onLoadedAddress,onLoadingAddress,
  enableGisSearch=false,showMapTips=true,showName=false,showLocateMeButton=false,showEditAddressButton=false,popupContainer,...attrs},ref)=>{
  const {t,i18nMessage,locale}=useI18n();
  const container=useRef<HTMLDivElement>(null), owner=useRef<Session|null>(null);
  const [status,setStatus]=useState<"unavailable"|"pending"|"ready"|"failed">(() => validSdk(sdk) ? "pending" : "unavailable");
  const [retry,setRetry]=useState(0),[query,setQuery]=useState(""),[results,setResults]=useState<MapValue[]>([]);
  const [draftAddress,setDraftAddress]=useState("");
  const [revision,refresh]=useState(0);
  const fields=useMemo(()=>mapFields(valueKeyScope,valueKeyAlias),[valueKeyScope,valueKeyAlias]);
  const initial=fields.initial(value,defaultValue,isInternational);
  const longitude=Number(initial[fields.key("longitude")]),latitude=Number(initial[fields.key("latitude")]);
  const center:Center=[longitude,latitude];
  const latest=useRef({value,initial,fields,center,onChange,onInit,onValueChange,onError,onLoadingAddress,onLoadedAddress});
  const position=useRef<Center|null>(null), generation=useRef(0);
  const searchConfiguration=useRef(0);
  const loading=useRef(false);
  const locating=useRef<Session|null>(null);
  const [locatingSession,setLocatingSession]=useState<Session|null>(null);
  function invalidate(){generation.current++;}
  function finishAddress(){
    if(loading.current){loading.current=false;latest.current.onLoadedAddress?.();}
  }
  useLayoutEffect(()=>{
    latest.current={value,initial,fields,center,onChange,onInit,onValueChange,onError,onLoadingAddress,onLoadedAddress};
  });
  useLayoutEffect(()=>{
    searchConfiguration.current++;
    owner.current?.cancelSearch();
    setResults(previous=>previous.length ? [] : previous);
  },[enableGisSearch,isInternational,basePath,fetch,fields]);
  useLayoutEffect(()=>{
    generation.current++;finishAddress();
    const previous=position.current;
    if(owner.current && previous && (previous[0]!==longitude || previous[1]!==latitude)){
      position.current=[longitude,latitude];
      owner.current.setCenter(position.current);
    }
  },[longitude,latitude,revision,value,fields]);
  function publish(full:MapValue){
    const state=latest.current;
    const next=state.fields.proposal(state.value,full);
    state.onValueChange?.(next.value);
    state.onChange?.(next.changes,next.full);
    refresh(n=>n+1);
  }
  useEffect(()=>{
    // A replacement session settles the previous drag even if the new SDK is unavailable.
    finishAddress();
    setResults(previous=>previous.length ? [] : previous);
    setQuery("");
    setLocatingSession(null);
    const target=container.current;
    const adapter=sdk ?? target?.ownerDocument.defaultView as unknown as MapSdk|undefined;
    if(!target || !adapter || !validSdk(adapter)){
      setStatus("unavailable");
      return;
    }
    setStatus("pending");
    const controller=new AbortController();
    const type=isInternational ? "google" : mapType;
    const {key,geoUrl}=getMapInitData(type,basePath);
    function showResults(data:{list:MapValue[]},status:unknown){setResults(status==="success" ? data.list : []);}
    async function moved(point:Center){
      if(controller.signal.aborted)return;
      const ticket=++generation.current;
      position.current=point;
      if(point.every((v,i)=>v===latest.current.center[i])){finishAddress();return;}
      loading.current=true;
      try{
        latest.current.onLoadingAddress?.();
        if(controller.signal.aborted || generation.current!==ticket)return;
        const data=await session.geocode(point);
        if(!controller.signal.aborted && ticket===generation.current && data)publish(latest.current.fields.reverse(data,...point));
      }catch(error){if(!controller.signal.aborted && ticket===generation.current)latest.current.onError?.(error);}
      finally{if(!controller.signal.aborted && ticket===generation.current)finishAddress();}
    }
    const session=startMapSession({sdk:adapter,type,key,container:target,driver,fetch,geocoderHandler,geocoderUrl:geocoderUrl || geoUrl,
      center(){position.current=latest.current.center;return position.current;},moved,
      legacyComplete:sdk ? undefined : showResults,cleanupError:error=>latest.current.onError?.(error)},controller.signal);
    owner.current=session;
    const initialize=async()=>{
      await session.ready;
      if(controller.signal.aborted)return;
      const state=latest.current, ticket=generation.current;
      const data=await session.geocode(state.center);
      if(controller.signal.aborted)return;
      const fresh=latest.current;
      const completed={...fresh.initial};
      if(ticket===generation.current && data)for(const [field,item] of Object.entries(fresh.fields.fromSdk(data))){
        if(completed[field]===undefined)completed[field]=item;
      }
      setStatus("ready");fresh.onInit?.(fresh.initial,completed);
    };
    void initialize().catch(error=>{if(!controller.signal.aborted){
      session.dispose();owner.current=null;setStatus("failed");latest.current.onError?.(error);
    }});
    return ()=>{owner.current=null;locating.current=null;position.current=null;invalidate();controller.abort();};
  },[sdk,mapType,isInternational,basePath,driver,fetch,geocoderHandler,geocoderUrl,retry]);
  async function locate(){
    const session=owner.current;
    if(!session || status!=="ready" || locating.current===session)return;
    locating.current=session;
    setLocatingSession(session);
    try{
      const geolocation=container.current?.ownerDocument.defaultView?.navigator.geolocation;
      if(!geolocation)throw new Error("Geolocation is unavailable");
      const result=await new Promise<GeolocationPosition>((resolve,reject)=>geolocation.getCurrentPosition(resolve,reject));
      if(owner.current!==session)return;
      const coords=result?.coords;
      if(!coords || !Number.isFinite(coords.longitude) || !Number.isFinite(coords.latitude))throw new Error("Geolocation returned no coordinates");
      const point:Center=[coords.longitude,coords.latitude];
      const previousMove=generation.current;
      session.setCenter(point);
      if(owner.current===session && generation.current===previousMove){
        const ticket=++generation.current;
        loading.current=true;
        try{
          latest.current.onLoadingAddress?.();
          if(owner.current!==session || generation.current!==ticket)return;
          const data=await session.geocode(point);
          if(owner.current===session && generation.current===ticket && data){
            publish(latest.current.fields.reverse(data,...point));
          }
        }catch(error){
          if(owner.current===session && generation.current===ticket)latest.current.onError?.(error);
        }finally{
          if(owner.current===session && generation.current===ticket)finishAddress();
        }
      }
    }catch(error){if(owner.current===session)latest.current.onError?.(error);}
    finally{if(locating.current===session){locating.current=null;setLocatingSession(null);}}
  }
  async function search(text:string){
    const session=owner.current,ticket=++generation.current;
    const configuration=searchConfiguration.current;
    const current=()=>owner.current===session && ticket===generation.current && configuration===searchConfiguration.current;
    setQuery(text);setResults([]);finishAddress();
    if(!session)return;
    if(!text){session.cancelSearch();return;}
    try{
      const coords=/^\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*$/.exec(text);
      if(coords){
        session.cancelSearch();
        const lng=Number(coords[1]),lat=Number(coords[2]);
        const data=await session.geocode([lng,lat]);
        if(data && current()){
          setResults([{...data,longitude:lng,latitude:lat}]);
          publish(latest.current.fields.reverse(data,lng,lat));
        }
      }else if(enableGisSearch && !isInternational){
        session.cancelSearch();
        const params:{keywords:string;location?:string}={keywords:text};
        if(Number.isFinite(longitude) && Number.isFinite(latitude))params.location=longitude.toFixed(6)+","+latitude.toFixed(6);
        const response=await fetch?.get(basePath+"/gis/v2/in/map/suggest",{params});
        if(current()){
          const records:MapValue[]=Array.isArray(response?.data) ? response.data : [];
          setResults(records.map(({lng,lat,area_code,...rest})=>({...rest,longitude:lng,latitude:lat,adcode:area_code})));
        }
      }else await session.search(text,(items,status)=>{if(current())setResults(status==="success" ? items.list : []);});
    }
    catch(error){if(current())latest.current.onError?.(error);}
  }
  async function select(item:MapValue){
    const session=owner.current,ticket=++generation.current;
    const configuration=searchConfiguration.current;
    const current=()=>owner.current===session && ticket===generation.current && configuration===searchConfiguration.current;
    if(!session)return;
    session.cancelSearch();setResults([]);
    try{
      if(typeof item.updatePlaceDetail==="function")await item.updatePlaceDetail();
      if(!current())return;
      const point:Center=[Number(item.longitude),Number(item.latitude)];
      const data=await session.geocode(point);
      if(!current())return;
      publish(latest.current.fields.selection(item,data ?? {}));
    }catch(error){if(current())latest.current.onError?.(error);}
  }
  const editLabel=i18nMessage.map.editAddress ?? (locale.startsWith("zh") ? "编辑地址" : "Edit address");
  return <>{showMapTips && <div className="map-tips">{t("map.dragAndSelectTips")}</div>}<div ref={ref} className="map-wrapper">
    <div className="map-search">
      <input className="map-search-input" aria-label={t("map.searchPlaceholder")} placeholder={t("map.searchPlaceholder")}
        disabled={status!=="ready"} value={query} onChange={e=>void search(e.target.value)}/>
      {results.length>0 ? <div className="map-search-box">{results.map((item,index)=><button type="button" className="map-search-box-item" key={index}
        onClick={()=>void select(item)}><span className="map-search-box-item-name">{String(item.name ?? "")}</span>
        <span className="map-search-box-item-address">{String(item.address ?? "")}</span></button>)}</div> :
        status==="unavailable" ? <div role="status" className="map-search-box-empty">Map SDK unavailable / 地图服务未配置</div> :
        status==="failed" ? <div role="status">{t("map.initError")} <button type="button" onClick={()=>setRetry(n=>n+1)}>{t("map.retry")}</button></div> :
        status==="ready" && <div role="status" className="map-search-box-empty">{t("map.noData")}</div>}
    </div>
    <svg viewBox="0 0 24 24" className="position-dot" aria-hidden="true"><path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 10a3 3 0 1 1 0-6 3 3 0 0 1 0 6z"/></svg>
    {showLocateMeButton && <button type="button" className="locate-me-btn" disabled={status!=="ready"}
      aria-label={i18nMessage.map.locateMe ?? (locale.startsWith("zh") ? "定位到当前位置" : "Locate me")}
      aria-busy={!!locatingSession || undefined} onClick={()=>void locate()}>
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/><path d="M12 1v4m0 14v4M1 12h4m14 0h4"/>
      </svg></button>}
    <div className="poi">{showName && <div className="poi-name">{String(initial[fields.key("name")] ?? "-")}</div>}
      <div className="poi-address"><span>{String(initial[fields.key("address")] ?? "-")}</span>
        {showEditAddressButton && <Popconfirm icon={false} popupContainer={popupContainer}
          onOpenChange={open=>{if(open)setDraftAddress(String(initial[fields.key("address")] ?? ""));}}
          onConfirm={()=>publish({...initial,[fields.key("address")]:draftAddress})}
          content={<textarea className="new-address-input" aria-label={editLabel} value={draftAddress} onChange={e=>setDraftAddress(e.target.value)}/>}>
          <button type="button" className="edit-address-btn" aria-label={editLabel}>✎</button></Popconfirm>}</div></div>
    <div {...attrs} ref={container}/>
  </div></>;
});
export const MapView=withPropsDefaults<MapProps,HTMLDivElement>(MapViewControl,mapProps);
