import {cleanup,fireEvent,render,within} from "@testing-library/react";
import {afterEach,expect,it,vi} from "vitest";
import {MonthView} from "../MonthView";
import {schedulerMessages} from "../locale";
import {schedulerDate} from "../core";
afterEach(cleanup);
it("clips overnight events at the exclusive end and selects original overflow items",()=>{
  const first=schedulerDate("2026-09-09"),second=schedulerDate("2026-09-10");
  const events=[{id:"a",title:"Night",start:"2026-09-08T23:00:00",end:"2026-09-10T00:00:00"},
    {id:"b",title:"Delivery",start:"2026-09-09",end:"2026-09-11",allDay:true}];
  const create=vi.fn(),select=vi.fn();
  const view=render(<MonthView days={[first,second]} date={first} weekdayCount={2} messages={schedulerMessages["en-US"]} locale="en-US"
    events={events} monthLimit={1} onCreate={create} onSelect={select}/>);
  const cells=view.container.querySelectorAll<HTMLElement>("[data-scheduler-date]");
  expect(within(cells[1]).queryByRole("button",{name:/Night/})).toBeNull();
  fireEvent.click(cells[0].querySelector(".c-scheduler__month-more")!);
  fireEvent.click(within(view.getByRole("group")).getByRole("button",{name:/Delivery/}));
  expect(select.mock.lastCall?.[0]).toBe(events[1]);
  expect(create).not.toHaveBeenCalled();
  fireEvent.click(cells[1]);
  expect(create).toHaveBeenLastCalledWith(second);
});
