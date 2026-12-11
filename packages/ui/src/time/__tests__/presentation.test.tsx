import { act, cleanup, fireEvent, render, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Date } from "../../date";
import { DateRange } from "../../date-range";
import { Form } from "../../form";
import { Time } from "../index";
import { TimeRange } from "../../time-range";

afterEach(cleanup);

it("keeps read-only focus from selecting a TimeRange endpoint and activates it on an editable click", () => {
  const draw = (readOnly: boolean) => <TimeRange editMode="direct" rangeGrouping="endpoint" readOnly={readOnly}
    defaultValue={["09:00","18:00"]} format="HH:mm" popupContainer={false} />;
  const view = render(draw(true));
  const end = view.getAllByRole("combobox")[1];
  const trigger = view.container.querySelector<HTMLButtonElement>(".c-picker-field__open-trigger")!;
  const isActive = (time: string) => view.getByRole("button", {name:time}).getAttribute("aria-pressed");

  act(() => end.focus());
  expect(document.activeElement).toBe(end);
  expect(trigger.disabled).toBe(true);
  expect(view.queryByRole("dialog")).toBeNull();

  view.rerender(draw(false));
  fireEvent.click(trigger);
  expect(isActive("09:00")).toBe("true");
  fireEvent.keyDown(end, {key:"Escape"});
  expect(view.queryByRole("dialog")).toBeNull();
  expect(document.activeElement).toBe(end);
  fireEvent.click(end);
  expect(isActive("18:00")).toBe("true");
});

it("honors explicit reference size and inherits Form size in delayed time fields", () => {
  const view = render(<Form size="xs">
    <Time editMode="click" size="xl" aria-label="Pickup time" />
    <TimeRange editMode="click" aria-label="Delivery period" />
  </Form>);

  expect(view.getByRole("button", {name: "Pickup time"}).classList.contains(
    "c-field-presentation__reference--size-xl",
  )).toBe(true);
  expect(view.getByRole("button", {name: "Delivery period"}).classList.contains(
    "c-field-presentation__reference--size-xs",
  )).toBe(true);
});

it("shows loading feedback on delayed date and time triggers without disabling them", () => {
  const view = render(<>
    <Date editMode="click" size="xl" aria-label="Pickup date" loading />
    <Time editMode="click" aria-label="Pickup time" loading />
    <TimeRange editMode="click" aria-label="Delivery period" loading />
  </>);

  for (const name of ["Pickup date", "Pickup time", "Delivery period"]) {
    const reference = view.getByRole("button", {name});
    expect(reference.hasAttribute("disabled")).toBe(false);
    expect(reference.closest('[aria-busy="true"]')?.querySelector(".c-pending-feedback")).toBeTruthy();
  }
  expect(view.getByRole("button", {name: "Pickup date"}).classList.contains(
    "c-field-presentation__reference--size-xl",
  )).toBe(true);
});


it("opens a delayed date field from its icon without making the value a button", () => {
  const view = render(<Date editMode="click" defaultValue="2026-12-05" format="YYYY-MM-DD"
    aria-label="Booking date" openTriggerTarget="icon" />);

  fireEvent.click(view.getByText("2026-12-05"));
  expect(view.queryByRole("dialog")).toBeNull();
  fireEvent.click(view.getByRole("button", {name: /Booking date/}));
  expect(view.getByRole("dialog")).toBeTruthy();
});

it("keeps the Form label and suppresses floating hints on direct temporal fields", () => {
  const view = render(<Form>
    <Form.Item label="Booking date"><Date editMode="direct" defaultValue="2026-12-05" placeholder="Date hint" hint /></Form.Item>
    <Form.Item label="Booking dates"><DateRange editMode="direct" defaultValue={["2026-12-05", "2026-12-06"]} placeholder="Date range hint" hint /></Form.Item>
    <Form.Item label="Booking time"><Time editMode="direct" defaultValue="09:00" format="HH:mm" placeholder="Time hint" hint /></Form.Item>
    <Form.Item label="Booking hours"><TimeRange editMode="direct" defaultValue={["09:00", "18:00"]} format="HH:mm" placeholder="Time range hint" hint /></Form.Item>
  </Form>);

  expect(view.container.querySelectorAll(".c-field-decorator")).toHaveLength(4);
  expect(view.container.querySelector(".c-field-decorator--floating")).toBeNull();
  expect(view.getByRole("combobox", {name: "Booking date"})).toBeTruthy();
  expect(view.getByRole("combobox", {name: "Booking time"})).toBeTruthy();
});

it("floats the configured placeholder on filled direct time fields", () => {
  const view = render(<>
    <Time editMode="direct" defaultValue="09:00" format="HH:mm" placeholder="Pickup time" hint />
    <TimeRange editMode="direct" defaultValue={["09:00", "18:00"]} format="HH:mm"
      placeholder={["Opening time", "Closing time"]} hint />
  </>);
  const labels = [...view.container.querySelectorAll(
    ".c-field-decorator--floating .c-field-decorator__placeholder",
  )].map(label => label.textContent);
  expect(labels).toEqual(["Pickup time", "Opening time"]);
});

it.each(["direct", "click"] as const)("keeps panel presentation separate from field state in %s mode", editMode => {
  const onSelect = vi.fn();
  const options = {
    title: "Delivery hours", className: "delivery-panel", min: "21:00", format: "HH",
    value: "22:00", readOnly: true, "model-value": "23:00", onSelect,
  };
  const common = {editMode, defaultOpen: true, popupContainer: false as const, format: "HH:mm"};
  const view = render(<Time {...common} defaultValue="09:15" timePickerProps={options as never}/>);
  function check(count: number) {
    const panel = view.getByTitle("Delivery hours");
    expect(panel.hasAttribute("model-value")).toBe(false);
    expect(panel.classList.contains("delivery-panel")).toBe(true);
    const columns = within(panel).getAllByRole("listbox");
    expect(columns.length).toBe(count);
    const selected = within(columns[0]).getByRole("option", {selected: true});
    expect(selected.textContent?.trim()).toBe("09");
    expect(selected.getAttribute("aria-disabled")).not.toBe("true");
    expect(onSelect).not.toHaveBeenCalled();
  }
  check(2);
  view.rerender(<TimeRange {...common} defaultValue={["09:15","17:45"]} timeRangePickerProps={options as never}/>);
  check(4);
});

it("uses the nested popup container until the field specifies an inline panel", () => {
  const host = document.createElement("div");
  document.body.append(host);
  try {
    const popupProps = {popupContainer: host};
    const panel = (inline: boolean) => <TimeRange editMode="click" open defaultValue={["08:00", "17:00"]}
      format="HH:mm" popupProps={popupProps} popupContainer={inline ? false : undefined}/>;
    const view = render(panel(false));
    expect(within(host).getByRole("dialog")).toBeTruthy();
    view.rerender(panel(true));
    expect(within(host).queryByRole("dialog")).toBeNull();
    expect(within(view.container).getByRole("dialog")).toBeTruthy();
  } finally { host.remove(); }
});
