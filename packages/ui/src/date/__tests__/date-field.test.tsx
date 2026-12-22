import { createRef, useState } from "react";
import { flushSync } from "react-dom";
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Date as DateInput, DatePicker, dateProps, datePickerProps, type DateInstance, type DatePopupOptions } from "../index";
import DateRange, { DateRangePicker, type DateRangePickerOptions } from "../../date-range";
afterEach(cleanup);

it("applies calendar defaults to the single-date field while keeping explicit props and the standalone panel independent", () => {
  DateInput.setPropsDefaults({defaultPickerValue:"2027-02-01", showNowButton:false});
  try {
    const view = render(<DateInput editMode="direct" defaultOpen popupContainer={false}/>);
    const panel = within(view.getByRole("dialog"));
    expect(panel.getByRole("button",{name:"2027-02-14"})).toBeTruthy();
    expect(panel.queryByRole("button",{name:"此刻"})).toBeNull();

    view.rerender(<DateInput key="override" editMode="direct" defaultOpen popupContainer={false}
      defaultPickerValue="2028-03-01" showNowButton/>);
    const override = within(view.getByRole("dialog"));
    expect(override.getByRole("button",{name:"2028-03-14"})).toBeTruthy();
    expect(override.getByRole("button",{name:"此刻"})).toBeTruthy();

    view.rerender(<DatePicker defaultValue="2029-04-10"/>);
    expect(view.getByRole("button",{name:"2029-04-10"})).toBeTruthy();
    expect(view.getByRole("button",{name:"此刻"})).toBeTruthy();
  } finally {
    DateInput.setPropsDefaults({defaultPickerValue:undefined, showNowButton:undefined});
  }
});


it.each([DateInput, DateRange])("keeps the field reference and lifecycle when given legacy popup props", Field => {
  const onOpenChange = vi.fn();
  const renderReference = vi.fn(() => <button>Replacement</button>);
  const onOpen = vi.fn(), onClose = vi.fn();
  const legacyPopupProps = {
    open: true, defaultOpen: true, renderReference, onOpen, onClose, popupContainer: "#delivery-mount",
    popupClass: [["delivery-popup"], { compact: true, wide: false }],
  };
  const popupProps = legacyPopupProps as unknown as DatePopupOptions;
  const field = (popupContainer?: false) => <>
    <div id="delivery-mount" />
    <Field editMode="direct" popupContainer={popupContainer} popupProps={popupProps} onOpenChange={onOpenChange} />
  </>;
  const view = render(field(false));
  expect(renderReference).not.toHaveBeenCalled();
  expect(screen.queryByRole("dialog")).toBeNull();
  const input = screen.getAllByRole("combobox")[0]!;
  fireEvent.keyDown(input, { key: "ArrowDown" });
  const panel = screen.getByRole("dialog");
  const target = view.container.querySelector("#delivery-mount")!;
  expect(panel.closest(".delivery-popup.compact")).toBeTruthy();
  expect(view.container.contains(panel)).toBe(true);
  expect(target.contains(panel)).toBe(false);
  fireEvent.keyDown(input, { key: "Escape" });
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(onOpenChange.mock.calls).toEqual([[true], [false]]);
  view.rerender(field());
  fireEvent.keyDown(input, { key: "ArrowDown" });
  expect(target.contains(screen.getByRole("dialog"))).toBe(true);
  expect(onOpen).not.toHaveBeenCalled();
  expect(onClose).not.toHaveBeenCalled();
});

it.each(["direct", "click"] as const)("keeps range grouping and time-popover Now visibility on the %s field", editMode => {
  const change = vi.fn();
  const legacyOptions = { className: "delivery-panel", role: "region", "aria-label": "Delivery calendar", rangeGrouping: "endpoint", showNowButton: false };
  const draw = (explicit = false) => (
    <DateRange defaultOpen showTime editMode={editMode} value={["2026-12-02 09:00:00", "2026-12-05 18:00:00"]}
      {...(explicit ? { rangeGrouping: "endpoint", showNowButton: false } as const : {})}
      onChange={change} dateRangePickerProps={legacyOptions as unknown as DateRangePickerOptions} />
  );
  const view = render(draw());
  const panel = screen.getByRole("dialog");
  expect(within(panel).getByRole("region", { name: "Delivery calendar" }).classList.contains("delivery-panel")).toBe(true);
  expect(panel.querySelector(".c-range-grouping-summary")).toBeNull();
  const outerActions = panel.querySelector<HTMLElement>(".c-date-panel-actions");
  expect(outerActions ? within(outerActions).queryByRole("button", { name: "此刻" }) : null).toBeNull();
  fireEvent.click(panel.querySelector(".c-picker-datetime-input--time")!);
  expect(within(panel.querySelector<HTMLElement>(".c-picker-datetime-popover")!).getByRole("button", { name: "此刻" })).toBeTruthy();

  view.rerender(draw(true));
  expect(panel.querySelectorAll(".c-range-grouping-summary button")).toHaveLength(2);
  fireEvent.click(panel.querySelector(".c-picker-datetime-input--time")!);
  expect(within(panel.querySelector<HTMLElement>(".c-picker-datetime-popover")!).queryByRole("button", { name: "此刻" })).toBeNull();
  expect(change).not.toHaveBeenCalled();
});
it("keeps a cleared timestamp sentinel out of the direct field and calendar selection", () => {
  const change = vi.fn();
  const view = render(<DateInput editMode="direct" valueFormat="timestamp"
    emptyValue={0} emptyValues={[0]} defaultValue={new Date(2026, 8, 15).getTime()}
    clearable onValueChange={change} />);
  const field = screen.getByRole<HTMLInputElement>("combobox");
  fireEvent.click(screen.getByRole("button", { name: "清空" }));
  expect(change).toHaveBeenCalledExactlyOnceWith(0);
  expect(field.value).toBe("");
  fireEvent.keyDown(field, { key: "ArrowDown" });
  expect(screen.getByRole("dialog").querySelector(".c-picker-cell-selected")).toBeNull();
  view.unmount();
  render(<DateInput editMode="direct" defaultValue={0} valueFormat="timestamp" />);
  expect(screen.getByRole<HTMLInputElement>("combobox").value).toMatch(/^(1969-12-31|1970-01-01)$/);
});

