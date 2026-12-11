import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { ConfigProvider } from "../../config-provider";
import { cedarEnUS, cedarZhCN } from "../../locale";
import EnglishField from "../../time-range/__demos__/TimeRangeGrouping.en-US";
import ChineseField from "../../time-range/__demos__/TimeRangeGrouping.zh-CN";
import EnglishPanel from "../../time-range/__demos__/TimeRangePickerGrouping.en-US";
import ChinesePanel from "../../time-range/__demos__/TimeRangePickerGrouping.zh-CN";
import EnglishGuard from "../../time-range/__demos__/TimeRangeSaveGuard.en-US";
import ChineseGuard from "../../time-range/__demos__/TimeRangeSaveGuard.zh-CN";

afterEach(cleanup);
const confirm = /^(Ok|Confirm|确定|确认)$/;
const storedRange = (label: string) => screen.getByRole("status", { name: label }).textContent;

it.each([
  [EnglishField, cedarEnUS, "By endpoint", "Shift end", "Saved range"],
  [ChineseField, cedarZhCN, "逐端点编辑", "班次结束时间", "已保存时段"],
] as const)("opens the matching wheels after switching the TimeRange field layout %#", (Demo, locale, endpoint, endTime, output) => {
  render(<ConfigProvider locale={locale}><Demo /></ConfigProvider>);
  const end = screen.getByRole("combobox", { name: endTime });
  const popup = () => within(screen.getByRole("dialog"));
  fireEvent.keyDown(end, { key: "ArrowDown" });
  expect(popup().getAllByRole("listbox")).toHaveLength(4);
  fireEvent.keyDown(end, { key: "Escape" });

  fireEvent.click(screen.getByRole("button", { name: endpoint }));
  fireEvent.keyDown(end, { key: "ArrowDown" });
  expect(popup().getAllByRole("listbox")).toHaveLength(2);
  expect(popup().getByRole("button", { name: "18:00" }).getAttribute("aria-pressed")).toBe("true");
  fireEvent.click(within(popup().getByRole("listbox", { name: "Minutes" })).getByRole("option", { name: "15" }));
  expect(storedRange(output)).toBe("09:00 – 18:00");
  fireEvent.click(popup().getByRole("button", { name: confirm }));
  expect(storedRange(output)).toBe("09:00 – 18:15");
});

it.each([
  [EnglishPanel, cedarEnUS, "Paired time columns", "By endpoint", "Saved range"],
  [ChinesePanel, cedarZhCN, "并排显示起止列", "逐端点编辑", "已保存时段"],
] as const)("keeps the draft across standalone panel layouts %#", (Demo, locale, paired, endpoint, output) => {
  render(<ConfigProvider locale={locale}><Demo /></ConfigProvider>);
  expect(screen.getAllByRole("listbox")).toHaveLength(4);
  fireEvent.click(screen.getByRole("button", { name: endpoint }));
  fireEvent.click(screen.getByRole("button", { name: "18:00" }));
  expect(screen.getAllByRole("listbox")).toHaveLength(2);

  fireEvent.click(within(screen.getByRole("listbox", { name: "Minutes" })).getByRole("option", { name: "15" }));
  fireEvent.click(screen.getByRole("button", { name: paired }));
  expect(screen.getAllByRole("listbox")).toHaveLength(4);
  expect(storedRange(output)).toBe("09:00 – 18:00");
  fireEvent.click(screen.getByRole("button", { name: confirm }));
  expect(storedRange(output)).toBe("09:00 – 18:15");
});

it.each([
  [EnglishGuard, cedarEnUS, "Delivery window", "Save status", "Saved range", "Save rejected. Confirm again to retry."],
  [ChineseGuard, cedarZhCN, "配送时间段", "保存状态", "已保存时段", "首次保存被拒绝。再次确认可重试。"],
] as const)("preserves the draft after a rejected save in the TimeRange example %#", async (Demo, locale, trigger, status, output, rejection) => {
  render(<ConfigProvider locale={locale}><Demo /></ConfigProvider>);
  fireEvent.click(screen.getByRole("button", { name: trigger }));
  const popup = within(screen.getByRole("dialog"));
  fireEvent.click(within(popup.getByRole("listbox", { name: "Minutes" })).getByRole("option", { name: "15" }));
  const save = popup.getByRole<HTMLButtonElement>("button", { name: confirm });
  fireEvent.click(save);
  await waitFor(() => expect(save.disabled).toBe(false));
  expect(storedRange(status)).toBe(rejection);
  expect(storedRange(output)).toBe("09:00 – 18:00");
  expect(popup.getByRole("button", { name: "09:15" }).getAttribute("aria-pressed")).toBe("true");

  fireEvent.click(save);
  await waitFor(() => expect(storedRange(output)).toBe("09:15 – 18:00"));
  expect(screen.queryByRole("dialog")).toBeNull();
});
