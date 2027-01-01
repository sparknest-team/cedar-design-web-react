import { cleanup, fireEvent, render as renderTable, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import Table, { type TableColumnData, type TableProps } from "../index";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const data = Array.from({ length: 30 }, (_, index) => ({ key: String(index), units: 30 - index }));
const columns: TableColumnData[] = [
  { title: "Inventory", children: [{ title: "Units", dataIndex: "units", sortable: { sortDirections: ["ascend"] } }] },
];
const renderHead: NonNullable<TableProps["renderHead"]> = props => <thead {...props} data-inventory-head="" />;

it("customizes only the visible header and keeps sorting and same-table references when toggled", () => {
  const render = vi.fn(renderHead);
  const draw = (head?: TableProps["renderHead"], showHeader = true) => <Table data={data} columns={columns}
    height={60} stickyHeader pagination={false} showHeader={showHeader}
    virtualListProps={{ height: 60, estimatedSize: 30, fixedSize: true, buffer: 0 }} renderHead={head} />;
  const view = renderTable(draw(render));
  const head = view.container.querySelector<HTMLTableSectionElement>("thead[data-inventory-head]")!;
  expect(head.rows).toHaveLength(2);
  expect(view.container.querySelectorAll("thead[data-inventory-head]")).toHaveLength(1);
  const sort = within(head).getByRole("button", { name: "Units" });
  sort.focus();
  fireEvent.keyDown(sort, { key: "Enter" });
  const first = view.container.querySelector<HTMLTableCellElement>("tbody[data-virtual-index] td")!;
  expect(first.textContent).toBe("1");
  for (const id of first.headers.split(" ")) {
    expect(document.getElementById(id)?.closest("table")).toBe(first.closest("table"));
  }
  view.rerender(draw());
  expect(view.container.querySelector("thead[data-inventory-head]")).toBeNull();
  expect(document.activeElement).toBe(sort);
  expect(sort.closest("th")?.getAttribute("aria-sort")).toBe("ascending");
  render.mockClear();
  view.rerender(draw(render, false));
  expect(render).not.toHaveBeenCalled();
  expect(view.container.querySelector("thead")).toBeNull();
});