it("opens a hosted editor with no selected date for an empty timestamp model", () => {
  render(<DateInput editMode="click" value={0} valueFormat="timestamp" emptyValues={[0]}
    defaultOpen aria-label="Visit" />);
  const panel = screen.getByRole("dialog");
  expect(panel.querySelector(".c-picker-cell-selected")).toBeNull();
});

it("keeps the date panel open during IME Escape and reads the final composed text", () => {
  const change = vi.fn();
  render(<DateInput defaultOpen editMode="direct" defaultValue="2025-01-15" onChange={change} />);
  const input = screen.getByRole<HTMLInputElement>("combobox");
  fireEvent.compositionStart(input);
  fireEvent.keyDown(input, { key: "Escape" });
  expect(input.getAttribute("aria-expanded")).toBe("true");
  fireEvent.compositionEnd(input, { target: { value: "2025-01-18" } });
  fireEvent.keyDown(input, { key: "Escape", keyCode: 229 });
  expect(input.getAttribute("aria-expanded")).toBe("true");
  expect(change).not.toHaveBeenCalled();
  fireEvent.keyDown(input, { key: "Enter" });
  expect(change.mock.lastCall?.[0]).toBe("2025-01-18");
});
it("restores rejected controlled text, emits model and display payloads only once, and ignores IME Enter", () => {
  const onChange = vi.fn();
  const onValueChange = vi.fn();
  const props = { value: "2025-01-15", format: "DD/MM/YYYY", onChange, onValueChange };
  const { rerender } = render(<DateInput {...props} aria-label="Visit" />);
  const input = screen.getByRole<HTMLInputElement>("combobox", {
    name: "Visit",
  });
  fireEvent.compositionStart(input);
  fireEvent.change(input, { target: { value: "18/01/2025" } });
  fireEvent.keyDown(input, { key: "Enter" });
  expect(onChange).not.toHaveBeenCalled();
  fireEvent.compositionEnd(input);
  fireEvent.keyDown(input, { key: "Enter" });
  expect(onChange.mock.calls).toEqual([
    ["2025-01-18", new Date(2025, 0, 18), "18/01/2025"],
  ]);
  expect(onValueChange).toHaveBeenCalledExactlyOnceWith("2025-01-18");
  expect(onValueChange).toHaveBeenCalledBefore(onChange);
  expect(input.value).toBe("15/01/2025");
  fireEvent.blur(input);
  expect(onChange).toHaveBeenCalledTimes(1);
  rerender(<DateInput {...props} value="2025-01-18" />);
  expect(input.value).toBe("18/01/2025");
});
it("rejects nonexistent dates and out-of-bounds dates and discards drafts when editing becomes readonly", () => {
  const onChange = vi.fn(),
    props = {
      defaultValue: "2025-01-15",
      format: "DD/MM/YYYY",
      min: "2025-01-10",
      max: "2025-01-20",
      onChange,
    };
  const { rerender } = render(<DateInput {...props} />);
  const input = screen.getByRole<HTMLInputElement>("combobox");
  for (const value of ["31/02/2025", "22/01/2025"]) {
    fireEvent.change(input, { target: { value } });
    fireEvent.blur(input);
    expect(input.value).toBe("15/01/2025");
  }
  fireEvent.change(input, { target: { value: "16/01/2025" } });
  rerender(<DateInput {...props} inputEditable={false} />);
  expect(input.readOnly).toBe(true);
  rerender(<DateInput {...props} />);
  fireEvent.keyDown(input, { key: "Enter" });
  expect(onChange).not.toHaveBeenCalled();
});
it("commits text before opening from a field click and leaves an already open panel open", () => {
  const events: string[] = [];
  render(<DateInput defaultValue="2025-01-15" format="DD/MM/YYYY" popupContainer={false}
    onChange={value => events.push("change " + value)} onOpenChange={open => events.push("open " + open)} />);
  const input = screen.getByRole<HTMLInputElement>("combobox");
  fireEvent.change(input, { target: { value: "18/01/2025" } });
  input.setSelectionRange(input.value.length, input.value.length);
  fireEvent.click(input);
  expect(events).toEqual(["change 2025-01-18", "open true"]);
  expect(screen.getByRole("dialog")).toBeTruthy();
  fireEvent.change(input, { target: { value: "19/01/2025" } });
  input.setSelectionRange(input.value.length, input.value.length);
  fireEvent.click(input);
  fireEvent.blur(input);
  expect(screen.getByRole("dialog")).toBeTruthy();
  expect(events).toEqual(["change 2025-01-18", "open true", "change 2025-01-19"]);
});

