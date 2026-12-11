import {act,cleanup,fireEvent,render,within} from "@testing-library/react";
import {afterEach,expect,it,vi} from "vitest";
import {TimeGrid} from "../TimeGrid";
import {schedulerMessages} from "../locale";
import {schedulerDate} from "../core";
afterEach(cleanup);
const date=schedulerDate("2026-09-09"),column={date,key:"ward",label:"Ward",resource:{id:"a",label:"Ward"}};
const shift={id:"night",title:"Night",start:"2026-09-08T23:00",end:"2026-09-09T09:00",resourceIds:["a"]};
const second={...shift,id:"handoff",title:"Handoff",start:"2026-09-09T08:30",end:"2026-09-09T09:30"};
const props={columns:[column],events:[shift,second],locale:"en-US",messages:schedulerMessages["en-US"],startHour:8,endHour:10,step:30,onCreate:vi.fn(),onSelect:vi.fn()};
it("clips overnight shifts, splits overlapping lanes and emits the resource and exact local time",()=>{
  const create=vi.fn(),view=render(<TimeGrid {...props} onCreate={create} now={schedulerDate("2026-09-09T09:00")} today={date}/>);
  const night=view.getByRole("button",{name:/Night/}).closest<HTMLElement>(".c-scheduler__positioned-event")!;
  expect(night.style.top).toBe("0%");expect(night.style.height).toBe("50%");expect(night.style.width).toBe("50%");
  expect(view.getByRole("img").style.top).toBe("50%");
  fireEvent.click(view.getByRole("button",{name:/Ward 08:30/}));
  expect(create).toHaveBeenCalledWith(schedulerDate("2026-09-09T08:30"),"a",false);
  fireEvent.keyDown(view.getByRole("button",{name:/Ward All day/i}),{key:" "});
  expect(create).toHaveBeenLastCalledWith(date,"a",true);
});
it("retains the original overflow event and excludes shifts of other resources",()=>{
  const select=vi.fn(),view=render(<TimeGrid {...props} events={[shift,second,{...shift,id:"x",title:"Other",resourceIds:["b"]}]}
    overlapEventLimit={1} onSelect={select}/>);
  expect(view.queryByRole("button",{name:/Other/})).toBeNull();
  fireEvent.click(view.container.querySelector(".c-scheduler__overlap-more")!);
  fireEvent.click(within(view.getByRole("group")).getByRole("button",{name:/Handoff/}));
  expect(select.mock.lastCall?.[0]).toBe(second);
});
function pointer(target:EventTarget,type:string,id:number,y:number,pointerType="mouse"){
  const event=new MouseEvent(type,{bubbles:true,cancelable:true,button:0,clientX:10,clientY:y});
  Object.defineProperties(event,{pointerId:{value:id},pointerType:{value:pointerType}});
  fireEvent(target as Element,event);
}
function hitCell(element:Element){
  const previous=Object.getOwnPropertyDescriptor(document,"elementsFromPoint");
  Object.defineProperty(document,"elementsFromPoint",{configurable:true,value:()=>[element]});
  return ()=>{if(previous)Object.defineProperty(document,"elementsFromPoint",previous);else Reflect.deleteProperty(document,"elementsFromPoint");};
}
it("snaps a backward range, ignores other pointers and consumes the synthetic follow-up click",()=>{
  const range=vi.fn(),create=vi.fn();
  const view=render(<TimeGrid {...props} dragToCreate snapDuration={15} onCreateRange={range} onCreate={create}/>);
  const origin=view.getByRole("button",{name:/Ward 09:00/}),target=view.getByRole("button",{name:/Ward 08:00/});
  const restore=hitCell(target);
  try{
    pointer(origin,"pointerdown",1,100);pointer(document,"pointermove",2,0);
    expect(view.container.querySelector(".c-scheduler__range-selection")).toBeNull();
    pointer(document,"pointermove",1,0);
    expect(view.container.querySelector(".c-scheduler__range-selection")).toBeTruthy();
    pointer(document,"pointerup",1,0);
    expect(range).toHaveBeenCalledWith(schedulerDate("2026-09-09T08:00"),schedulerDate("2026-09-09T09:15"),"a");
    fireEvent.click(target);expect(create).not.toHaveBeenCalled();
  }finally{restore();}
});
it("lets touch scrolling win before the hold and cancels an active range when the grid becomes locked",()=>{
  const range=vi.fn(),view=render(<TimeGrid {...props} dragToCreate onCreateRange={range}/>);
  const origin=view.getByRole("button",{name:/Ward 08:00/}),target=view.getByRole("button",{name:/Ward 08:30/});
  const restore=hitCell(target);
  try{
    pointer(origin,"pointerdown",3,0,"touch");pointer(document,"pointermove",3,16,"touch");pointer(document,"pointerup",3,16,"touch");
    expect(range).not.toHaveBeenCalled();
    pointer(origin,"pointerdown",2,0);pointer(document,"pointermove",2,32);
    view.rerender(<TimeGrid {...props} locked dragToCreate onCreateRange={range}/>);
    expect(view.container.querySelector(".c-scheduler__range-selection")).toBeNull();
    pointer(document,"pointerup",2,32);
    expect(range).not.toHaveBeenCalled();
  }finally{restore();}
});
it("claims touch movement after a hold and cancels selection when a second finger lands",()=>{
  vi.useFakeTimers();
  const range=vi.fn();
  const view=render(<TimeGrid {...props} dragToCreate onCreateRange={range}/>);
  const origin=view.getByRole("button",{name:/Ward 08:00/});
  const target=view.getByRole("button",{name:/Ward 08:30/});
  const restore=hitCell(target);
  function touch(type:"touchstart"|"touchmove",count:number) {
    const event=new Event(type,{bubbles:true,cancelable:true});
    Object.defineProperty(event,"touches",{value:Array.from({length:count},(_,identifier)=>({identifier}))});
    fireEvent(origin,event);
    return event.defaultPrevented;
  }
  try {
    pointer(origin,"pointerdown",1,0,"touch");
    expect(touch("touchmove",1)).toBe(false);
    act(()=>vi.advanceTimersByTime(350));
    expect(touch("touchmove",1)).toBe(true);
    pointer(document,"pointermove",1,32,"touch");
    expect(view.container.querySelector(".c-scheduler__range-selection")).toBeTruthy();
    expect(touch("touchstart",2)).toBe(false);
    expect(view.container.querySelector(".c-scheduler__range-selection")).toBeNull();
    expect(touch("touchmove",1)).toBe(false);
    pointer(document,"pointerup",1,32,"touch");
    expect(range).not.toHaveBeenCalled();

    pointer(origin,"pointerdown",2,0,"touch");
    act(()=>vi.advanceTimersByTime(350));
    expect(touch("touchmove",1)).toBe(true);
    pointer(document,"pointermove",2,32,"touch");
    pointer(document,"pointerup",2,32,"touch");
    expect(range).toHaveBeenCalledExactlyOnceWith(schedulerDate("2026-09-09T08:00"),schedulerDate("2026-09-09T09:00"),"a");
    expect(touch("touchmove",1)).toBe(false);
  } finally {
    restore();
    vi.useRealTimers();
  }
});
it("uses logical lane offsets in RTL, supports custom physical positions and falls back for invalid widths",()=>{
  const view=render(<TimeGrid {...props} dir="rtl" eventLayout="stack"/>);
  const card=()=>view.getByRole("button",{name:/Handoff/}).closest<HTMLElement>(".c-scheduler__positioned-event")!;
  expect(card().style.insetInlineStart).toBe("50%");
  expect(card().className).toContain("positioned-event--stack");
  view.rerender(<TimeGrid {...props} dir="rtl" eventLayout={()=>({left:0.2,width:0.75})}/>);
  expect(card().style.left).toBe("20%");
  expect(card().style.width).toBe("75%");
  view.rerender(<TimeGrid {...props} dir="rtl" eventLayout={()=>({left:0.5,width:0.75})}/>);
  expect(card().style.left).toBe("");
  expect(card().style.insetInlineStart).toBe("50%");
});
it("keeps all-day selection separate from creating slots, including when the resource is disabled",()=>{
  const create=vi.fn(),select=vi.fn();
  const allDay={...shift,id:"all",title:"Workshop",start:"2026-09-09",end:"2026-09-10",allDay:true};
  const view=render(<TimeGrid {...props} events={[allDay]} columns={[{...column,resource:{...column.resource,disabled:true}}]}
    selectionMode selectedKeys={["all"]} onCreate={create} onSelect={select}/>);
  const event=view.getByRole("button",{name:"Workshop"});
  expect(event.getAttribute("aria-pressed")).toBe("true");
  fireEvent.click(event);
  expect(select).toHaveBeenCalledWith(allDay);
  fireEvent.keyDown(view.getByRole("button",{name:/Ward All day/i}),{key:"Enter"});
  fireEvent.click(view.getByRole("button",{name:/Ward 08:00/}));
  expect(create).not.toHaveBeenCalled();
});
