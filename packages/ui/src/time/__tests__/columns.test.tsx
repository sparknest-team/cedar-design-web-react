import {cleanup,fireEvent,render,within} from "@testing-library/react";
import {afterEach,expect,it,vi} from "vitest";
import {TimeColumns} from "../TimeColumns";
afterEach(cleanup);

it("moves focus across desktop columns in RTL without selecting until Space",()=>{
  const change=vi.fn();
  const view=render(<div dir="rtl"><TimeColumns value="13:00" rules={{format:"HH:mm",step:{minute:15},
    disabledMinutes:()=>[15]}} prefix="c-timepicker" onSelect={change}/></div>);
  const hours=view.getByRole("listbox",{name:"Hours"}), minutes=view.getByRole("listbox",{name:"Minutes"});
  const hour=within(hours).getByRole("option",{name:"13"});
  hour.focus();
  fireEvent.keyDown(hour,{key:"ArrowLeft"});
  expect(document.activeElement).toBe(within(minutes).getByRole("option",{name:"00"}));
  fireEvent.keyDown(document.activeElement!,{key:"ArrowDown"});
  expect(document.activeElement).toBe(within(minutes).getByRole("option",{name:"30"}));
  expect(change).not.toHaveBeenCalled();
  fireEvent.keyDown(document.activeElement!,{key:" "});
  expect(change).toHaveBeenCalledWith("13:30");
});

it("uses 24-hour callback values for the PM list and keeps format literals and casing",()=>{
  const change=vi.fn(), disabledMinutes=vi.fn((hour?:number)=>hour===13?[30]:[]);
  const view=render(<TimeColumns value="01 h 15 PM" rules={{format:"hh [h] mm A",step:{minute:15},disabledMinutes,
    hideDisabledOptions:true}} prefix="c-timepicker" onSelect={change}/>);
  expect(disabledMinutes).toHaveBeenCalledWith(13);
  expect(within(view.getByRole("listbox",{name:"Minutes"})).queryByRole("option",{name:"30"})).toBeNull();
  fireEvent.click(within(view.getByRole("listbox",{name:"AM/PM"})).getByRole("option",{name:"AM"}));
  expect(change).toHaveBeenCalledWith("01 h 15 AM");
});

it("exposes inclusive minute bounds, prevents disabled selection and updates after constraints change",()=>{
  const change=vi.fn();
  const base={format:"HH:mm",min:"08:30",max:"09:15",step:{minute:15}};
  const view=render(<TimeColumns value="08:30" rules={base} prefix="c-timepicker" onSelect={change}/>);
  const minute=(name:string)=>within(view.getByRole("listbox",{name:"Minutes"})).getByRole("option",{name});
  expect(minute("15").getAttribute("aria-disabled")).toBe("true");
  fireEvent.click(minute("15"));
  expect(change).not.toHaveBeenCalled();
  view.rerender(<TimeColumns value="09:00" rules={base} prefix="c-timepicker" onSelect={change}/>);
  fireEvent.click(minute("15"));
  expect(change).toHaveBeenCalledWith("09:15");
  expect(minute("30").getAttribute("aria-disabled")).toBe("true");
});

it("keeps vertical boundary keys inside the column without scrolling or selecting",()=>{
  const onSelect=vi.fn(), onKeyDown=vi.fn();
  const view=render(<div onKeyDown={onKeyDown}><TimeColumns value="12:00" rules={{format:"HH:mm",step:{minute:30}}}
    prefix="c-timepicker" onSelect={onSelect}/></div>);
  const minutes=within(view.getByRole("listbox",{name:"Minutes"}));
  for (const [label,key] of [["00","ArrowUp"],["30","ArrowDown"]]) {
    const option=minutes.getByRole("option",{name:label});
    option.focus();
    expect(fireEvent.keyDown(option,{key})).toBe(false);
    expect(document.activeElement).toBe(option);
  }
  expect(onKeyDown).not.toHaveBeenCalled();
  expect(onSelect).not.toHaveBeenCalled();
});

it("moves across columns inside a shadow host without consuming boundary or IME keys", () => {
  const host = document.createElement("section");
  const shadow = host.attachShadow({ mode: "open" });
  const mount = document.createElement("div");
  shadow.append(mount);
  document.body.append(host);
  const change = vi.fn();
  const view = render(<TimeColumns value="13:10" rules={{format:"HH:mm"}} prefix="c-timepicker" onSelect={change}/>, { container: mount, baseElement: mount });
  try {
    const [first, second] = view.getAllByRole("listbox");
    const selected = (box: HTMLElement) => box.querySelector<HTMLElement>('[role=option][aria-selected=true]')!;
    const from = selected(first!), to = selected(second!);
    host.dir = "rtl";
    from.focus();
    expect(fireEvent.keyDown(from, { key: "ArrowRight" })).toBe(true);
    expect(fireEvent.keyDown(from, { key: "ArrowLeft", keyCode: 229 })).toBe(true);
    expect(shadow.activeElement).toBe(from);
    expect(fireEvent.keyDown(from, { key: "ArrowLeft" })).toBe(false);
    expect(shadow.activeElement).toBe(to);
    host.dir = "ltr";
    fireEvent.keyDown(to, { key: "ArrowLeft" });
    expect(shadow.activeElement).toBe(from);
    expect(change).not.toHaveBeenCalled();
  } finally {
    view.unmount();
    host.remove();
  }
});

it.each(["click", "Enter", " "])("recenters the selected option on %s in a range wheel", action => {
  const choose = vi.fn();
  const view = render(<TimeColumns value="13:10" rules={{format:"HH:mm"}}
    prefix="c-timepicker" overlayScrollbar onSelect={choose}/>);
  const list = view.getByRole("listbox", {name:"Minutes"});
  const option = within(list).getByRole("option", {name:"10"});
  const scrollport = list.parentElement!;
  Object.defineProperty(scrollport,"clientHeight",{value:100});
  Object.defineProperty(option,"offsetTop",{value:210});
  Object.defineProperty(option,"offsetHeight",{value:20});
  scrollport.scrollTop = 145;
  if (action === "click") fireEvent.click(option);
  else fireEvent.keyDown(option, {key:action});
  expect(scrollport.scrollTop).toBe(170);
  expect(choose.mock.calls).toEqual([["13:10"]]);
});
