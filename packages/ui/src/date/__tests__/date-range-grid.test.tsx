import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { useState } from "react";
import { flushSync } from "react-dom";
import { DateRangePicker } from "../../date-range";
import { DatePanel } from "../DatePanel";
afterEach(cleanup);
function panel(index: number) {
  return within(
    document.querySelectorAll<HTMLElement>(".c-panel-date")[index]!,
  );
}
it.each(["hover", "click"] as const)("discards a range shortcut after its %s callback replaces the model", action => {
  const select = vi.fn(), change = vi.fn(), onShortcut = vi.fn();
  function Owner() {
    const [value, setValue] = useState(["2024-01-20", "2024-01-21"]);
    return <DateRangePicker value={value} onSelect={select} onChange={change} onSelectShortcut={onShortcut}
      shortcuts={[{label: "Delivery window", value: () => {
        flushSync(() => setValue(["2024-01-26", "2024-01-27"]));
        return ["2024-05-20", "2024-05-21"];
      }}]} />;
  }
  render(<Owner />);
  const shortcut = screen.getByRole("button", {name: "Delivery window"});
  if (action === "hover") fireEvent.mouseEnter(shortcut);
  else fireEvent.click(shortcut);

  expect(panel(0).getByRole("button", {name: "2024-01-26"}).classList).toContain("c-picker-cell-range-start");
  expect(screen.queryByRole("button", {name: "2024-05-20"})).toBeNull();
  expect(select).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
  expect(onShortcut).not.toHaveBeenCalled();
});

it("keeps a range shortcut visible briefly after pointer leave without committing it", () => {
  vi.useFakeTimers();
  try {
    const onChange = vi.fn(), onSelect = vi.fn();
    render(<DateRangePicker defaultValue={["2024-01-05", "2024-01-06"]}
      shortcuts={[
        {label: "February pickup", value: ["2024-02-20", "2024-02-21"]},
        {label: "May pickup", value: ["2024-05-20", "2024-05-21"]},
      ]} onChange={onChange} onSelect={onSelect} />);
    const february = screen.getByRole("button", {name: "February pickup"});
    const may = screen.getByRole("button", {name: "May pickup"});
    const month = (date: string) => expect(panel(0).getByRole("button", {name: date})).toBeTruthy();
    fireEvent.mouseEnter(february);
    fireEvent.mouseLeave(february);
    act(() => vi.advanceTimersByTime(99));
    month("2024-02-20");
    fireEvent.mouseEnter(may);
    act(() => vi.advanceTimersByTime(1));
    month("2024-05-20");
    fireEvent.mouseLeave(may);
    act(() => vi.advanceTimersByTime(100));
    month("2024-01-05");
    expect(onChange).not.toHaveBeenCalled();
    expect(onSelect).not.toHaveBeenCalled();
  } finally {
    vi.useRealTimers();
  }
});

it("stages across calendars, previews without selecting, and orders a backwards second click before confirmation", () => {
  const onChange = vi.fn(),
    onSelect = vi.fn(),
    onConfirm = vi.fn();
  render(
    <DatePanel
      range
      disableConfirm={false}
      defaultPickerValue={["2024-02-01", "2024-03-01"]}
      onSelect={onSelect}
      onConfirm={onConfirm}
      onChange={onChange}
      actions={({ confirm, disabled }) => (
        <button disabled={disabled} onClick={confirm}>
          save
        </button>
      )}
    />,
  );
  fireEvent.click(panel(1).getByRole("button", { name: "2024-03-15" }));
  expect(onSelect.mock.calls[0]?.[0]).toEqual(["2024-03-15"]);
  expect((screen.getByText("save") as HTMLButtonElement).disabled).toBe(true);
  const end = panel(0).getByRole("button", { name: "2024-02-26" });
  fireEvent.mouseEnter(end);
  expect(end.classList.contains("c-picker-cell-hover-range-start")).toBe(true);
  expect(
    panel(1)
      .getByRole("button", { name: "2024-03-12" })
      .classList.contains("c-picker-cell-hover-in-range"),
  ).toBe(true);
  expect(onSelect).toHaveBeenCalledTimes(1);
  fireEvent.click(end);
  const expected = ["2024-02-26", "2024-03-15"];
  expect(onSelect.mock.calls[1]?.[0]).toEqual(expected);
  expect(onChange).not.toHaveBeenCalled();
  expect(end.classList.contains("c-picker-cell-range-start")).toBe(true);
  fireEvent.click(screen.getByText("save"));
  expect(onChange.mock.calls[0]?.[0]).toEqual(expected);
  expect(onConfirm.mock.calls).toEqual(onChange.mock.calls);
});
it("requests paired outer navigation, keeping a controlled gap until the parent echoes", () => {
  const onSelect = vi.fn(),
    onPickerValueChange = vi.fn();
  const props = { range: true, onSelect, onPickerValueChange };
  const { rerender } = render(
    <DatePanel {...props} pickerValue={["2024-01-01", "2024-06-01"]} />,
  );
  const buttons = document.querySelectorAll<HTMLButtonElement>(
    ".c-picker-header-icon",
  );
  expect(buttons.length).toBe(4);
  fireEvent.click(buttons[2]!);
  const next = ["2024-02-01", "2024-07-01"];
  expect(onPickerValueChange.mock.calls[0]?.[0]).toEqual(next);
  expect(Array.from(document.querySelectorAll(".c-picker-header-title"), el => el.textContent)).toContain("2024年 1月");
  rerender(<DatePanel {...props} pickerValue={next} />);
  expect(Array.from(document.querySelectorAll(".c-picker-header-title"), el => el.textContent)).toContain("2024年 7月");
  expect(onSelect).not.toHaveBeenCalled();
});