it("edits ranges across input focus and rejects reversed endpoints without touching locked values", () => {
  const onChange = vi.fn(),
    ref = createRef<DateInstance>();
  const props = {
    ref,
    defaultValue: ["2025-01-15", "2025-01-20"],
    onChange,
    placeholder: ["Start", "End"],
  };
  const { rerender } = render(<DateRange {...props} />);
  const first = screen.getByPlaceholderText<HTMLInputElement>("Start");
  const last = screen.getByPlaceholderText<HTMLInputElement>("End");
  fireEvent.change(first, { target: { value: "2025-01-22" } });
  fireEvent.blur(first, { relatedTarget: last });
  expect(onChange).not.toHaveBeenCalled();
  fireEvent.keyDown(last, { key: "Enter" });
  expect(first.value).toBe("2025-01-15");
  rerender(<DateRange {...props} disabled={[true, false]} />);
  ref.current!.focus(0);
  expect(document.activeElement).toBe(last);
  fireEvent.change(last, { target: { value: "2025-01-24" } });
  fireEvent.blur(last);
  expect(onChange.mock.calls[0]?.[0]).toEqual(["2025-01-15", "2025-01-24"]);
});
it("opens from the keyboard, cancels unconfirmed selection and commits the next selection from the actual popup", () => {
  const change = vi.fn(),
    open = vi.fn();
  render(
    <DateInput
      defaultValue="2026-07-02"
      onChange={change}
      onOpenChange={open}
      openTriggerTarget="icon"
      popupContainer={false}
    />,
  );
  const input = screen.getByRole<HTMLInputElement>("combobox");
  fireEvent.click(input);
  expect(screen.queryByRole("dialog")).toBeNull();
  fireEvent.keyDown(input, { key: "ArrowDown" });
  let dialog = screen.getByRole("dialog");
  expect(input.getAttribute("aria-controls")).toBe(dialog.id);
  fireEvent.click(within(dialog).getByRole("button", { name: "2026-07-15" }));
  expect(change).not.toHaveBeenCalled();
  fireEvent.keyDown(input, { key: "Escape" });
  expect(input.value).toBe("2026-07-02");
  fireEvent.keyDown(input, { key: "ArrowDown" });
  dialog = screen.getByRole("dialog");
  fireEvent.click(within(dialog).getByRole("button", { name: "2026-07-16" }));
  fireEvent.click(within(dialog).getByRole("button", { name: "确定" }));
  expect(input.value).toBe("2026-07-16");
  expect(open.mock.calls.map((call) => call[0])).toEqual([
    true,
    false,
    true,
    false,
  ]);
  expect(DateInput.Picker).toBe(DatePicker);
  expect(DateRange.Picker).toBe(DateRangePicker);
});

it("configures field and picker defaults independently and evaluates emptyValue only when clearing", () => {
  const factory = vi.fn(() => null), change = vi.fn();
  const ref = createRef<HTMLDivElement>();
  expect(dateProps.popupProps.default()).not.toBe(dateProps.popupProps.default());
  expect(datePickerProps.shortcuts.default()).not.toBe(datePickerProps.shortcuts.default());
  expect(datePickerProps.dayStartOfWeek.validator(7)).toBe(false);
  DateInput.setPropsDefaults({ placeholder:"Delivery date", emptyValue:factory });
  DateInput.Picker.setPropsDefaults({ shortcutsPosition:"right" });
  try {
    const view = render(<><DateInput defaultValue="2026-12-09" onChange={change}/><DatePicker ref={ref}/></>);
    expect(screen.getByPlaceholderText("Delivery date")).toBeTruthy();
    expect(ref.current?.classList.contains("c-date-panel__layout--right")).toBe(true);
    expect(factory).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button",{name:/清空|清除|Clear/i}));
    expect(factory).toHaveBeenCalledTimes(1);
    expect(change.mock.calls[0][0]).toBeNull();
    view.rerender(<DatePicker ref={ref} shortcutsPosition="left"/>);
    expect(ref.current?.classList.contains("c-date-panel__layout--left")).toBe(true);
  } finally {
    DateInput.setPropsDefaults({placeholder:undefined,emptyValue:undefined});
    DatePicker.setPropsDefaults({shortcutsPosition:undefined});
  }
});

