import {createPortal} from "react-dom";
import {cleanup, fireEvent, render} from "@testing-library/react";
import {afterEach, onTestFinished, expect, it, vi} from "vitest";
import {Calendar} from "../Calendar";

afterEach(cleanup);
it("preserves the default date's local time when navigating", () => {
  const onPanelChange = vi.fn();
  const view = render(<Calendar defaultValue={new Date(2024, 0, 31, 16, 45)} onPanelChange={onPanelChange}/>);
  fireEvent.click(view.container.querySelectorAll(".c-calendar-header-icon")[1]);
  expect(onPanelChange).toHaveBeenCalledExactlyOnceWith(new Date(2024, 1, 29, 16, 45));
});

it("keeps the calendar usable when a controlled date is invalid", () => {
  const onChange = vi.fn();
  const view = render(<Calendar value={new Date(NaN)} defaultValue={new Date(2024, 1, 29)} onChange={onChange}/>);
  const leapDay = view.getByRole("button", {name: "2024-02-29"});
  expect(leapDay.getAttribute("tabindex")).toBe("0");
  fireEvent.click(leapDay);
  expect(onChange).toHaveBeenCalledExactlyOnceWith(new Date(2024, 1, 29));
});

it("keeps navigation independent of controlled selection and syncs a replacement value", () => {
  const change = vi.fn(), valueChange = vi.fn(), panel = vi.fn();
  const props = {value:new Date(2024,0,31), onChange:change, onValueChange:valueChange, onPanelChange:panel,
    renderHeader:({month}:{month:number}) => `Month ${month}`};
  const view = render(<Calendar {...props}/>);
  fireEvent.click(view.container.querySelectorAll(".c-calendar-header-icon")[1]);
  expect(view.getByText("Month 2")).toBeTruthy();
  expect(panel.mock.calls[0][0]).toEqual(new Date(2024,1,29));
  expect(change).not.toHaveBeenCalled();
  expect(valueChange).not.toHaveBeenCalled();
  fireEvent.click(view.getByRole("button",{name:"2024-02-13"}));
  expect(change.mock.calls[0][0]).toEqual(new Date(2024,1,13));
  expect(valueChange).toHaveBeenCalledExactlyOnceWith(new Date(2024,1,13));
  expect(change.mock.invocationCallOrder[0]).toBeLessThan(valueChange.mock.invocationCallOrder[0]);
  expect(valueChange.mock.invocationCallOrder[0]).toBeLessThan(panel.mock.invocationCallOrder[1]);
  expect(view.container.querySelector(".c-calendar-cell-selected")?.textContent).toBe("31");
  view.rerender(<Calendar {...props} value={new Date(2026,5,3)}/>);
  expect(view.getByText("Month 6")).toBeTruthy();
  expect(view.container.querySelector('[tabindex="0"][data-calendar-cell]')?.getAttribute("aria-label")).toBe("2026-06-03");
  expect(panel).toHaveBeenCalledTimes(2);
});
it("keeps Today disabled in both locations and permits selection after reconfiguration", () => {
  const change = vi.fn();
  const props = {panel:true, panelTodayBtn:true, panelWidth:300, onChange:change, defaultMode:"year" as const};
  const view = render(<Calendar {...props} allowSelect={false}/>);
  const footer = view.container.querySelector<HTMLButtonElement>(".c-calendar-footer-btn-wrapper button")!;
  expect(footer.disabled).toBe(true);
  expect(view.container.querySelector<HTMLButtonElement>(".c-calendar-header-left button:last-child")!.disabled).toBe(true);
  expect((view.container.firstChild as HTMLElement).style.width).toBe("300px");
  fireEvent.click(footer);
  expect(change).not.toHaveBeenCalled();
  view.rerender(<Calendar {...props} panelWidth={320}/>);
  fireEvent.click(footer);
  expect(change.mock.calls[0][0].toDateString()).toBe(new Date().toDateString());
});
it("proposes controlled mode changes and applies an uncontrolled change without selecting", () => {
  const modeChange = vi.fn(), change = vi.fn(), panelChange = vi.fn();
  const props = {panel:true, onModeChange:modeChange, onChange:change, onPanelChange:panelChange};
  const view = render(<Calendar {...props} mode="month"/>);
  fireEvent.click(view.getAllByRole("radio")[1]);
  expect(modeChange).toHaveBeenCalledWith("year");
  expect(view.container.querySelector(".c-calendar-mode-month")).toBeTruthy();
  view.rerender(<Calendar {...props}/>);
  fireEvent.click(view.getAllByRole("radio")[1]);
  expect(view.container.querySelector(".c-calendar-mode-year")).toBeTruthy();
  expect(change).not.toHaveBeenCalled();
  expect(panelChange).not.toHaveBeenCalled();
});

