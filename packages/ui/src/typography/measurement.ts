import { useLayoutEffect } from "../_utils/use-layout-effect";
import { useRef, useState, type RefObject } from "react";

import type { TooltipProps } from "../tooltip";
import type { PopoverProps } from "../popover";

export interface TypographyEllipsisConfig {
  rows?: number;
  expandable?: boolean;
  ellipsisStr?: string;
  suffix?: string;
  css?: boolean;
  showTooltip?: boolean | {type:"tooltip"; props?:Omit<TooltipProps,"children"|"reference">} |
    {type:"popover"; props?:Omit<PopoverProps,"children"|"reference">};
}
interface Measurement { clipped: boolean; prefix: string; text: string }
const initial: Measurement = {clipped:false,prefix:"",text:""};

function measure(source:HTMLElement, actions:HTMLElement, rows:number, ending:string, suffix:string):Measurement | undefined {
  const root = source.parentElement;
  const doc = source.ownerDocument, view = doc.defaultView;
  if (!root || !view || !root.clientWidth) return;
  const style = view.getComputedStyle(root);
  const text = source.innerText ?? source.textContent ?? "";
  const probe = doc.createElement("div");
  probe.setAttribute("aria-hidden","true");
  probe.inert = true;
  for (const property of Array.from(style)) probe.style.setProperty(property,style.getPropertyValue(property));
  Object.assign(probe.style,{position:"fixed",left:"-100000px",top:"0",height:"auto",minHeight:"0",maxHeight:"none",
    width:root.clientWidth+"px",boxSizing:"border-box",border:"0",display:"block",visibility:"hidden",margin:"0"});
  const leaf = doc.createTextNode(text);
  let formatted:Node = leaf;
  // Recreate the library's inline formatting without mounting consumer children twice.
  let node = source.firstElementChild;
  const wrappers: Element[] = [];
  while (node && ["B","U","DEL","CODE","MARK"].includes(node.tagName)) {
    wrappers.push(node);
    node = node.firstElementChild;
  }
  for (const wrapper of wrappers.reverse()) {
    const copy = wrapper.cloneNode(false) as HTMLElement;
    copy.removeAttribute("id");
    copy.appendChild(formatted);
    formatted = copy;
  }
  const tail = doc.createTextNode(suffix);
  const controls = actions.cloneNode(true) as HTMLElement;
  controls.querySelector<HTMLElement>("[data-expand-operation]")?.setAttribute("hidden","");
  probe.className = root.className;
  probe.append(formatted,tail,controls);
  doc.body.appendChild(probe);
  try {
    const lineHeight = parseFloat(style.lineHeight) || parseFloat(style.fontSize)*1.2;
    function heightLimit() {
      // Inline operation buttons can extend the last line below the text baseline.
      const savedText = leaf.data, savedTail = tail.data;
      leaf.data = "M";
      tail.data = "";
      const height = Math.ceil(probe.getBoundingClientRect().height + (rows-1)*lineHeight);
      leaf.data = savedText;
      tail.data = savedTail;
      return height;
    }
    let maxHeight = heightLimit();
    const fits = ()=>probe.getBoundingClientRect().height <= maxHeight;
    if (fits()) return {text,prefix:text,clipped:false};
    tail.data = ending+suffix;
    controls.querySelector<HTMLElement>("[data-expand-operation]")?.removeAttribute("hidden");
    maxHeight = heightLimit();
    const characters = Array.from(text);
    let low = 0, high = characters.length;
    while (low < high) {
      const middle = Math.ceil((low+high)/2);
      leaf.data = characters.slice(0,middle).join("");
      if (fits()) low = middle;
      else high = middle-1;
    }
    return {text,prefix:characters.slice(0,low).join(""),clipped:true};
  } finally {probe.remove();}
}
export function useMeasurement(source:HTMLSpanElement|null,actions:RefObject<HTMLSpanElement|null>,
  config:TypographyEllipsisConfig, enabled:boolean, onEllipsis?: (clipped:boolean)=>void) {
  const [result,setResult] = useState(initial);
  const previous = useRef(false);
  const callback = useRef(onEllipsis);
  useLayoutEffect(()=>{callback.current=onEllipsis;},[onEllipsis]);
  const rows = config.rows && Number.isSafeInteger(config.rows) && config.rows>0 ? config.rows : 1;
  const css = Boolean(config.css);
  const ending = config.ellipsisStr ?? "...", suffix = config.suffix ?? "";
  useLayoutEffect(()=>{
    const element=source, controls=actions.current, root=element?.parentElement, view=root?.ownerDocument.defaultView;
    if (!enabled || !element || !controls || !root || !view) return;
    let live=true, frame:number|undefined;
    function schedule() {
      if (!live || frame!==undefined) return;
      const scheduled=view!.requestAnimationFrame(()=>{
        if (!live || frame!==scheduled) return;
        frame=undefined;
        const next=css ? {clipped:element!.scrollHeight>element!.clientHeight,prefix:"",text:element!.innerText ?? element!.textContent ?? ""} : measure(element!,controls!,rows,ending,suffix);
        if (!live || !next) return;
        setResult(old=>old.text===next.text && old.clipped===next.clipped && old.prefix===next.prefix ? old : next);
        if (previous.current!==next.clipped) {
          previous.current=next.clipped;
          callback.current?.(next.clipped);
        }
      });
      frame=scheduled;
    }
    const resize=view.ResizeObserver && new view.ResizeObserver(schedule);
    resize?.observe(root);
    const mutation=new view.MutationObserver(schedule);
    mutation.observe(element,{childList:true,subtree:true,characterData:true});
    mutation.observe(controls,{childList:true,subtree:true,characterData:true,attributes:true});
    mutation.observe(root,{attributes:true,attributeFilter:["style","class","dir"]});
    view.addEventListener("resize",schedule);
    root.ownerDocument.fonts?.addEventListener("loadingdone",schedule);
    schedule();
    return ()=>{
      live=false;
      if(frame!==undefined)view.cancelAnimationFrame(frame);
      resize?.disconnect();mutation.disconnect();
      view.removeEventListener("resize",schedule);
      root.ownerDocument.fonts?.removeEventListener("loadingdone",schedule);
    };
  },[source,actions,rows,ending,suffix,css,enabled]);
  return result;
}
