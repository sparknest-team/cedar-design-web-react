import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { TableHeader, prepareHeader } from "../desktop/TableHeader";
import { TableBody } from "../desktop/TableBody";
import { useTableSorting } from "../features/sort";
import { useRowSelection } from "../features/selection/state";
import { useExpand } from "../features/expansion/state";
import { useLazyData } from "../features/expansion/use-lazy-data";
import { prepareRows } from "../features/rows";
import { getGroupColumns } from "../render/columns";
import type { TableColumnData } from "../types";
afterEach(cleanup);
const source = [
  { key: "a", name: "A", score: 3 },
  { key: "b", name: "B", score: 1 },
];
const cols: TableColumnData[] = [
  {
    title: "Group",
    children: [
      {
        dataIndex: "name",
        title: "Name",
        fixed: "left",
        sortable: { sortDirections: ["descend", "ascend"] },
      },
      {
        dataIndex: "score",
        title: "Score",
        fixed: "right",
        sortable: { sortDirections: ["ascend", "descend"] },
      },
    ],
  },
];
function Fixture({
  columns = cols,
  direction = "ltr",
  change,
  actions = false,
}: {
  columns?: TableColumnData[];
  direction?: "ltr" | "rtl";
  change?: Parameters<typeof useTableSorting>[0]["onChange"];
  actions?: boolean;
}) {
  const { groupColumns, dataColumns } = getGroupColumns(
    columns,
    new Map(),
    {},
    direction,
  );
  const layout = {
    columns: dataColumns,
    operations: [{ name: "selection-checkbox", fixed: true }],
    direction,
    mode: "fixed" as const,
    prefix: "c-table",
  };
  const sorting = useTableSorting({ columns, onChange: change }),
    lazy = useLazyData(source, "key"),
    expansion = useExpand({ allRowKeys: ["a", "b"] });
  const { pageRows } = prepareRows({
    data: source,
    columns,
    rowKey: "key",
    filters: {},
    sorter: sorting.sorter,
    lazy: false,
    getLazyChildren: lazy.getLazyChildren,
    pagination: false,
    page: 1,
    pageSize: 10,
  });
  const selection = useRowSelection({ rows: pageRows, page: 1 }),
    grid = prepareHeader(layout, groupColumns, "test"),
    rowSelection = { showCheckedAll: true };
  return (
    <table>
      <TableHeader
        {...{ layout, grid, sorting, selection, rowSelection }}
        renderActions={actions ? () => <button>Configure</button> : undefined}
      />
      <TableBody
        {...{ layout, selection, rowSelection, lazy, expansion }}
        rows={pageRows}
        headersForSpan={grid.headersForSpan}
      />
    </table>
  );
}
it("cycles the current column from the keyboard and changes the rendered body order", () => {
  render(<Fixture />);
  const button = screen.getByRole("button", { name: "Score" }),
    header = button.closest("th")!;
  expect(header.hasAttribute("aria-sort")).toBe(false);
  fireEvent.keyDown(button, { key: "Enter" });
  expect(header.getAttribute("aria-sort")).toBe("ascending");
  expect(
    [...document.querySelectorAll('tbody td[data-column-key="name"]')].map(
      (n) => n.textContent,
    ),
  ).toEqual(["B", "A"]);
  fireEvent.keyDown(button, { key: " " });
  expect(header.getAttribute("aria-sort")).toBe("descending");
  fireEvent.click(button);
  expect(header.hasAttribute("aria-sort")).toBe(false);
  fireEvent.click(screen.getByRole("button", { name: "Name" }));
  expect(
    screen
      .getByRole("columnheader", { name: "Name" })
      .getAttribute("aria-sort"),
  ).toBe("descending");
});
it("leaves nested controls alone and respects controlled sort order", () => {
  const change = vi.fn(),
    columns: TableColumnData[] = [
      {
        title: () => <input aria-label="Edit heading" />,
        dataIndex: "score",
        sortable: {
          sortOrder: "descend",
          sortDirections: ["ascend", "descend"],
        },
      },
    ];
  render(<Fixture columns={columns} actions change={change} />);
  const input = screen.getByRole("textbox");
  fireEvent.keyDown(input, { key: "Enter" });
  fireEvent.keyDown(input, { key: " " });
  fireEvent.click(input);
  fireEvent.click(screen.getByText("Configure"));
  expect(change).not.toHaveBeenCalled();
  const sorting = document.querySelector(".c-table-cell-with-sorter")!;
  fireEvent.click(sorting);
  expect(change).toHaveBeenCalledWith("score", "", {
    field: "score",
    direction: "descend",
  });
  expect(sorting.closest("th")?.getAttribute("aria-sort")).toBe("descending");
});
it("links body cells to the matching RTL group, leaf and operation headers", () => {
  render(<Fixture direction="rtl" />);
  const cells = [...document.querySelectorAll<HTMLTableCellElement>("tbody tr:first-child td")];
  const chains = cells.map(cell => cell.headers.split(" ").map(id => document.getElementById(id)));
  expect(chains.map(chain=>chain.map(h=>h?.dataset.columnKey ?? h?.dataset.operationKey ?? h?.textContent))).toEqual([["Group","score"],["selection-checkbox"],["Group","name"]]);
});

it("uses the sorter as the only tab stop for a clipped sortable title and dismisses its hint when the title fits", () => {
  let width = 80;
  const clientWidth = vi.spyOn(HTMLElement.prototype, "clientWidth", "get")
    .mockImplementation(function (this: HTMLElement) {
      return this.classList.contains("c-table-th-title") ? width : 0;
    });
  const scrollWidth = vi.spyOn(HTMLElement.prototype, "scrollWidth", "get")
    .mockImplementation(function (this: HTMLElement) {
      return this.classList.contains("c-table-th-title") ? 180 : 0;
    });
  try {
    const change = vi.fn();
    const fixture = (title: string) => <Fixture change={change} columns={[{
      dataIndex: "score", title: () => <em>{title}</em>, ellipsis: true, tooltip: true,
      sortable: {sortDirections: ["ascend", "descend"]},
    }]} />;
    const view = render(fixture("Quarterly inventory score"));
    const sorter = screen.getByRole("button", {name: "Quarterly inventory score"});
    expect(sorter.querySelector("[tabindex]")).toBeNull();
    act(() => sorter.focus());
    const hint = screen.getByRole("tooltip");
    expect(hint.textContent).toBe("Quarterly inventory score");
    expect(sorter.getAttribute("aria-describedby")).toBe(hint.id);
    fireEvent.keyDown(sorter, {key: "Enter"});
    expect(change.mock.calls).toEqual([["score", "ascend", {field: "score", direction: "ascend"}]]);
    fireEvent.click(hint);
    expect(change).toHaveBeenCalledOnce();

    width = 220;
    view.rerender(fixture("Inventory score"));
    expect(screen.getByRole("button", {name: "Inventory score"})).toBe(sorter);
    expect(document.activeElement).toBe(sorter);
    expect(screen.queryByRole("tooltip")).toBeNull();
    expect(sorter.hasAttribute("aria-describedby")).toBe(false);
    fireEvent.mouseEnter(sorter);
    expect(screen.queryByRole("tooltip")).toBeNull();
  } finally {
    clientWidth.mockRestore();
    scrollWidth.mockRestore();
  }
});