it("advances both uncontrolled range months for each outer navigation in the same batch", () => {
  const onSelect = vi.fn();
  const onPickerValueUpdate = vi.fn();
  render(<DateRangePicker defaultPickerValue={["2024-01-01", "2024-06-01"]}
    onPickerValueUpdate={onPickerValueUpdate} onSelect={onSelect} />);
  const buttons = document.querySelectorAll<HTMLButtonElement>(".c-picker-header-icon");
  const nextMonth = buttons[2]!;
  act(() => {
    fireEvent.click(nextMonth);
    fireEvent.click(nextMonth);
  });
  expect(onPickerValueUpdate.mock.calls.map(([value]) => value)).toEqual([
    ["2024-02-01", "2024-07-01"],
    ["2024-03-01", "2024-08-01"],
  ]);
  expect(Array.from(document.querySelectorAll(".c-picker-header-title"), title => title.textContent))
    .toEqual(["2024年 3月", "2024年 8月"]);
  expect(onSelect).not.toHaveBeenCalled();
});

it.each([0, 1])(
  "preserves locked endpoint %i and applies the editable endpoint's restrictions in both months",
  (locked) => {
    const onChange = vi.fn();
    render(
      <DatePanel
        range
        disabled={[locked === 0, locked === 1]}
        defaultValue={["2024-02-02", "2024-03-20"]}
        defaultPickerValue={["2024-02-01", "2024-03-01"]}
        disabledDate={(date, side) => side === "end" && date.getDate() === 12}
        onChange={onChange}
      />,
    );
    for (const [index, date] of ["2024-02-12", "2024-03-12"].entries()) {
      const cell = panel(index).getByRole("button", { name: date }) as HTMLButtonElement;
      expect(cell.disabled).toBe(locked === 0);
      fireEvent.click(cell);
    }
    expect(onChange).toHaveBeenCalledTimes(locked === 0 ? 0 : 2);
    if (locked === 0) fireEvent.click(panel(0).getByRole("button", { name: "2024-02-13" }));
    expect(onChange.mock.calls.map(call => call[0])).toEqual(locked === 0
      ? [["2024-02-02", "2024-02-13"]]
      : [["2024-02-12", "2024-03-20"], ["2024-03-12", "2024-03-20"]]);
  },
);

it("reselects an existing range without emitting a redundant change and normalizes reversed visible months", () => {
  const onChange = vi.fn(),
    onConfirm = vi.fn(),
    onPickerValueChange = vi.fn();
  render(
    <DatePanel
      range
      value={["2024-01-08", "2024-05-02"]}
      pickerValue={["2024-05-25", "2024-01-02"]}
      onChange={onChange}
      onConfirm={onConfirm}
      onPickerValueChange={onPickerValueChange}
    />,
  );
  expect(panel(0).getByRole("button", { name: "2024年 1月" })).toBeTruthy();
  expect(panel(1).getByRole("button", { name: "2024年 5月" })).toBeTruthy();
  fireEvent.click(panel(0).getByRole("button", { name: "2024-01-08" }));
  fireEvent.click(panel(1).getByRole("button", { name: "2024-05-02" }));
  expect(onChange).not.toHaveBeenCalled();
  expect(onConfirm.mock.calls[0]?.[0]).toEqual(["2024-01-08", "2024-05-02"]);
  expect(onPickerValueChange).not.toHaveBeenCalled();
});

it("opens a saved range at the start month and the following month without emitting a navigation or edit", () => {
  const onChange = vi.fn();
  const onPickerValueChange = vi.fn();
  render(<DateRangePicker value={["2026-11-20", "2027-03-12"]}
    onChange={onChange} onPickerValueChange={onPickerValueChange} />);
  expect(panel(0).getByRole("button", {name: "2026-11-20"})).toBeTruthy();
  expect(panel(1).getByRole("button", {name: "2026-12-12"})).toBeTruthy();
  expect(onChange).not.toHaveBeenCalled();
  expect(onPickerValueChange).not.toHaveBeenCalled();
});

it("navigates to an accepted shortcut even when hover preview is disabled", () => {
  const onPickerValueUpdate = vi.fn(), onPickerValueChange = vi.fn(), onSelectShortcut = vi.fn();
  const shortcut = {label: "March delivery", value: ["2027-03-12", "2027-03-17"]};
  render(<DateRangePicker defaultValue={["2026-11-20", "2026-11-22"]}
    previewShortcut={false} shortcuts={[shortcut]} onPickerValueUpdate={onPickerValueUpdate}
    onPickerValueChange={onPickerValueChange}
    onSelectShortcut={onSelectShortcut} />);
  const button = screen.getByRole("button", {name: shortcut.label});
  fireEvent.mouseEnter(button);
  expect(onPickerValueUpdate).not.toHaveBeenCalled();
  expect(onPickerValueChange).not.toHaveBeenCalled();
  fireEvent.click(button);
  expect(panel(0).getByRole("button", {name: "2027-03-12"})).toBeTruthy();
  expect(panel(1).getByRole("button", {name: "2027-04-12"})).toBeTruthy();
  expect(onPickerValueChange.mock.calls.map(([value]) => value)).toEqual([["2027-03-12", "2027-04-12"]]);
  expect(onPickerValueUpdate).toHaveBeenCalledExactlyOnceWith(["2027-03-12", "2027-04-12"]);
  expect(onPickerValueUpdate).toHaveBeenCalledBefore(onPickerValueChange);
  expect(onPickerValueChange).toHaveBeenCalledBefore(onSelectShortcut);
});