it("uses the focused range endpoint when choosing time-popover Now and hides it when showNowButton is false", () => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(2025, 0, 15, 10, 35, 40));
  try {
    const change = vi.fn();
    const field = (showNowButton?: boolean) => (
      <DateRange showTime rangeGrouping="endpoint" showNowButton={showNowButton}
        value={["2025-01-01 08:00:00", "2025-01-20 18:00:00"]} onChange={change}
        placeholder={["Start", "End"]} popupContainer={false} />
    );
    const view = render(field());
    const end = screen.getByPlaceholderText("End");
    fireEvent.focus(end);
    fireEvent.keyDown(end, { key: "ArrowDown" });
    const dialog = screen.getByRole("dialog");
    const outerActions = dialog.querySelector<HTMLElement>(".c-date-panel-actions")!;
    expect(within(outerActions).queryByRole("button", { name: "此刻" })).toBeNull();
    fireEvent.click(dialog.querySelector(".c-picker-datetime-input--time")!);
    const popover = () => dialog.querySelector<HTMLElement>(".c-picker-datetime-popover")!;
    fireEvent.click(within(popover()).getByRole("button", { name: "此刻" }));
    expect(change).not.toHaveBeenCalled();
    fireEvent.click(within(outerActions).getByRole("button", { name: "确定" }));
    expect(change.mock.calls[0]?.[0]).toEqual(["2025-01-01 08:00:00", "2025-01-20 10:35:40"]);

    fireEvent.keyDown(end, { key: "ArrowDown" });
    view.rerender(field(true));
    expect(within(screen.getByRole("dialog").querySelector<HTMLElement>(".c-date-panel-actions")!).queryByRole("button", { name: "此刻" })).toBeNull();
    view.rerender(field(false));
    const reopened = screen.getByRole("dialog");
    fireEvent.click(reopened.querySelector(".c-picker-datetime-input--time")!);
    expect(within(reopened.querySelector<HTMLElement>(".c-picker-datetime-popover")!).queryByRole("button", { name: "此刻" })).toBeNull();
  } finally { vi.useRealTimers(); }
});

it.each([DateInput, DateRange])("preserves conditional and nested popup classes as the field updates", Component => {
  const view = render(<Component open popupProps={{popupClass:["delivery", {compact:true, wide:false}]}} />);
  const popup = document.querySelector(".c-date-field-popover")!;
  expect(popup.classList.contains("delivery")).toBe(true);
  expect(popup.classList.contains("compact")).toBe(true);
  expect(popup.classList.contains("wide")).toBe(false);
  view.rerender(<Component open popupProps={{popupClass:[["wide"]]}} />);
  expect(popup.classList.contains("wide")).toBe(true);
  expect(popup.classList.contains("compact")).toBe(false);
});

it("renders field panel extras and keeps custom confirmation inside the active editing session", () => {
  const change = vi.fn();
  const view = render(<DateInput editMode="click" defaultOpen defaultValue="2026-04-03"
    renderExtra={() => <p>Delivery cutoff</p>} onChange={change}
    actions={({ confirm, disabled }) => <button disabled={disabled} onClick={confirm}>Check draft</button>}/>);
  const dialog = screen.getByRole("dialog");
  const extra = within(dialog).getByText("Delivery cutoff");
  const body = dialog.querySelector(".c-date-panel__body")!;
  expect(body.lastElementChild).toBe(extra);
  expect(body.nextElementSibling?.classList.contains("c-date-panel-actions")).toBe(true);
  fireEvent.click(within(dialog).getByRole("button", {name:"2026-04-04"}));
  fireEvent.click(within(dialog).getByRole("button", {name:"Check draft"}));
  expect(change).not.toHaveBeenCalled();
  expect(view.baseElement.contains(dialog)).toBe(true);
  fireEvent.click(within(dialog).getByRole("button", {name:"确定"}));
  expect(change.mock.lastCall?.[0]).toBe("2026-04-04");
});

it("allows standalone custom actions to commit an edited value exactly once", () => {
  const change = vi.fn();
  render(<DatePicker defaultValue="2026-04-03" disableConfirm={false} showNowButton={false} onChange={change}
    actions={({ confirm, disabled }) => <button disabled={disabled} onClick={confirm}>Save date</button>}/>);
  fireEvent.click(screen.getByRole("button", {name:"2026-04-04"}));
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", {name:"Save date"}));
  expect(change.mock.calls.map(call => call[0])).toEqual(["2026-04-04"]);
});

