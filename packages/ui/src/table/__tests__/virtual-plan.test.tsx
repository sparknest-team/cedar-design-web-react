// @vitest-environment node
import { expect, it, vi } from "vitest";
import { createVirtualRowPlan } from "../features/virtual/row-plan";
import type { TableDataWithRaw } from "../types";
const row = (
  key: number,
  extra: Partial<TableDataWithRaw> = {},
): TableDataWithRaw => ({ key, raw: {}, ...extra });
const opts = {
  virtual: {},
  headerRows: 2,
  expandedRowKeys: [1, 2, 4],
  showEmptyTree: true,
  renderExpandContent: () => "",
};
it("reserves indices for nested rows, empty branches and unconditional detail", () => {
  const records = [
    row(1, {
      hasSubtree: true,
      children: [row(2, { hasSubtree: true, children: [] }), row(3)],
    }),
    row(4, { expand: "Details" }),
  ];
  const result = createVirtualRowPlan({ ...opts, records })!.positions!;
  expect([...result.indices]).toEqual([
    [1, 3],
    [2, 4],
    [3, 6],
    [4, 7],
  ]);
  expect([...result.extraIndices]).toEqual([
    [2, 5],
    [4, 8],
  ]);
  expect(result.rowCount).toBe(8);
});
it("never invokes offscreen renderers to derive an uncertain absolute position", () => {
  const render = vi.fn((record: TableDataWithRaw) =>
    record.key === 1 ? "detail" : null,
  );
  const records = [row(1), row(2), row(3)];
  const range = createVirtualRowPlan({
    ...opts,
    records,
    hasDetailRenderer: true,
    renderExpandContent: render,
  })!.prepareRange!;
  expect(render).not.toHaveBeenCalled();
  expect(range(records.slice(1))).toEqual({
    listAttrs: { "aria-rowcount": -1 },
  });
  expect(render).not.toHaveBeenCalled();
  const partial = range(records.slice(0, 1));
  expect(partial.listAttrs["aria-rowcount"]).toBe(-1);
  expect(partial.positions?.details.get(1)).toBe("detail");
  const complete = range(records);
  expect(complete.listAttrs["aria-rowcount"]).toBe(6);
  expect(complete.positions?.indices.get(3)).toBe(6);
});
it("leaves custom list semantics and ambiguous duplicate keys to the caller", () => {
  const records = [row(1)];
  for (const virtual of [
    { data: [] },
    { component: "tbody" },
    { listAttrs: {} },
    { threshold: 1 },
  ])
    expect(createVirtualRowPlan({ ...opts, records, virtual })).toBeUndefined();
  expect(
    createVirtualRowPlan({ ...opts, records, customRow: true }),
  ).toBeUndefined();
  expect(
    createVirtualRowPlan({ ...opts, records: [row(1), row(1)] }),
  ).toBeUndefined();
});
