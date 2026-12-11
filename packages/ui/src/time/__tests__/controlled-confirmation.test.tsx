import { act, cleanup, fireEvent, render, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Time, TimeRange } from "../TimeField";

afterEach(cleanup);

it.each([
  ["direct", false, false], ["click", false, false],
  ["direct", true, false], ["click", true, false],
  ["direct", false, true], ["click", false, true],
  ["direct", true, true], ["click", true, true],
] as const)("%s time field confirms each selection once (range %s, parent accepts value %s)", async (editMode, range, acceptValue) => {
  const change = vi.fn(), openChange = vi.fn();
  let value: string | string[] = range ? ["09:00", "17:00"] : "09:00";
  const result = (minute: string) => range ? ["09:" + minute, "17:00"] : "09:" + minute;
  const view = (open: boolean) => {
    const shared = { open, onOpenChange: openChange, editMode, format: "HH:mm", step: { minute: 15 }, onChange: change };
    return range ? <TimeRange {...shared} value={value as string[]} /> : <Time {...shared} value={value as string} />;
  };
  const page = render(view(true));
  const panel = () => within(page.getByRole("dialog"));
  function choose(minute: string) {
    fireEvent.click(within(panel().getAllByRole("listbox")[1]).getByRole("option", { name: minute }));
  }
  async function confirm() {
    await act(async () => { fireEvent.click(panel().getAllByRole("button").at(-1)!); });
  }

  choose("15");
  await confirm();
  if (acceptValue) {
    value = result("15");
    page.rerender(view(true));
  }
  await confirm();
  expect(change.mock.calls.map(([next]) => next)).toEqual([result("15")]);
  expect(openChange.mock.calls).toEqual([[false]]);

  choose("30");
  await confirm();
  expect(change.mock.calls.map(([next]) => next)).toEqual([result("15"), result("30")]);
  expect(openChange.mock.calls).toEqual([[false], [false]]);

  page.rerender(view(false));
  page.rerender(view(true));
  choose("30");
  await confirm();
  expect(change.mock.calls.map(([next]) => next)).toEqual([result("15"), result("30"), result("30")]);
  expect(openChange.mock.calls).toEqual([[false], [false], [false]]);
});
