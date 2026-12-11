import {
  act,
  cleanup,
  fireEvent,
  render,
  renderHook,
  screen,
} from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import {
  SelectionCell,
  SelectionHeader,
} from "../features/selection/SelectionCells";
import { useRowSelection } from "../features/selection/state";
import type {
  TableDataWithRaw,
  TableRowSelection,
  TableRowKey,
} from "../types";
import { ConfigProvider } from "../../config-provider";
import en from "../../locale/lang/en-us";
import zh from "../../locale/lang/zh-cn";
afterEach(cleanup);
const row = (
  key: string,
  extra: Partial<TableDataWithRaw> = {},
): TableDataWithRaw => ({ key, raw: { key }, isLeaf: true, ...extra });
const a = row("a"),
  b = row("b"),
  blocked = row("blocked", { disabled: true }),
  parent = row("root", { children: [a, b], isLeaf: false });
const rows = [parent, blocked];
function Fixture({
  config,
  selected,
  hit,
  selectedEvent,
  locale = en,
}: {
  config: TableRowSelection;
  selected?: TableRowKey[];
  hit?: () => void;
  selectedEvent?: Parameters<typeof useRowSelection>[0]["onSelect"];
  locale?: typeof en;
}) {
  const selection = useRowSelection({
    rows,
    page: 1,
    rowSelection: config,
    selectedKeys: selected,
    onSelect: selectedEvent,
  });
  return (
    <ConfigProvider locale={locale}>
      <table>
        <thead>
          <tr>
            <SelectionHeader config={config} selection={selection} />
          </tr>
        </thead>
        <tbody>
          {[parent, a, b, blocked].map((r) => (
            <tr key={r.key} onClick={hit}>
              <SelectionCell record={r} config={config} selection={selection} />
            </tr>
          ))}
        </tbody>
      </table>
    </ConfigProvider>
  );
}
it("selects descendant leaves, exposes mixed state and retains localized names", () => {
  const hit = vi.fn(),
    selectedEvent = vi.fn();
  const config = { checkStrictly: false, showCheckedAll: true };
  const { rerender } = render(<Fixture {...{ config, hit, selectedEvent }} />);
  const checkbox = (name: string) =>
    screen.getByRole("checkbox", { name }) as HTMLInputElement;
  fireEvent.click(checkbox("Select row a"));
  expect(checkbox("Select row root").indeterminate).toBe(true);
  expect(checkbox("Select All").indeterminate).toBe(true);
  fireEvent.click(checkbox("Select row root"));
  expect(selectedEvent).toHaveBeenLastCalledWith(
    ["a", "b"],
    "root",
    parent.raw,
  );
  expect(checkbox("Select row b").checked).toBe(true);
  expect(checkbox("Select row blocked").disabled).toBe(true);
  expect(hit).not.toHaveBeenCalled();
  rerender(<Fixture {...{ config, hit, selectedEvent }} locale={zh} />);
  expect(checkbox("选择行 root").checked).toBe(true);
  fireEvent.click(checkbox("全选"));
  expect(checkbox("全选").checked).toBe(true);
});
it("uses visible titles for select all and retains controlled proposals without changing checked state", () => {
  const onSelect = vi.fn();
  const { rerender } = render(
    <Fixture
      config={{ title: "Choose items", showCheckedAll: true }}
      selected={[]}
      selectedEvent={onSelect}
    />,
  );
  const all = screen.getByRole("checkbox", { name: "Choose items" });
  expect(all.hasAttribute("aria-label")).toBe(false);
  fireEvent.click(screen.getByRole("checkbox", { name: "Select row a" }));
  expect(onSelect).toHaveBeenCalledWith(["a"], "a", a.raw);
  expect(
    (screen.getByRole("checkbox", { name: "Select row a" }) as HTMLInputElement)
      .checked,
  ).toBe(false);
  rerender(
    <Fixture
      config={{ type: "radio", showCheckedAll: true }}
      selected={["b"]}
      selectedEvent={onSelect}
    />,
  );
  expect(screen.queryByRole("checkbox")).toBeNull();
  expect(screen.getByRole("columnheader", { name: "Selection" })).toBeTruthy();
  fireEvent.click(screen.getByRole("radio", { name: "Select row a" }));
  expect(onSelect).toHaveBeenLastCalledWith(["a"], "a", a.raw);
});
it("keeps other pages during select all and excludes disabled rows from header totals", () => {
  const events: string[] = [];
  const opts = {
    page: 1,
    rows: [a, blocked],
    defaultSelectedKeys: ["elsewhere"],
    onSelectAll: () => events.push("all"),
    onSelectionChange: () => events.push("change"),
    onSelectedKeysChange: () => events.push("model"),
  };
  const { result, rerender } = renderHook(
    ({ page, onlyCurrent }) =>
      useRowSelection({ ...opts, page, rowSelection: { onlyCurrent } }),
    { initialProps: { page: 1, onlyCurrent: false } },
  );
  act(() => result.current.handleSelectAll(true));
  expect(events).toEqual(["all", "change", "model"]);
  expect(result.current.selectedRowKeys).toEqual(["elsewhere", "a"]);
  expect(result.current.headerStatus).toEqual({
    checked: true,
    indeterminate: false,
  });
  act(() => result.current.selectAll(false));
  expect(result.current.selectedRowKeys).toEqual(["elsewhere"]);
  rerender({ page: 2, onlyCurrent: false });
  expect(result.current.selectedRowKeys).toEqual(["elsewhere"]);
  rerender({ page: 3, onlyCurrent: true });
  expect(result.current.selectedRowKeys).toEqual([]);
});
it("batches imperative changes and ignores empty or all-radio selection requests", () => {
  const change = vi.fn();
  const { result, rerender } = renderHook(
    ({ radio }) =>
      useRowSelection({
        rows,
        page: 1,
        rowSelection: { type: radio ? "radio" : "checkbox" },
        onSelectionChange: change,
      }),
    { initialProps: { radio: false } },
  );
  act(() => {
    result.current.select("a");
    result.current.select("b");
    result.current.select("a", false);
  });
  expect(result.current.selectedRowKeys).toEqual(["b"]);
  rerender({ radio: true });
  change.mockClear();
  act(() => {
    result.current.select([]);
    result.current.selectAll();
  });
  expect(change).not.toHaveBeenCalled();
  act(() => result.current.select(["a", "b"]));
  expect(result.current.selectedRowKeys).toEqual(["a"]);
  act(() => result.current.clearSelected());
  expect(result.current.selectedRowKeys).toEqual([]);
});
