"use client";
import { applyPriorities, outerStyles, type ScrollbarOuterStyle } from "./outer-style";
import { createNamespace } from "@cedar-design/shared-react";
import { useConfig } from "../config-provider/context";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { anchorDirection, observeAnchorDirection } from "../trigger/anchor-direction";
import { forwardRef, useCallback, useRef, useState, type CSSProperties, useImperativeHandle, type HTMLAttributes, type Ref, type RefObject } from "react";

type OuterClass = string | Record<string,boolean> | readonly OuterClass[];
export interface ListScrollbarProps {
  type?:"track"|"embed";
  hide?:boolean;
  disableHorizontal?:boolean;
  disableVertical?:boolean;
  outerClass?:OuterClass;
  outerStyle?:ScrollbarOuterStyle;
}
function classes(value?:OuterClass):string {
  if (!value) return "";
  if (typeof value==="string") return value;
  if (Array.isArray(value)) return value.map(classes).filter(Boolean).join(" ");
  return Object.entries(value).filter(([,enabled])=>enabled).map(([key])=>key).join(" ");
}
interface Axis {
  track:number;
  thumb:number;
  offset:number;
  range:number;
}
function axis(client:number,content:number,track:number,scroll:number):Axis {
  const thumb=Math.max(0,Math.min(track,Math.max(20,Math.round(track*client/(content || 1)))));
  const range=Math.max(0,content-client);
  const offset=range ? Math.round(Math.min(range,Math.max(0,scroll))*(track-thumb)/range) : 0;
  return {track,thumb,offset,range};
}
function Track({prefix,vertical,reversed=false,geometry,setScroll,style,trackNode}:{prefix:string;vertical:boolean;reversed?:boolean;geometry:Axis;setScroll:(value:number)=>void;style:CSSProperties;trackNode:RefObject<HTMLDivElement | null>}) {
  const orientation=vertical?"vertical":"horizontal";
  const {track,thumb,offset,range}=geometry;
  const stopDrag = useRef<(() => void) | null>(null);
  const latest = useRef({geometry, setScroll});
  useLayoutEffect(() => { latest.current = {geometry, setScroll}; });
  useLayoutEffect(() => () => stopDrag.current?.(), [vertical, reversed, track, thumb, range]);
  const [dragging,setDragging]=useState(false);
  const thumbNode=useRef<HTMLDivElement>(null);
  function scrollToOffset(pixel: number) {
    const { geometry: axis, setScroll: scroll } = latest.current;
    const travel = axis.track - axis.thumb;
    if (travel > 0) scroll(Math.min(1, Math.max(0, pixel / travel)) * axis.range);
  }
  return <div ref={trackNode} data-scrollbar-track="" className={prefix+"-track "+prefix+"-track-direction-"+orientation} style={style}
    onPointerDown={event=>{
      if (event.target !== event.currentTarget || event.button !== 0 || event.isPrimary === false || !thumbNode.current) return;
      event.preventDefault();
      stopDrag.current?.();
      const rect = thumbNode.current.getBoundingClientRect();
      const forward = vertical ? event.clientY > rect.top : event.clientX > rect.left;
      scrollToOffset(offset + (forward ? thumb : -thumb));
    }}>
    <div ref={thumbNode} className={[prefix+"-thumb",prefix+"-thumb-direction-"+orientation,dragging && prefix+"-thumb-dragging"].filter(Boolean).join(" ")}
      style={vertical?{height:thumb,width:"100%",top:offset,touchAction:"none"}:{width:thumb,height:"100%",left:offset,touchAction:"none"}}
      onPointerDown={event=>{
        if (event.button !== 0 || event.isPrimary === false || stopDrag.current) return;
        const node = event.currentTarget;
        const view = node.ownerDocument.defaultView;
        if (!view) return;
        event.preventDefault();
        const id = event.pointerId;
        const rect = node.getBoundingClientRect();
        const inset = vertical ? event.clientY - rect.top : event.clientX - rect.left;
        function move(pointer: PointerEvent) {
          if (pointer.pointerId !== id || stopDrag.current !== finish) return;
          const bounds = trackNode.current?.getBoundingClientRect();
          if (bounds) scrollToOffset((vertical ? pointer.clientY - bounds.top : pointer.clientX - bounds.left) - inset);
        }
        function end(pointer: PointerEvent) {
          if (pointer.pointerId === id) finish();
        }
        function finish() {
          if (stopDrag.current !== finish) return;
          stopDrag.current = null;
          view!.removeEventListener("pointermove", move);
          view!.removeEventListener("pointerup", end);
          view!.removeEventListener("pointercancel", end);
          view!.removeEventListener("blur", finish);
          view!.removeEventListener("contextmenu", finish);
          node.removeEventListener("lostpointercapture", end);
          setDragging(false);
          try { if (node.hasPointerCapture?.(id)) node.releasePointerCapture(id); } catch { /* Already released. */ }
        }
        stopDrag.current = finish;
        view.addEventListener("pointermove", move);
        view.addEventListener("pointerup", end);
        view.addEventListener("pointercancel", end);
        view.addEventListener("blur", finish);
        view.addEventListener("contextmenu", finish);
        node.addEventListener("lostpointercapture", end);
        setDragging(true);
        try { node.setPointerCapture?.(id); } catch { /* The owner window also receives drag events. */ }
      }}>
      <div className={prefix+"-thumb-bar"}/>
    </div>
  </div>;
}
const initial={left:0,top:0,width:0,height:0,outerWidth:0,outerHeight:0,contentWidth:0,contentHeight:0,x:0,y:0,rtl:false,thickness:15};
export interface ScrollbarInstance {
  readonly containerRef:HTMLDivElement | null;
  scrollTo(options?: number | ScrollToOptions, y?: number): void;
  scrollTop(top: number): void;
  scrollLeft(left: number): void;
}
export interface ScrollbarProps extends Omit<HTMLAttributes<HTMLDivElement>, "onScroll">, ListScrollbarProps {
  ref?: Ref<ScrollbarInstance>;
  onScroll?: (event: Event) => void;
}
export const scrollbarProps = {
  type: {type: String, default: "embed"},
  outerClass: [String, Object, Array],
  outerStyle: {type: [String, Object, Array, Boolean], default: undefined, validator: (value: unknown) => value !== true},
  hide: Boolean,
  disableHorizontal: Boolean,
  disableVertical: Boolean,
} as const;

