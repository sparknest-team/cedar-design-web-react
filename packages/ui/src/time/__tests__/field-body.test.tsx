import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Date as DateField } from "../../date";
import { DateRange } from "../../date-range";
import { Time } from "../../time";
import { TimeRange } from "../../time-range";

afterEach(cleanup);

it.each([DateField, DateRange, Time, TimeRange])("keeps native text selection and nested actions independent of panel opening", Field => {
  const onOpenChange = vi.fn();
  const view = render(<Field editMode="direct" inputEditable onOpenChange={onOpenChange}
    prefix={<span><span role="button">Details</span><span>Schedule</span></span>} />);
  const input = view.getAllByRole("combobox")[0] as HTMLInputElement;
  input.value = "10:30";
  input.setSelectionRange(0, 2);
  fireEvent.click(input);
  expect(onOpenChange).not.toHaveBeenCalled();
  fireEvent.click(view.getByText("Details"));
  expect(onOpenChange).not.toHaveBeenCalled();
  const text = view.getByText("Schedule");
  const selection = text.ownerDocument.getSelection()!;
  const range = text.ownerDocument.createRange();
  range.selectNodeContents(text);
  selection.removeAllRanges();
  selection.addRange(range);
  try {
    fireEvent.click(text);
    expect(onOpenChange).not.toHaveBeenCalled();
  } finally {
    selection.removeAllRanges();
  }
  input.setSelectionRange(2, 2);
  fireEvent.click(input);
  expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(true);
});

it.each([DateField, DateRange, Time, TimeRange])("keeps ArrowDown available when only the icon opens on click", Field => {
  const onOpenChange = vi.fn();
  const view = render(<Field editMode="direct" openTriggerTarget="icon" onOpenChange={onOpenChange} />);
  const input = view.getAllByRole("combobox")[0]!;
  fireEvent.click(input);
  expect(onOpenChange).not.toHaveBeenCalled();
  fireEvent.keyDown(input, { key: "ArrowDown" });
  expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(true);
});