it("renders both months for the endpoint being edited and keeps its clock after activating via top time input", () => {
  const change = vi.fn(), select = vi.fn();
  const { container } = render(<DateRangePicker showTime disableConfirm={false} onChange={change} onSelect={select}
    defaultValue={["2026-04-01 09:00:00", "2026-05-12 18:30:00"]}
    dateRender={({date, type}) => <span data-side={type}>{date.getDate()}</span>}/>);
  const sides = () => [...container.querySelectorAll(".c-panel-date")].map(panel =>
    [...new Set([...panel.querySelectorAll("[data-side]")].map(cell => cell.getAttribute("data-side")))]);
  expect(sides()).toEqual([["start"], ["start"]]);
  const timeInputs = container.querySelectorAll<HTMLInputElement>(".c-picker-datetime-input--time");
  fireEvent.click(timeInputs[1]!);
  fireEvent.keyDown(timeInputs[1]!, { key: "Escape" });
  expect(sides()).toEqual([["end"], ["end"]]);
  fireEvent.click(screen.getByRole("button", {name: "2026-05-18"}));
  const expected = ["2026-04-01 09:00:00", "2026-05-18 18:30:00"];
  expect(select.mock.lastCall?.[0]).toEqual(expected);
  expect(sides()).toEqual([["start"], ["start"]]);
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", {name: "确定"}));
  expect(change.mock.calls.map(call => call[0])).toEqual([expected]);
});

it("confirms nullable endpoints together through the public range picker", () => {
  const change = vi.fn();
  const update = vi.fn();
  const view = render(<DateRangePicker rangeGrouping="endpoint" onValueChange={update} value={[null, null]}
    defaultPickerValue="2026-12-01" disableConfirm={false} onChange={change}/>);
  fireEvent.click(view.getByRole("button", { name: "2026-12-02" }));
  const confirm = view.getByRole("button", { name: "确定" }) as HTMLButtonElement;
  expect(confirm.disabled).toBe(true);
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(view.container.querySelector('button[aria-description="结束日期"]')!);
  fireEvent.click(view.getByRole("button", { name: "2026-12-03" }));
  expect(confirm.disabled).toBe(false);
  fireEvent.click(confirm);
  expect(update).toHaveBeenCalledExactlyOnceWith(["2026-12-02", "2026-12-03"]);
  expect(update).toHaveBeenCalledBefore(change);
  expect(change.mock.calls.map(([value]) => value)).toEqual([["2026-12-02", "2026-12-03"]]);
});

it("keeps a nested calendar viewport independent of the field model when choosing a shortcut", () => {
  const onValueChange = vi.fn();
  const onPickerValueUpdate = vi.fn(), onPickerValueChange = vi.fn();
  const onSelectShortcut = vi.fn();
  const shortcut = { label: "Delivery day", value: "2025-03-18" };
  render(<DateInput defaultOpen editMode="direct" value="2025-01-15" disableConfirm={false}
    datePickerProps={{ pickerValue: "2025-03-01", shortcuts: [shortcut] }}
    onPickerValueUpdate={onPickerValueUpdate} onPickerValueChange={onPickerValueChange} onSelectShortcut={onSelectShortcut} onValueChange={onValueChange} />);
  fireEvent.click(screen.getByRole("button", { name: "下一月" }));
  expect(onPickerValueChange.mock.lastCall?.[0]).toMatch(/^2025-04-/);
  expect(onPickerValueUpdate).toHaveBeenCalledExactlyOnceWith(onPickerValueChange.mock.lastCall?.[0]);
  expect(onPickerValueUpdate).toHaveBeenCalledBefore(onPickerValueChange);
  fireEvent.click(screen.getByRole("button", { name: "Delivery day" }));
  expect(onSelectShortcut).toHaveBeenCalledExactlyOnceWith(shortcut);
  expect(onValueChange).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", { name: "确定" }));
  expect(onValueChange).toHaveBeenCalledExactlyOnceWith("2025-03-18");
});

it("sizes an open field panel for its current calendar and grouping", () => {
  const common = { editMode: "direct", open: true, popupContainer: false } as const;
  const view = render(<DateRange {...common} type="week" rangeGrouping="endpoint" />);
  const panel = () => screen.getByRole("dialog");
  expect(panel().classList.contains("c-date-field-panel--range")).toBe(true);
  expect(panel().classList.contains("c-date-field-panel--week")).toBe(true);
  expect(panel().querySelector(".c-date-panel__layout--endpoint")).toBeTruthy();
  view.rerender(<DateRange {...common} showTime rangeGrouping="part" />);
  expect(panel().classList.contains("c-date-field-panel--week")).toBe(false);
  expect(panel().querySelector(".c-date-panel__layout--endpoint")).toBeNull();
  view.rerender(<DateInput {...common} showTime />);
  expect(panel().classList.contains("c-date-field-panel--time")).toBe(true);
  expect(panel().classList.contains("c-date-field-panel--range")).toBe(false);
});

it.each([
  ["direct", true], ["direct", false], ["click", true], ["click", false],
] as const)("confirms each %s date selection once while open with model echo %s", async (editMode, echo) => {
  const change = vi.fn(), close = vi.fn();
  function Field() {
    const [value, setValue] = useState("2026-07-02");
    return <DateInput value={value} onValueChange={next => { if (echo && typeof next === "string") setValue(next); }}
      onChange={change} open onOpenChange={next => { if (!next) close(); }}
      editMode={editMode} disableConfirm={false} />;
  }
  render(<Field />);
  const press = (name: string) => fireEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name }));
  for (const date of ["2026-07-15", "2026-07-20"]) {
    press(date);
    await act(async () => { press("确定"); });
    expect(change.mock.lastCall?.[0]).toBe(date);
    const requests = close.mock.calls.length;
    await act(async () => { press("确定"); });
    expect(close).toHaveBeenCalledTimes(requests);
    expect(screen.getByRole("dialog")).toBeTruthy();
  }
  expect(change.mock.calls.map(([value]) => value)).toEqual(["2026-07-15", "2026-07-20"]);
  expect(close).toHaveBeenCalledTimes(2);
});

