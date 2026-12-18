"use client";
import {withPropsDefaults} from "../_utils/with-props-defaults";
import {mapSelectProps} from "./props";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import {forwardRef,useEffect,useMemo,useRef,useState,type CSSProperties} from "react";
import {FormFieldContext,mergeDescription,useFormField} from "../form/context";
import {Dialog,type DialogProps} from "../dialog";
import {useI18n} from "../locale";
import {MapView,type MapProps} from "./MapView";
import {mapFields,poiFields,type MapValue} from "./model";
import {useFetchGeocoder} from "./utils";

export interface MapSelectProps extends MapProps {
  disabled?:boolean;
  clearable?:boolean;
  mapStyle?:CSSProperties;
  popupContainer?:DialogProps["popupContainer"];
  onClear?:()=>void;
}
const MapSelectControl=forwardRef<HTMLDivElement,MapSelectProps>(({disabled:explicitDisabled,clearable=false,mapStyle={height:300},popupContainer,onClear,value,defaultValue,
  sdk,mapType="qqmaps",isInternational=false,basePath="/pe/powerpro",geocoderUrl,geocoderHandler,fetch,driver,valueKeyScope,
  valueKeyAlias,showMapTips,showName,enableGisSearch,showLocateMeButton,showEditAddressButton,onInit,onChange,onError,onValueChange,onLoadedAddress,onLoadingAddress,
  className,onClick,onKeyDown,...attrs},ref)=>{
  const {t}=useI18n();
  const {settings,controlId}=useFormField(attrs.id);
  const disabled=explicitDisabled ?? settings.disabled ?? false;
  const fields=useMemo(()=>mapFields(valueKeyScope,valueKeyAlias),[valueKeyScope,valueKeyAlias]);
  const [draft,setDraft]=useState<MapValue|null>(null),[busy,setBusy]=useState(false),[resolving,setResolving]=useState(false);
  const latest=useRef({value,fields,onChange,onValueChange,onError});
  useLayoutEffect(()=>{latest.current={value,fields,onChange,onValueChange,onError};});
  const address=String(value[fields.key("address")] ?? "");
  const lng=value[fields.key("longitude")],lat=value[fields.key("latitude")];
  function publish(full:MapValue){
    const state=latest.current,next=state.fields.proposal(state.value,full);
    state.onValueChange?.(next.value);state.onChange?.(next.changes,next.full);
  }
  useEffect(()=>{
    let active=true;
    async function resolve(){
      setResolving(false);
      if(address || lng==null || lng==="" || lat==null || lat==="" ||
        !Number.isFinite(Number(lng)) || !Number.isFinite(Number(lat)) || (!fetch && !geocoderHandler))return;
      setResolving(true);
      try{
        const data=await useFetchGeocoder({mapType:isInternational ? "google" : mapType,basePath,geocoderUrl,fetch,geocoderHandler}).fetchGeocoder(Number(lat),Number(lng));
        if(active && data)publish(fields.fromSdk(data));
      }catch(error){if(active)latest.current.onError?.(error);}
      finally{if(active)setResolving(false);}
    }
    void resolve();return ()=>{active=false;};
  },[address,lng,lat,fields,isInternational,mapType,basePath,geocoderUrl,fetch,geocoderHandler]);
  const [before,setBefore]=useState({disabled,value});
  if(before.disabled!==disabled || before.value!==value){
    setBefore({disabled,value});
    if(disabled)setDraft(null);
    else if(draft)setDraft({...value});
  }
  function open(){if(!disabled && !resolving){setBusy(false);setDraft({...value});}}
  return <><div {...attrs} ref={ref} id={controlId} role="button" className={["map-select",className].filter(Boolean).join(" ")}
    aria-label={attrs["aria-label"] ?? t("common.placeholderSelect")} aria-haspopup="dialog" aria-expanded={draft!==null}
    aria-labelledby={attrs["aria-labelledby"] ?? settings.labelId}
    aria-describedby={mergeDescription(attrs["aria-describedby"],settings.descriptionId)}
    aria-invalid={attrs["aria-invalid"] ?? (settings.status === "danger" ? true : undefined)}
    onFocus={event=>{attrs.onFocus?.(event);settings.notify?.("focus");}}
    onBlur={event=>{attrs.onBlur?.(event);settings.notify?.("blur");}}
    aria-disabled={disabled || resolving || undefined} tabIndex={disabled ? -1 : attrs.tabIndex ?? 0}
    onClick={e=>{onClick?.(e);if(!e.defaultPrevented)open();}}
    onKeyDown={e=>{onKeyDown?.(e);if(e.target===e.currentTarget && !e.defaultPrevented && !e.nativeEvent.isComposing && e.nativeEvent.keyCode!==229 && (e.key==="Enter" || e.key===" ")){
      e.preventDefault();open();}}}>{address || t("common.placeholderSelect")}</div>
    {clearable && address && !disabled && !resolving && <button type="button" className="map-select-clear" aria-label={t("common.clear")}
      onClick={()=>{publish(Object.fromEntries(poiFields.map(field=>[fields.key(field),undefined])));onClear?.();}}>×</button>}
    <FormFieldContext.Provider value={{}}><Dialog open={draft!==null} unmountOnClose width={960} className="map-select-model" title={t("map.title")} popupContainer={popupContainer}
      onOpenChange={next=>{if(!next)setDraft(null);}} confirmButtonDisabled={busy || disabled}
      onConfirm={()=>{if(draft && !busy && !disabled)publish(draft);}}>
      {draft && <MapView value={draft} defaultValue={defaultValue} sdk={sdk} mapType={mapType} isInternational={isInternational}
        basePath={basePath} geocoderUrl={geocoderUrl} geocoderHandler={geocoderHandler} fetch={fetch} driver={driver}
        valueKeyScope={valueKeyScope} valueKeyAlias={valueKeyAlias} showMapTips={showMapTips} showName={showName} enableGisSearch={enableGisSearch} showLocateMeButton={showLocateMeButton} showEditAddressButton={showEditAddressButton} popupContainer={false} style={mapStyle}
        onValueChange={setDraft} onError={onError} onInit={(initial,completed)=>{setDraft(previous=>previous && {...previous,...completed});onInit?.(initial,completed);}}
        onLoadingAddress={()=>{setBusy(true);onLoadingAddress?.();}} onLoadedAddress={()=>{setBusy(false);onLoadedAddress?.();}}/>}
    </Dialog></FormFieldContext.Provider></>;
});
export const MapSelect=withPropsDefaults<MapSelectProps,HTMLDivElement>(MapSelectControl,mapSelectProps);