// Table scrollports retain their DOM nodes when the custom tracks are disabled.
type SurfaceProps = ScrollbarProps & {viewportRef?: Ref<HTMLDivElement>; native?: boolean};
export const ScrollbarSurface = forwardRef<ScrollbarInstance, SurfaceProps>(function ScrollbarSurface({viewportRef, native, type = "embed", hide, disableHorizontal, disableVertical,
  outerClass, outerStyle, onScroll, children, className, style, ...attrs}, ref) {
  const prefix = createNamespace("scrollbar", useConfig().prefixCls).n();
  const outer = useRef<HTMLDivElement>(null);
  const customStyle = outerStyles(native ? undefined : outerStyle);
  useLayoutEffect(() => { applyPriorities(outer.current, customStyle); });
  const viewport = useRef<HTMLDivElement>(null);
  const active = useRef(false);
  useLayoutEffect(() => {
    active.current = true;
    return () => { active.current = false; };
  }, []);
  const horizontalTrack = useRef<HTMLDivElement>(null);
  const verticalTrack = useRef<HTMLDivElement>(null);
  useImperativeHandle(viewportRef, () => viewport.current!, []);
  useImperativeHandle(ref, () => ({
    get containerRef() {return viewport.current;},
    scrollTo(options, y) {
      if (typeof options === "object") viewport.current?.scrollTo(options);
      else if (options !== undefined || y !== undefined) viewport.current?.scrollTo(options ?? 0, y ?? 0);
    },
    scrollTop(top) { viewport.current?.scrollTo({top}); },
    scrollLeft(left) { viewport.current?.scrollTo({left}); },
  }), []);
  const [box,setBox]=useState(initial);
  const read=useCallback(()=>{
    const el=viewport.current, win=el?.ownerDocument.defaultView;
    if(!active.current || !el || !win) return;
    const style=win.getComputedStyle(el);
    const rtl = style.direction === "rtl" || (!style.direction && anchorDirection(el) === "rtl");
    const track = horizontalTrack.current ?? verticalTrack.current;
    const dimension = horizontalTrack.current ? "height" : "width";
    const thickness = track ? Number.parseFloat(win.getComputedStyle(track)[dimension]) : NaN;
    const next={left:el.offsetLeft,top:el.offsetTop,width:el.clientWidth,height:el.clientHeight,outerWidth:el.offsetWidth,outerHeight:el.offsetHeight,contentWidth:el.scrollWidth,contentHeight:el.scrollHeight,
      rtl,x:rtl?el.scrollWidth-el.clientWidth+el.scrollLeft:el.scrollLeft,y:el.scrollTop};
    setBox(old => {
      const measured = { ...next, thickness: Number.isFinite(thickness) && thickness >= 0 ? thickness : old.thickness };
      return Object.keys(measured).every(k => old[k as keyof typeof old] === measured[k as keyof typeof measured]) ? old : measured;
    });
  },[]);
  useLayoutEffect(()=>{
    const el=viewport.current;
    if(!el || native) return;
    const win=el.ownerDocument.defaultView;
    const observer=win?.ResizeObserver && new win.ResizeObserver(read);
    function observe() {
      observer?.disconnect();
      if(!el) return;
      observer?.observe(el);
      for(const child of el.children) observer?.observe(child);
      read();
    }
    observe();
    const mutation=win?.MutationObserver && new win.MutationObserver(observe);
    mutation?.observe(el,{subtree:true,childList:true,characterData:true,attributes:true});
    win?.addEventListener("resize",read);
    return ()=>{observer?.disconnect();mutation?.disconnect();win?.removeEventListener("resize",read);};
  },[read,native]);
  // Measure prop-driven layout changes without remeasuring each update made
  // by the measurement itself. Resize observers handle subsequent layout.
  useLayoutEffect(() => {
    if (!native) read();
  }, [read, native, children, className, style, outerClass, outerStyle, prefix, attrs.dir,
    type, hide, disableHorizontal, disableVertical]);
  const horizontal=!disableHorizontal && box.width>0 && box.outerWidth>0 && box.contentWidth>box.width;
  const vertical=!disableVertical && box.height>0 && box.outerHeight>0 && box.contentHeight>box.height;
  useLayoutEffect(() => {
    const el = viewport.current;
    if (el && horizontal && !native && !hide) return observeAnchorDirection(el, undefined, read, true);
  }, [horizontal, native, hide, read]);
  useLayoutEffect(() => {
    const Observer = viewport.current?.ownerDocument.defaultView?.ResizeObserver;
    if (!Observer || native || hide) return;
    const observer = new Observer(read);
    if (horizontalTrack.current) observer.observe(horizontalTrack.current);
    if (verticalTrack.current) observer.observe(verticalTrack.current);
    return () => observer.disconnect();
  }, [horizontal, vertical, hide, native, read]);
  const both=horizontal && vertical,space=box.thickness;
  const h=axis(box.width,box.contentWidth,Math.max(0,box.outerWidth-(both && type==="embed"?space:0)),box.x);
  const v=axis(box.height,box.contentHeight,Math.max(0,box.outerHeight-(both && type==="embed"?space:0)),box.y);
  return <div ref={outer} className={native ? undefined : [prefix,prefix+"-type-"+type,both && prefix+"-both",classes(outerClass)].filter(Boolean).join(" ")}
    style={native ? {display:"contents"} : {paddingRight:vertical && type==="track"?space:undefined,paddingBottom:horizontal && type==="track"?space:undefined,...customStyle}}>
    <div {...attrs} ref={viewport} className={[!native && prefix+"-container",className].filter(Boolean).join(" ")} style={native ? style : {overflow:"auto",...style}}
      onScroll={event=>{
        if (!active.current) return;
        if (!native) read();
        onScroll?.(event.nativeEvent);
      }}>{children}</div>
    {!native && !hide && horizontal && <Track prefix={prefix} trackNode={horizontalTrack} vertical={false} reversed={box.rtl} geometry={h} style={{left:box.left,width:h.track,top:box.top+Math.max(0,box.outerHeight-(type==="embed"?space:0)),right:"auto",bottom:"auto"}}
      setScroll={x=>{if(viewport.current) viewport.current.scrollLeft=box.rtl?x-h.range:x;}}/>}
    {!native && !hide && vertical && <Track prefix={prefix} trackNode={verticalTrack} vertical geometry={v} style={{top:box.top,height:v.track,left:box.left+Math.max(0,box.outerWidth-(type==="embed"?space:0)),right:"auto",bottom:"auto"}}
      setScroll={y=>{if(viewport.current) viewport.current.scrollTop=y;}}/>}
  </div>;
});

const ScrollbarControl = forwardRef<ScrollbarInstance, ScrollbarProps>(function Scrollbar(props, ref) {
  return <ScrollbarSurface {...props} ref={ref}/>;
});
export const Scrollbar = withPropsDefaults<ScrollbarProps, ScrollbarInstance>(ScrollbarControl, scrollbarProps);