it.each(["direct", "click"] as const)("keeps a %s range draft through parent renders and resets after reopening", async editMode => {
  const update = vi.fn(), change = vi.fn(), close = vi.fn();
  function Field({ open }: { open: boolean }) {
    const [range, setRange] = useState(["2026-07-02", "2026-07-06"]);
    const [, setSelections] = useState(0);
    return <DateRange open={open} editMode={editMode} rangeGrouping="part" disableConfirm={false}
      value={[...range]}
      onSelect={() => setSelections(count => count + 1)}
      onValueChange={value => {
        update(value);
        if (Array.isArray(value) && value.every((part): part is string => typeof part === "string")) setRange(value);
      }}
      onChange={change}
      onOpenChange={visible => { if (!visible) close(); }} />;
  }
  const view = render(<Field open />);
  const press = (name: string) => fireEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name }));

  const first = ["2026-07-14", "2026-07-16"];
  press(first[0]);
  press(first[1]);
  expect(update).not.toHaveBeenCalled();
  await act(async () => { press("确定"); });
  expect(update).toHaveBeenCalledExactlyOnceWith(first);
  expect(update).toHaveBeenCalledBefore(change);
  expect(change.mock.calls.map(([value]) => value)).toEqual([first]);
  expect(close).toHaveBeenCalledTimes(1);
  await act(async () => { press("确定"); });
  expect(change).toHaveBeenCalledTimes(1);
  expect(close).toHaveBeenCalledTimes(1);

  view.rerender(<Field open={false} />);
  expect(screen.queryByRole("dialog")).toBeNull();
  view.rerender(<Field open />);
  const second = ["2026-07-18", "2026-07-21"];
  press(second[0]);
  press(second[1]);
  await act(async () => { press("确定"); });
  expect(update.mock.calls.map(([value]) => value)).toEqual([first, second]);
  expect(change.mock.calls.map(([value]) => value)).toEqual([first, second]);
  expect(close).toHaveBeenCalledTimes(2);
});


it.each([DateInput, DateRange])("passes focus and open state to the date icon and preserves the clear protocol", Field => {
  const events: unknown[] = [];
  const {container} = render(<Field editMode="direct" defaultValue={Field === DateRange ? ["2026-12-10", "2026-12-15"] : "2026-12-10"}
    openTriggerTarget="icon" clearable emptyValue={null}
    renderSuffixIcon={({focus, popupOpen}) => <span>{String(focus)}:{String(popupOpen)}</span>}
    renderClearIcon={({buttonProps}) => <button {...buttonProps} aria-label="Erase dates">Erase</button>}
    onValueChange={value => events.push(["value", value])}
    onChange={value => events.push(["change", value])}
    onClear={() => events.push(["clear"])} />);
  const trigger = container.querySelector(".c-picker-field__open-trigger") as HTMLButtonElement;
  expect(trigger.textContent).toBe("false:false");
  const field = screen.getAllByRole("combobox")[0];
  fireEvent.focus(field);
  expect(trigger.textContent).toBe("true:false");
  fireEvent.click(trigger);
  expect(trigger.getAttribute("aria-expanded")).toBe("true");
  expect(trigger.textContent).toBe("true:true");
  expect(screen.getByRole("dialog")).toBeTruthy();

  fireEvent.click(screen.getByRole("button", {name:"Erase dates"}));
  expect(events).toEqual([["value", null], ["change", null], ["clear"]]);
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(screen.queryByRole("button", {name:"Erase dates"})).toBeNull();
});


it.each([[false, "2026-11-20"], [true, "2026-09-12"]] as const)(
  "uses the named date range trigger with a locked end: %s",
  (lockEnd, expected) => {
    const ref = createRef<DateInstance>();
    const note = vi.fn(), change = vi.fn();
    render(<DateRange ref={ref} id="delivery" aria-label="Delivery dates"
      editMode="direct" rangeGrouping="endpoint" openTriggerTarget="icon" popupContainer={false}
      disabled={lockEnd ? [false, true] : false} value={["2026-09-12", "2026-11-20"]} onValueChange={change}
      renderSelected={() => <><strong>Delivery window</strong><button type="button" onClick={note}>Note</button></>} />);
    expect(screen.queryByRole("combobox")).toBeNull();
    fireEvent.click(screen.getByRole("button", {name:"Note"}));
    expect(note).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("dialog")).toBeNull();
    const trigger = screen.getByRole("button", {name:"Delivery dates"});
    expect(trigger.id).toBe("delivery");
    act(() => ref.current!.focus(1));
    expect(document.activeElement).toBe(trigger);
    fireEvent.click(trigger);
    const panel = screen.getByRole("dialog");
    expect(panel.querySelector(".c-range-grouping-summary button[aria-pressed=true]")?.textContent).toContain(expected);
    expect(change).not.toHaveBeenCalled();
    act(() => ref.current!.blur());
    expect(screen.queryByRole("dialog")).toBeNull();
  },
);

