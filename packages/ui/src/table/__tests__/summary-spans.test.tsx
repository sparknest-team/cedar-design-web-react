// @vitest-environment node
import { expect, it, vi } from "vitest";
import { buildCellSpans } from "../features/span/cell-spans";
import { buildSummaryRows } from "../features/summary/data";
import type { TableData, TableDataWithRaw } from "../types";
const wrap = (raw: TableData): TableDataWithRaw => ({ raw, key: raw.id });
const cols = [
  { dataIndex: "name" },
  { dataIndex: "meta[0].qty" },
  { dataIndex: "code" },
];
const operations = [{ name: "expand" }];
it("honors operation inclusion and clamps covered cells to sibling bounds", () => {
  const rows = [wrap({ id: "a" }), wrap({ id: "b" })];
  for (const all of [true, false]) {
    const fn = vi.fn(({ rowIndex, columnIndex }) =>
      rowIndex === 0 && columnIndex === 0
        ? { rowspan: 10000000, colspan: 2 }
        : undefined,
    );
    const span = buildCellSpans(rows, cols, operations, all, fn);
    expect(fn.mock.calls[0][0]).toMatchObject({
      column: all ? operations[0] : cols[0],
      record: rows[0].raw,
      rowIndex: 0,
      columnIndex: 0,
    });
    const start = all ? 0 : 1;
    expect(span(rows[0], start)).toEqual({ rowSpan: 10000000, colSpan: 2 });
    expect(span(rows[1], start + 1)).toBeNull();
    expect(span(rows[1], start + 2)).toEqual({ rowSpan: 1, colSpan: 1 });
    expect(span(rows[1], 0)).toEqual(all ? null : { rowSpan: 1, colSpan: 1 });
  }
});
it("keeps nested sibling indices local, preserving unaffected cells across branches", () => {
  const child = wrap({ id: "x" }),
    sibling = wrap({ id: "y" });
  const rows = [
    { ...wrap({ id: "p" }), children: [child, sibling], hasSubtree: true },
    wrap({ id: "x" }),
  ];
  const span = buildCellSpans(
    rows,
    cols,
    [],
    false,
    ({ record, rowIndex, columnIndex }) =>
      record === child.raw && rowIndex === 0 && columnIndex === 0
        ? { rowspan: 2 }
        : undefined,
  );
  expect(span(sibling, 0)).toBeNull();
  expect(span(rows[1], 0)).toEqual({ rowSpan: 1, colSpan: 1 });
});
it("totals only numeric page values and writes nested paths without altering prototypes", () => {
  const rows = [
    wrap({ id: 1, meta: [{ qty: 2 }], code: "x" }),
    wrap({ id: 2, meta: [{ qty: null }], code: 4 }),
  ];
  const [total] = buildSummaryRows(
    true,
    "合计",
    "id",
    [...cols, { dataIndex: "missing" }, { dataIndex: "__proto__.sum" }],
    rows,
  );
  expect(total.raw).toMatchObject({
    name: "合计",
    meta: { 0: { qty: 2 } },
    code: "",
    missing: 0,
  });
  expect(Object.hasOwn(total.raw, "__proto__")).toBe(true);
  expect(Object.hasOwn(Object.prototype, "sum")).toBe(false);
});
it("supplies filtered children to custom summaries while preserving unchanged business records", () => {
  const children = [{ id: 1 }, { id: 2 }],
    raw = { id: 0, children },
    other = { id: 3 };
  const custom = vi.fn(() => [{ id: "sum", name: "Total" }]);
  const summary = buildSummaryRows(custom, "", "id", cols, [
    { ...wrap(raw), children: [wrap(children[1])] },
    wrap(other),
  ]);
  expect(custom).toHaveBeenCalledWith({
    columns: cols,
    data: [{ id: 0, children: [children[1]] }, other],
  });
  expect(raw.children).toHaveLength(2);
  expect(summary[0]).toEqual({ key: "sum", raw: { id: "sum", name: "Total" } });
});