it("selects from the entire week-mode day cell in the full year exactly once", () => {
  const change = vi.fn();
  const field = (allowSelect: boolean) => <Calendar defaultMode="year" isWeek allowSelect={allowSelect}
    defaultValue={new Date(2024, 0, 1)} onChange={change}
    renderCell={({month,date}) => month === 2 && date === 29 ? <span>Stocktake</span> : null}/>;
  const view = render(field(true));
  const day = view.container.querySelector('[data-calendar-current][data-calendar-cell="2024-02-29"]')!;
  fireEvent.click(day.parentElement!);
  expect(change).toHaveBeenCalledExactlyOnceWith(new Date(2024, 1, 29));
  fireEvent.click(day.querySelector("span")!);
  expect(change).toHaveBeenCalledTimes(2);
  fireEvent.keyDown(day, {key:"Enter"});
  expect(change).toHaveBeenCalledTimes(3);
  view.rerender(field(false));
  fireEvent.click(day.parentElement!);
  expect(change).toHaveBeenCalledTimes(3);
});

it.each([false, true])("keeps one Tab entry when the focused month disappears on a view switch (panel: %s)", panel => {
  const change = vi.fn(), panelChange = vi.fn();
  const field = (mode: "month" | "year") => <Calendar mode={mode} panel={panel}
    defaultValue={new Date(2024, 1, 29)} onChange={change} onPanelChange={panelChange}/>;
  const view = render(field("year"));
  const entry = () => Array.from(view.container.querySelectorAll<HTMLElement>(
    '[data-calendar-current][tabindex="0"]'), node => node.dataset.calendarCell);
  const start = view.container.querySelector('[data-calendar-current][tabindex="0"]')!;
  fireEvent.keyDown(start, {key: "ArrowDown"});
  expect(entry()).toEqual([panel ? "2024-05" : "2024-03-07"]);
  view.rerender(field("month"));
  expect(entry()).toEqual(["2024-02-29"]);
  view.rerender(field("year"));
  expect(entry()).toEqual([panel ? "2024-02" : "2024-02-29"]);
  expect(change).not.toHaveBeenCalled();
  expect(panelChange).not.toHaveBeenCalled();
});

it("starts on the configured leap day and respects an explicit selection override", () => {
  Calendar.setPropsDefaults({defaultValue:new Date(2024,1,29), panel:true, allowSelect:false});
  onTestFinished(() => Calendar.setPropsDefaults({defaultValue:undefined, panel:undefined, allowSelect:undefined}));
  const change = vi.fn();
  const mode = vi.fn();
  const view = render(<Calendar onChange={change} onModeChange={mode}/>);
  const leapDay = view.getByRole("button",{name:"2024-02-29"});
  expect(leapDay.getAttribute("tabindex")).toBe("0");
  fireEvent.click(leapDay);
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(view.getAllByRole("radio")[1]);
  expect(mode.mock.calls).toEqual([["year"]]);
  expect(change).not.toHaveBeenCalled();
  view.rerender(<Calendar mode="month" allowSelect onChange={change}/>);
  fireEvent.click(view.getByRole("button",{name:"2024-02-28"}));
  expect(change.mock.calls).toEqual([[new Date(2024,1,28)]]);
});

it.each([false, true])("keeps portaled custom content outside date selection and focus (week: %s)", isWeek => {
  const change = vi.fn(), panel = vi.fn();
  const view = render(<Calendar defaultValue={new Date(2024, 1, 28)} isWeek={isWeek}
    onChange={change} onPanelChange={panel}
    renderCell={({year, month, date}) => year === 2024 && month === 2 && date === 29 ? <>
      <span>Stocktake</span>
      {createPortal(<button type="button">Open stock report</button>, document.body)}
    </> : null}/>);
  const leapDay = view.getByRole("button", {name:"2024-02-29"});
  const portal = view.getByRole("button", {name:"Open stock report"});
  fireEvent.focus(portal);
  expect(leapDay.getAttribute("tabindex")).toBe("-1");
  fireEvent.click(portal);
  expect(change).not.toHaveBeenCalled();
  expect(panel).not.toHaveBeenCalled();
  fireEvent.click(view.getByText("Stocktake"));
  expect(change.mock.calls).toEqual([[new Date(2024, 1, 29)]]);
  expect(panel.mock.calls).toEqual([[new Date(2024, 1, 29)]]);
});