it("uses the custom date trigger's button, event and focus contract", () => {
  const ref = createRef<DateInstance>();
  const changed = vi.fn();
  const toggled = vi.fn();
  const properties = {
    ref, editMode: "direct" as const, value: "2026-12-10", id: "arrival",
    "aria-label": "Arrival", "aria-describedby": "arrival-hint", popupContainer: false as const,
    onOpenChange: toggled, onValueChange: changed,
  };
  const view = render(<DateInput {...properties} renderTrigger={({text, buttonProps}) =>
    <button {...buttonProps}><strong>{text}</strong></button>} />);
  expect(screen.queryByRole("combobox")).toBeNull();
  const trigger = screen.getByRole("button", {name:"Arrival"});
  expect(trigger.id).toBe("arrival");
  expect(trigger.getAttribute("aria-describedby")).toBe("arrival-hint");
  act(() => ref.current!.focus());
  expect(document.activeElement).toBe(trigger);
  fireEvent.keyDown(trigger, {key:"ArrowDown", isComposing:true});
  expect(toggled).not.toHaveBeenCalled();
  fireEvent.keyDown(trigger, {key:"ArrowDown"});
  const panel = screen.getByRole("dialog");
  expect(trigger.getAttribute("aria-controls")).toBe(panel.id);
  act(() => within(panel).getByRole("button", {name:"2026-12-16"}).focus());
  fireEvent.keyDown(document.activeElement!, {key:"Escape"});
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(document.activeElement).toBe(trigger);
  expect(changed).not.toHaveBeenCalled();
  expect(toggled.mock.calls).toEqual([[true], [false]]);

  view.rerender(<DateInput {...properties} readOnly renderTrigger={({buttonProps}) =>
    <button {...buttonProps}>Change arrival</button>} />);
  expect(screen.getByRole<HTMLButtonElement>("button", {name:"Arrival"}).disabled).toBe(true);
});

it("keeps the floating date hint decorative while preserving the combobox name", () => {
  const {container} = render(<DateInput editMode="direct" hint placeholder="Pick a date" aria-label="Arrival date" />);
  const input = screen.getByRole("combobox", { name: "Arrival date" });
  const hint = container.querySelector(".c-field-decorator__placeholder");
  expect(hint?.tagName).toBe("SPAN");
  expect(hint?.getAttribute("aria-hidden")).toBe("true");
  expect(hint?.textContent).toBe("Pick a date");
  expect(input.getAttribute("placeholder")).toBe("Pick a date");
  expect(container.querySelector("label")).toBeNull();
});

it.each([false, true])("ignores a queued date selection after cancellation (controlled open: %s)", async controlled => {
  const onSelect = vi.fn();
  const onChange = vi.fn();
  const onOpenChange = vi.fn();
  const onPickerValueChange = vi.fn();
  render(
    <DateInput aria-label="Arrival" editMode="click" defaultOpen
      open={controlled ? true : undefined} defaultValue="2026-04-03"
      onSelect={onSelect} onChange={onChange} onOpenChange={onOpenChange}
      onPickerValueChange={onPickerValueChange} />,
  );
  const dialog = within(screen.getByRole("dialog"));
  const cancel = dialog.getByRole("button", { name: "取消" });
  const staleDay = dialog.getByRole("button", { name: "2026-04-04" });
  const nextMonth = dialog.getByRole("button", { name: "下一月" });
  await act(async () => {
    fireEvent.click(cancel);
    fireEvent.click(staleDay);
    fireEvent.click(nextMonth);
  });
  expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(false);
  expect(onSelect).not.toHaveBeenCalled();
  expect(onPickerValueChange).not.toHaveBeenCalled();
  expect(onChange).not.toHaveBeenCalled();

  if (!controlled) fireEvent.click(screen.getByRole("button", { name: "Arrival" }));
  const editor = within(screen.getByRole("dialog"));
  fireEvent.click(editor.getByRole("button", { name: "2026-04-05" }));
  expect(onSelect).toHaveBeenCalledExactlyOnceWith("2026-04-05", expect.any(Date), expect.any(String));
  expect(onChange).not.toHaveBeenCalled();
  fireEvent.click(editor.getByRole("button", { name: "确定" }));
  expect(onChange).toHaveBeenCalledExactlyOnceWith("2026-04-05", expect.any(Date), expect.any(String));
});

