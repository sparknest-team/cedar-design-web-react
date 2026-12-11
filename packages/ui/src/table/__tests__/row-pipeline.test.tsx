import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { prepareRows } from "../features/rows";
import { useTablePage } from "../features/pagination/state";
import { useRowSelection } from "../features/selection/state";
import type { TableColumnData } from "../types";
afterEach(cleanup);
const columns: TableColumnData[] = [
  {
    children: [
      {
        dataIndex: "status",
        filterable: { filter: (v, r) => v.includes(r.status) },
      },
      {
        dataIndex: "rank",
        sortable: { sortDirections: ["ascend", "descend"] },
      },
    ],
  },
];
const items = [
  {
    key: "late",
    rank: 3,
    status: "open",
    children: [
      { key: "hidden", status: "closed" },
      { key: "child", status: "open" },
    ],
  },
  { key: "early", rank: 1, status: "open" },
  { key: "discard", rank: 2, status: "closed" },
];
const opts = {
  data: items,
  columns,
  rowKey: "key",
  lazy: false,
  getLazyChildren: () => undefined,
  pagination: true,
  page: 1,
  pageSize: 1,
  filters: { status: ["open"] },
  sorter: { field: "rank", direction: "ascend" as const },
};
it("filters parent and child wrappers, sorts before slicing and preserves caller-owned rows", () => {
  const { sorted, pageRows } = prepareRows(opts);
  expect(pageRows.map((row) => row.key)).toEqual(["early"]);
  expect(sorted[1].children?.map((row) => row.key)).toEqual(["child"]);
  expect(sorted[1].raw).toBe(items[0]);
  expect(items[0].children?.length).toBe(2);
  expect(prepareRows({ ...opts, page: 2 }).pageRows[0].raw).toBe(items[0]);
  expect(
    prepareRows({ ...opts, data: [items[1]], page: 8 }).pageRows[0].raw,
  ).toBe(items[1]);
});
it("prefers explicit children and differentiates confirmed empty branches from leaves", () => {
  const lazy = vi.fn(() => [{ key: "loaded", isLeaf: true }]);
  const rows = prepareRows({
    ...opts,
    data: [
      { key: "branch", children: [] },
      { key: "waiting" },
      { key: "leaf", isLeaf: true },
    ],
    lazy: true,
    getLazyChildren: lazy,
    filters: {},
    sorter: undefined,
    pagination: false,
    hideExpandButtonOnEmpty: true,
  }).pageRows;
  expect(lazy).toHaveBeenCalledTimes(1);
  expect(rows.map((r) => [r.isLeaf, r.hasSubtree])).toEqual([
    [false, false],
    [false, true],
    [true, false],
  ]);
  expect(rows[1].children?.[0].key).toBe("loaded");
});
it("clears current-only selection when a controlled owner accepts the new page", () => {
  const request = vi.fn(),
    size = vi.fn(),
    selection = vi.fn();
  const { result, rerender } = renderHook(
    ({ page }: { page: number | undefined }) => {
      const pager = useTablePage(
        { modelValue: page, defaultPageSize: 1 },
        request,
        size,
      );
      const { pageRows } = prepareRows({ ...opts, ...pager });
      return {
        pager,
        selection: useRowSelection({
          page: pager.page,
          rows: pageRows,
          rowSelection: { onlyCurrent: true },
          onSelectionChange: selection,
        }),
      };
    },
    { initialProps: { page: 1 as number | undefined } },
  );
  act(() => result.current.selection.selectAll());
  expect(result.current.selection.selectedRowKeys).toEqual(["early"]);
  act(() => result.current.pager.handlePageChange(2));
  expect(request).toHaveBeenCalledWith(2);
  expect(result.current.selection.selectedRowKeys).toEqual(["early"]);
  rerender({ page: 2 });
  expect(result.current.selection.selectedRowKeys).toEqual([]);
  act(() => result.current.pager.handlePageSizeChange(6));
  expect(size).toHaveBeenCalledWith(6);
  rerender({ page: undefined });
  expect(result.current.pager.page).toBe(2);
});
