import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Activity, createRef } from "react";
import { Table, type TableInstance } from "../index";
import { useRowDrag } from "../features/drag/use-row-drag";
import { TableBody } from "../desktop/TableBody";
import { useExpand } from "../features/expansion/state";
import { useLazyData } from "../features/expansion/use-lazy-data";
import { useRowSelection } from "../features/selection/state";
import type { TableDataWithRaw, TableData } from "../types";
afterEach(cleanup);

it.each(["drag configuration", "Activity suspension", "source replacement", "target replacement"] as const)(
  "does not resume a preexisting drag after %s",
  interruption => {
    const change = vi.fn();
    const records = ["First", "Second", "Third"].map(name => ({ key: name, name }));
    const columns = [{ title: "Name", dataIndex: "name" }];
    const replacement = interruption === "source replacement" ? 0 : interruption === "target replacement" ? 2 : -1;
    const updated = records.map((row, index) => index === replacement ? { ...row } : row);
    const draw = (interrupted: boolean) => (
      <Activity mode={interrupted && interruption === "Activity suspension" ? "hidden" : "visible"}>
        <Table data={interrupted ? updated : records}
          columns={columns} draggable={interrupted && interruption === "drag configuration" ? undefined : {}}
          pagination={false} onChange={change} />
      </Activity>
    );
    const view = render(draw(false));
    const row = (name: string) => view.getByText(name).closest("tr")!;
    const order = () => Array.from(view.container.querySelectorAll("tbody tr"), row => row.textContent);
    fireEvent.dragStart(row("First"));
    fireEvent.dragEnter(row("Third"));
    expect(order()).toEqual(["Second", "Third", "First"]);

    view.rerender(draw(true));
    view.rerender(draw(false));
    expect(order()).toEqual(["First", "Second", "Third"]);
    fireEvent.drop(row("Third"));
    expect(change).not.toHaveBeenCalled();

    fireEvent.dragStart(row("First"));
    fireEvent.dragEnter(row("Third"));
    fireEvent.drop(row("Third"));
    expect(change).toHaveBeenCalledTimes(1);
    expect(change.mock.lastCall?.[0]).toEqual([records[1], records[2], records[0]]);
    expect(change.mock.lastCall?.[1]).toMatchObject({ type: "drag", dragTarget: records[0] });
  },
);
const row = (key: string, children?: TableDataWithRaw[]): TableDataWithRaw => ({
  key,
  raw: { key },
  children,
  hasSubtree: !!children,
  isLeaf: !children,
});
const original = [row("parent", [row("childA"), row("childB")]), row("next")];
function Editable({
  mode,
  drop,
  rows = original,
}: {
  mode: "row" | "handle";
  drop: (rows: TableDataWithRaw[], source: TableData) => void;
  rows?: TableDataWithRaw[];
}) {
  const drag = useRowDrag(rows, mode, drop);
  const expansion = useExpand({
    allRowKeys: ["parent"],
    defaultExpandAllRows: true,
  });
  const selection = useRowSelection({ page: 1, rows });
  const lazy = useLazyData(
    rows.map((r) => r.raw),
    "key",
  );
  return (
    <table>
      <TableBody
        rows={drag.rows}
        {...{ drag, lazy, expansion, selection }}
        headersForSpan={() => undefined}
        layout={{
          columns: [{ dataIndex: "key" }],
          operations: mode === "handle" ? [{ name: "drag-handle" }] : [],
          mode: "fixed",
          direction: "ltr",
          prefix: "c-table",
        }}
      />
    </table>
  );
}
it("previews a sibling move and publishes raw row identity on drop", () => {
  const drop = vi.fn();
  render(<Editable mode="row" drop={drop} />);
  const from = screen.getByText("childA").closest("tr")!,
    to = screen.getByText("childB").closest("tr")!;
  fireEvent.dragStart(from);
  fireEvent.dragEnter(to);
  expect(
    [...document.querySelectorAll("td[data-column-key]")].map(
      (n) => n.textContent,
    ),
  ).toEqual(expect.arrayContaining(["childB", "childA"]));
  expect(to.nextElementSibling).toBe(from);
  fireEvent.drop(to);
  const [result, raw] = drop.mock.calls[0];
  expect(raw).toBe(original[0].children![0].raw);
  expect(result[0].children.map((r: TableDataWithRaw) => r.key)).toEqual([
    "childB",
    "childA",
  ]);
  expect(original[0].children![0].key).toBe("childA");
});
it("marks only handles draggable, excludes dragged descendants and cancels external drops", () => {
  const drop = vi.fn();
  const { rerender } = render(<Editable mode="handle" drop={drop} />);
  const from = screen.getByText("parent").closest("tr")!,
    target = screen.getByText("next").closest("tr")!;
  expect(from.draggable).toBe(false);
  const handle = from.querySelector<HTMLTableCellElement>(
    "td[data-operation-key]",
  )!;
  expect(handle.draggable).toBe(true);
  fireEvent.dragStart(handle);
  expect(
    screen.getByText("childA").closest("tr")!.querySelector("td")!.draggable,
  ).toBe(false);
  fireEvent.dragEnter(target);
  fireEvent.dragEnd(handle);
  fireEvent.drop(target);
  expect(drop).not.toHaveBeenCalled();
  fireEvent.dragStart(handle);
  rerender(
    <Editable mode="handle" rows={[row("parent"), original[1]]} drop={drop} />,
  );
  fireEvent.drop(target);
  expect(drop).not.toHaveBeenCalled();
});