it("does not evaluate or report a queued shortcut after cancelling date editing", async () => {
  const value = vi.fn(() => "2026-04-06");
  const onSelectShortcut = vi.fn();
  render(<DateInput editMode="click" defaultOpen defaultValue="2026-04-03"
    shortcuts={[{ label: "Next delivery", value }]} onSelectShortcut={onSelectShortcut} />);
  const dialog = within(screen.getByRole("dialog"));
  const shortcut = dialog.getByRole("button", { name: "Next delivery" });
  value.mockClear();
  await act(async () => {
    fireEvent.click(dialog.getByRole("button", { name: "取消" }));
    fireEvent.click(shortcut);
  });
  expect(value).not.toHaveBeenCalled();
  expect(onSelectShortcut).not.toHaveBeenCalled();
});

it("abandons a typed range when onSelect synchronously replaces its controlled value", () => {
  const select = vi.fn(), change = vi.fn(), update = vi.fn();
  function Owner() {
    const [value, setValue] = useState(["2026-12-02", "2026-12-09"]);
    return <DateRange value={value} editMode="direct" inputEditable
      onSelect={next => {
        select(next);
        flushSync(() => setValue(["2026-12-03", "2026-12-12"]));
      }} onValueChange={update} onChange={change} />;
  }
  render(<Owner />);
  const [start, end] = screen.getAllByRole<HTMLInputElement>("combobox");
  fireEvent.change(end!, { target: { value: "2026-12-10" } });
  fireEvent.keyDown(end!, { key: "Enter" });
  expect(select).toHaveBeenCalledExactlyOnceWith(["2026-12-02", "2026-12-10"]);
  expect(update).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
  expect([start!.value, end!.value]).toEqual(["2026-12-03", "2026-12-12"]);
});

it("does not let an onSelect handler mutate a typed range before it commits", () => {
  const update = vi.fn(), change = vi.fn();
  render(<DateRange defaultValue={["2026-12-02", "2026-12-09"]} editMode="direct" inputEditable
    onSelect={next => { if (Array.isArray(next)) next[1] = "2026-12-01"; }}
    onValueChange={update} onChange={change} />);
  const end = screen.getAllByRole<HTMLInputElement>("combobox")[1]!;
  fireEvent.change(end, { target: { value: "2026-12-10" } });
  fireEvent.keyDown(end, { key: "Enter" });
  expect(update).toHaveBeenCalledExactlyOnceWith(["2026-12-02", "2026-12-10"]);
  expect(change.mock.calls[0]?.[0]).toEqual(["2026-12-02", "2026-12-10"]);
  expect(end.value).toBe("2026-12-10");
});

it("ends a typed range edit when onSelect unmounts the field", () => {
  const onChange = vi.fn(), onValueChange = vi.fn();
  function Owner() {
    const [visible, setVisible] = useState(true);
    return visible ? <DateRange editMode="direct" inputEditable
      defaultValue={["2026-12-02", "2026-12-09"]}
      onSelect={() => flushSync(() => setVisible(false))}
      onValueChange={onValueChange} onChange={onChange} /> : <p>Field removed</p>;
  }
  render(<Owner />);
  const end = screen.getAllByRole<HTMLInputElement>("combobox")[1]!;
  fireEvent.change(end, { target: { value: "2026-12-10" } });
  fireEvent.keyDown(end, { key: "Enter" });
  expect(screen.getByText("Field removed")).toBeTruthy();
  expect(onValueChange).not.toHaveBeenCalled();
  expect(onChange).not.toHaveBeenCalled();
});

it.each(["replace", "lock", "unmount"] as const)("cancels direct range clearing when its empty factory asks to %s", kind => {
  const onChange = vi.fn(), onValueChange = vi.fn(), onClear = vi.fn();
  const evaluate = vi.fn(() => null);
  function Owner() {
    const [value, setValue] = useState(["2026-12-02", "2026-12-09"]);
    const [locked, setLocked] = useState(false);
    const [visible, setVisible] = useState(true);
    return visible ? <DateRange value={value} editMode="direct" clearable disabled={[false, locked]}
      emptyValue={() => {
        flushSync(() => {
          if (kind === "replace") setValue(["2026-12-03", "2026-12-12"]);
          if (kind === "lock") setLocked(true);
          if (kind === "unmount") setVisible(false);
        });
        return evaluate();
      }} onValueChange={onValueChange} onChange={onChange} onClear={onClear} /> : <p>Field removed</p>;
  }
  render(<Owner />);
  fireEvent.click(screen.getByRole("button", { name: /清空|清除|Clear/i }));
  expect(evaluate).toHaveBeenCalledTimes(1);
  expect(onValueChange).not.toHaveBeenCalled();
  expect(onChange).not.toHaveBeenCalled();
  expect(onClear).not.toHaveBeenCalled();
  const expectedValues = { replace: ["2026-12-03", "2026-12-12"], lock: ["2026-12-02", "2026-12-09"], unmount: [] };
  const fields = screen.queryAllByRole<HTMLInputElement>("combobox");
  expect(fields.map(input => input.value)).toEqual(expectedValues[kind]);
  expect(fields.some(input => input.disabled)).toBe(kind === "lock");
  expect(Boolean(screen.queryByText("Field removed"))).toBe(kind === "unmount");
});
