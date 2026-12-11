import { act, cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Time } from "../index";
import { TimeRange } from "../../time-range";

afterEach(cleanup);

it.each([
  {showNextDay: true, endValue: "12:45 AM", commits: [[["11:30 PM", "12:45 AM"]]]},
  {showNextDay: false, endValue: "12:30 AM", commits: []},
])("displays local range inputs and checks overnight commits (showNextDay: $showNextDay)", ({showNextDay, endValue, commits}) => {
  const change = vi.fn();
  const view = render(<TimeRange editMode="direct" inputEditable format="hh:mm A" showNextDay={showNextDay}
    defaultValue={[new Date(2026, 8, 23, 23, 30), new Date(2026, 8, 24, 0, 30).getTime()]}
    onValueChange={change} />);
  const [start, end] = view.getAllByRole("combobox") as HTMLInputElement[];
  expect([start.value, end.value]).toEqual(["11:30 PM", "12:30 AM"]);
  fireEvent.change(end, {target: {value: "12:45 AM"}});
  fireEvent.keyDown(end, {key: "Enter"});
  expect(change.mock.calls).toEqual(commits);
  expect(end.value).toBe(endValue);
});

it("preserves a localized literal and rejects text without the literal", () => {
  const change = vi.fn();
  const view = render(<Time editMode="direct" inputEditable format="[时间] HH:mm"
    defaultValue="时间 09:30" onValueChange={change} />);
  const input = view.getByRole("combobox") as HTMLInputElement;
  fireEvent.change(input, {target: {value: "10:15"}});
  fireEvent.keyDown(input, {key: "Enter"});
  expect(input.value).toBe("时间 09:30");
  expect(change).not.toHaveBeenCalled();
  fireEvent.change(input, {target: {value: "时间 10:15"}});
  fireEvent.keyDown(input, {key: "Enter"});
  expect(change).toHaveBeenCalledExactlyOnceWith("时间 10:15");
});

it.each(["single", "range"] as const)("leaves the %s panel and draft intact during IME key events", kind => {
  const change = vi.fn();
  const update = vi.fn();
  const props = {onValueChange: update, editMode: "direct" as const, format: "HH:mm", inputEditable: true, defaultOpen: true,
    onChange: change};
  const view = render(kind === "single" ? <Time {...props} defaultValue="08:30"/> :
    <TimeRange {...props} defaultValue={["08:00","17:00"]}/>);
  const input = view.getAllByRole("combobox").at(-1) as HTMLInputElement;
  act(() => input.focus());
  fireEvent.compositionStart(input);
  fireEvent.change(input, {target: {value: "18:30"}});
  for (const key of ["Enter", "Escape"]) fireEvent.keyDown(input, {key});
  expect(input.value).toBe("18:30");
  expect(view.getByRole("dialog")).toBeTruthy();
  fireEvent.compositionEnd(input);
  for (const key of ["Enter", "Escape"]) fireEvent.keyDown(input, {key, keyCode: 229});
  expect(input.value).toBe("18:30");
  expect(view.getByRole("dialog")).toBeTruthy();
  expect(change).not.toHaveBeenCalled();
  fireEvent.keyDown(input, {key:"Enter"});
  expect(update).toHaveBeenCalledExactlyOnceWith(kind === "single" ? "18:30" : ["08:00","18:30"]);
  expect(update).toHaveBeenCalledBefore(change);
  expect(change.mock.lastCall?.[0]).toEqual(kind === "single" ? "18:30" : ["08:00","18:30"]);
  expect(view.queryByRole("dialog")).toBeNull();
});

it("commits a valid time on blur without refocusing and discards invalid or composing text", () => {
  const change = vi.fn();
  const view = render(<><Time editMode="direct" inputEditable format="HH:mm" defaultValue="09:00"
    onChange={change}/><button>Continue</button></>);
  const input = view.getByRole("combobox") as HTMLInputElement;
  const next = view.getByText("Continue");
  for (const value of ["10:15", "99:99", "12:00"]) {
    act(() => input.focus());
    if (value === "12:00") fireEvent.compositionStart(input);
    fireEvent.change(input,{target:{value}});
    act(() => next.focus());
    expect(document.activeElement).toBe(next);
    expect(input.value).toBe("10:15");
  }
  expect(change).toHaveBeenCalledOnce();
});

it("restores a rejected text proposal and abandons drafts when input editing is turned off", () => {
  const change = vi.fn();
  const panel = (editable: boolean) => <Time editMode="direct" value="09:00" inputEditable={editable}
    format="HH:mm" onChange={change}/>;
  const view = render(panel(true));
  const input = view.getByRole("combobox") as HTMLInputElement;
  fireEvent.change(input, {target:{value:"08:78"}});
  fireEvent.keyDown(input, {key:"Enter"});
  expect(input.value).toBe("09:00");
  fireEvent.change(input, {target:{value:"10:15"}});
  fireEvent.blur(input);
  expect(change.mock.lastCall?.[0]).toBe("10:15");
  expect(input.value).toBe("09:00");
  fireEvent.change(input, {target:{value:"11:30"}});
  view.rerender(panel(false));
  view.rerender(panel(true));
  expect(input.value).toBe("09:00");
  expect(change).toHaveBeenCalledOnce();
});

it("describes only the end input when the committed range crosses midnight", () => {
  const field = (value: [string, string], showNextDay = true) => <TimeRange id="overnight-range"
    editMode="direct" format="hh:mm A" value={value} showNextDay={showNextDay} aria-describedby="schedule-hint" />;
  const view = render(field(["11:30 PM", "12:00 AM"]));
  const [start, end] = view.getAllByRole("combobox");
  expect(start.getAttribute("aria-describedby")).toBe("schedule-hint");
  expect(end.getAttribute("aria-describedby")).toBe("schedule-hint overnight-range-next-day");
  expect(view.getByText("次日").id).toBe("overnight-range-next-day");

  view.rerender(field(["08:30 AM", "12:00 PM"]));
  expect(end.getAttribute("aria-describedby")).toBe("schedule-hint");
  expect(view.queryByText("次日")).toBeNull();

  view.rerender(field(["11:30 PM", "12:00 AM"], false));
  expect(end.getAttribute("aria-describedby")).toBe("schedule-hint");
  expect(view.queryByText("次日")).toBeNull();
});