it("reports the live drag preview when the page size changes in the same event", () => {
  const rows = ["North", "East", "West", "South"].map(name => ({ key: name, name }));
  const change = vi.fn();
  const view = render(<Table data={rows} columns={[{ dataIndex: "name" }]} draggable={{}}
    pagination={{ defaultPageSize: 3 }} onChange={change}
    renderPagination={scope => <button onClick={() => scope.onPageSizeChange(2)}>Two per page</button>} />);
  const source = view.getByText("North").closest("tr")!;
  const target = view.getByText("West").closest("tr")!;
  act(() => {
    fireEvent.dragStart(source);
    fireEvent.dragEnter(target);
    fireEvent.click(view.getByRole("button", { name: "Two per page" }));
  });
  expect([...view.container.querySelectorAll("tbody td")].map(cell => cell.textContent)).toEqual(["East", "West"]);
  expect(change).toHaveBeenCalledOnce();
  const [current, extra, sorted] = change.mock.calls[0];
  expect(current).toEqual([rows[1], rows[2]]);
  expect(extra).toMatchObject({ type: "pagination", page: 1, pageSize: 2 });
  expect(sorted.map((row: TableDataWithRaw) => row.key)).toEqual(["East", "West", "North", "South"]);

  fireEvent.drop(target);
  expect(change).toHaveBeenCalledTimes(2);
  expect(change.mock.lastCall?.[0]).toEqual([rows[1], rows[2]]);
  expect(change.mock.lastCall?.[1]).toMatchObject({ type: "drag", page: 1, pageSize: 2, dragTarget: rows[0] });
});

it("does not publish an unchanged order when a row is dropped across sibling lists", () => {
  const rows = [
    { key: "group", name: "Group", children: [{ key: "inside", name: "Inside" }] },
    { key: "outside", name: "Outside" },
  ];
  const change = vi.fn();
  const view = render(<Table data={rows} columns={[{ dataIndex: "name" }]} draggable={{}}
    defaultExpandAllRows pagination={false} onChange={change} />);
  const source = view.getByText("Inside").closest("tr")!;
  const target = view.getByText("Outside").closest("tr")!;
  fireEvent.dragStart(source);
  fireEvent.dragEnter(target);
  fireEvent.drop(target);
  expect(change).not.toHaveBeenCalled();
});

it("cancels a drop when a filter removes its target before the batch commits", () => {
  const api = createRef<TableInstance>();
  const rows = [
    { key: "first", name: "First", status: "active" },
    { key: "second", name: "Second", status: "inactive" },
    { key: "third", name: "Third", status: "active" },
  ];
  const change = vi.fn();
  const view = render(<Table ref={api} data={rows} columns={[
    { dataIndex: "name" },
    { dataIndex: "status", filterable: { defaultFilteredValue: ["active"], filter: (values, row) => values.includes(row.status) } },
  ]} draggable={{}} pagination={false} onChange={change} />);
  act(() => api.current?.clearFilters());
  change.mockClear();
  const source = view.getByText("First").closest("tr")!;
  const target = view.getByText("Second").closest("tr")!;
  act(() => {
    fireEvent.dragStart(source);
    fireEvent.dragEnter(target);
    api.current?.resetFilters();
    fireEvent.drop(target);
  });
  expect(change).toHaveBeenCalledOnce();
  expect(change.mock.lastCall?.[0]).toEqual([rows[0], rows[2]]);
  expect(change.mock.lastCall?.[1]).toMatchObject({ type: "filter", filters: { status: ["active"] } });
  expect(view.queryByText("Second")).toBeNull();
});
