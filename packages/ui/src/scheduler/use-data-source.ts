"use client";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import {useCallback,useRef,useState,useSyncExternalStore} from "react";
import {cloneSchedulerEvent,validateSchedulerEvent,type SchedulerEvent,type SchedulerRange} from "./core";

export interface SchedulerEventQuery extends SchedulerRange {resourceIds:string[];signal:AbortSignal}
export type SchedulerRequestEvents=(query:SchedulerEventQuery)=>SchedulerEvent[]|Promise<SchedulerEvent[]>;
export interface SchedulerDataSourceOptions {
  requestEvents:SchedulerRequestEvents;
  range?:SchedulerRange;
  resourceIds?:readonly string[];
  enabled?:boolean;
  cacheTime?:number;
  maxCacheEntries?:number;
}
interface LoadState {events:SchedulerEvent[];loading:boolean;error?:unknown;loadedRange?:SchedulerRange}
export interface SchedulerDataSource extends LoadState {
  refresh():Promise<boolean>;
  cancel():void;
  invalidate():void;
  setEvents(events:SchedulerEvent[]):void;
}
const copy=(events:SchedulerEvent[])=>events.map(cloneSchedulerEvent);
const empty=():LoadState=>({events:[],loading:false});
export function useSchedulerDataSource({requestEvents,range,resourceIds,enabled=true,cacheTime=30_000,maxCacheEntries=20}:SchedulerDataSourceOptions):SchedulerDataSource {
  const [store]=useState(()=>{
    let snapshot=empty();
    const listeners=new Set<()=>void>();
    return {
      subscribe(listener:()=>void){listeners.add(listener);return ()=>{listeners.delete(listener);};},
      read:()=>snapshot,
      publish(next:LoadState|((previous:LoadState)=>LoadState)){
        const value=typeof next==="function" ? next(snapshot) : next;
        if(value===snapshot)return;
        snapshot=value;
        for(const notify of listeners)notify();
      },
    };
  });
  const state=useSyncExternalStore(store.subscribe,store.read,store.read);
  const setState=store.publish;
  const cache=useRef(new Map<string,{events:SchedulerEvent[];expires:number}>());
  const request=useRef<AbortController|null>(null);
  const active=useRef(false);
  const start=range && +range.start,end=range && +range.end;
  const ids=JSON.stringify([...new Set(resourceIds)].sort());
  const invalidate=useCallback(()=>cache.current.clear(),[]);
  const abort=useCallback(()=>{
    const owner=request.current;
    request.current=null;
    owner?.abort();
  },[]);
  const cancel=useCallback(()=>{
    abort();
    if(active.current)setState(previous=>previous.loading ? {...previous,loading:false} : previous);
  },[abort,setState]);
  const setEvents=useCallback((events:SchedulerEvent[])=>{
    if(!active.current)return;
    abort();invalidate();
    setState(previous=>({...previous,loading:false,events:copy(events)}));
  },[abort,invalidate,setState]);
  const load=useCallback(async(force:boolean)=>{
    abort();
    if(!active.current)return false;
    if(!enabled || start===undefined || end===undefined){setState(empty());return false;}
    if(!Number.isFinite(start) || !Number.isFinite(end) || end<=start){
      setState({...empty(),error:new Error("Scheduler query end must be after start")});return false;
    }
    const key=JSON.stringify([start,end,ids]);
    const loadedRange={start:new Date(start),end:new Date(end)};
    const cached=cache.current.get(key);
    cache.current.delete(key);
    if(!force && cached && cached.expires>Date.now()){
      cache.current.set(key,cached);
      setState({events:copy(cached.events),loadedRange,loading:false});
      return true;
    }
    const controller=new AbortController();
    request.current=controller;
    const current=()=>active.current && request.current===controller;
    setState({...empty(),loading:true});
    try{
      const result=await requestEvents({start:new Date(start),end:new Date(end),resourceIds:JSON.parse(ids),signal:controller.signal});
      if(!current())return false;
      if(!Array.isArray(result))throw new Error("Scheduler response must be an event array");
      const keys=new Set<string>();
      for(const event of result){
        validateSchedulerEvent(event);
        if(keys.has(event.id))throw new Error("Duplicate Scheduler event id: "+event.id);
        keys.add(event.id);
      }
      const events=copy(result);
      if(!current())return false;
      if(cacheTime>0 && Math.floor(maxCacheEntries)>0){
        cache.current.set(key,{events:copy(events),expires:Date.now()+cacheTime});
        while(cache.current.size>maxCacheEntries)cache.current.delete(cache.current.keys().next().value!);
      }
      setState({events,loadedRange,loading:false});
      return true;
    }catch(error){if(current())setState({...empty(),error});return false;}
    finally{if(current())request.current=null;}
  },[abort,cacheTime,enabled,end,ids,maxCacheEntries,requestEvents,start,setState]);
  const latestLoad=useRef(load);
  useLayoutEffect(()=>{latestLoad.current=load;},[load]);
  useLayoutEffect(()=>{
    active.current=true;
    return ()=>{active.current=false;abort();invalidate();};
  },[abort,invalidate]);
  useLayoutEffect(()=>{invalidate();},[invalidate,requestEvents,cacheTime,maxCacheEntries]);
  useLayoutEffect(()=>{void load(false);return abort;},[load,abort]);
  const refresh=useCallback(()=>latestLoad.current(true),[]);
  return {...state,refresh,cancel,invalidate,setEvents};
}
