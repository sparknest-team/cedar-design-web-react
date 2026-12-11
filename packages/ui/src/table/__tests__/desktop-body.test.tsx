import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { ConfigProvider } from "../../config-provider";
import en from "../../locale/lang/en-us";
import { TableBody } from "../desktop/TableBody";
import { useExpand } from "../features/expansion/state";
import {
  useLazyData,
  type TableLoadMore,
} from "../features/expansion/use-lazy-data";
import { useRowSelection } from "../features/selection/state";
import { prepareRows } from "../features/rows";
import type { TableCellLayout } from "../render/DataCell";
import type { TableData } from "../types";
afterEach(cleanup);
const layout: TableCellLayout = {
  prefix: "c-table",
  mode: "fixed",
  direction: "ltr",
  columns: [{ dataIndex: "name" }, { dataIndex: "cost" }],
  operations: [{ name: "selection-checkbox" }, { name: "expand" }],
};
function Fixture({
  data,
  loadMore,
  onRowClick,
  merged = false,
}: {
  data: TableData[];
  loadMore?: TableLoadMore;
  onRowClick?: () => void;
  merged?: boolean;
}) {
  const lazy = useLazyData(data, "key", loadMore);
  const { pageRows } = prepareRows({
    data,
    columns: layout.columns,
    rowKey: "key",
    filters: {},
    lazy: !!loadMore,
    getLazyChildren: lazy.getLazyChildren,
    page: 1,
    pageSize: 10,
    pagination: false,
  });
  const config = { showCheckedAll: true };
  const selection = useRowSelection({
    rows: pageRows,
    page: 1,
    rowSelection: config,
  });
  const expansion = useExpand({ allRowKeys: data.map((r) => r.key!) });
  return (
    <ConfigProvider locale={en}>
      <table>
        <TableBody
          rows={pageRows}
          {...{ layout, selection, expansion, lazy }}
          rowSelection={config}
          headersForSpan={(i, n) =>
            Array.from({ length: n }, (_, j) => "h" + (i + j)).join(" ")
          }
          spanMethod={
            merged
              ? ({ record, columnIndex }) =>
                  record.key === "leaf" && columnIndex === 0
                    ? { colspan: 2 }
                    : undefined
              : undefined
          }
          rowEvents={() => ({ onClick: onRowClick })}
          showEmptyTree
          empty="No entries"
        />
      </table>
    </ConfigProvider>
  );
}
it("combines tree loading with selection, sibling indices and header spans", async () => {
  let done!: (rows?: TableData[]) => void;
  const loader = vi.fn<TableLoadMore>((_, finish) => {
      done = finish;
    }),
    clicked = vi.fn();
  const data = [{ key: "parent", name: "Roadmap" }];
  render(<Fixture data={data} loadMore={loader} onRowClick={clicked} merged />);
  const parent = screen.getByRole("row", { name: /Roadmap/ });
  fireEvent.click(within(parent).getByRole("checkbox"));
  expect(parent.className).toContain("tr-checked");
  fireEvent.click(within(parent).getByRole("button", { name: "Expand row" }));
  expect(loader.mock.calls[0][0]).toBe(data[0]);
  expect(parent.querySelector('[aria-busy="true"]')).toBeTruthy();
  expect(clicked).not.toHaveBeenCalled();
  act(() => done([{ key: "leaf", isLeaf: true, name: "Draft", cost: 7 }]));
  const child = screen.getByRole("row", { name: /Draft/ }),
    cell = within(child).getByRole("cell", {
      name: "Draft",
    }) as HTMLTableCellElement;
  expect(cell.colSpan).toBe(2);
  expect(cell.headers).toBe("h2 h3");
  expect(child.querySelectorAll("td")).toHaveLength(3);
  fireEvent.click(within(parent).getByRole("button", { name: "Collapse row" }));
  expect(screen.queryByText("Draft")).toBeNull();
  expect(clicked).not.toHaveBeenCalled();
});
it("replaces same-key loading rows without publishing old children and handles an empty response", () => {
  const callbacks: ((rows?: TableData[]) => void)[] = [];
  const load: TableLoadMore = (_, done) => {
    callbacks.push(done);
  };
  const { rerender } = render(
    <Fixture data={[{ key: "id", name: "First" }]} loadMore={load} />,
  );
  fireEvent.click(screen.getByRole("button", { name: "Expand row" }));
  rerender(<Fixture data={[{ key: "id", name: "Second" }]} loadMore={load} />);
  fireEvent.click(screen.getByRole("button", { name: "Collapse row" }));
  act(() => callbacks[0]([{ key: "stale", name: "Stale" }]));
  act(() => callbacks[1]([]));
  fireEvent.click(screen.getByRole("button", { name: "Expand row" }));
  expect(screen.queryByText("Stale")).toBeNull();
  expect(screen.getByText("No entries")).toBeTruthy();
});
it("preserves row detail content and spans the full operation and data width", () => {
  render(
    <Fixture
      data={[{ key: "id", name: "Ticket", expand: () => "Delivery notes" }]}
    />,
  );
  fireEvent.click(screen.getByRole("button", { name: "Expand row" }));
  expect(screen.getByText("Delivery notes").closest("td")?.colSpan).toBe(4);
  fireEvent.click(screen.getByRole("button", { name: "Collapse row" }));
  expect(screen.queryByText("Delivery notes")).toBeNull();
});
