import { cleanup, fireEvent, render, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import Table, { type TableColumnData, type TableProps } from "../index";

afterEach(cleanup);

const data = [{ key: "north", units: 20, depot: "North" }, { key: "south", units: 5, depot: "South" }];
const columns: TableColumnData[] = [
  { title: "Units", dataIndex: "units", width: 120, sortable: { sortDirections: ["ascend", "descend"] } },
  { title: "Depot", dataIndex: "depot" },
];
const renderer: NonNullable<TableProps["renderHeaderCellElement"]> = ({ props, column }) => column.dataIndex === "units"
  ? <th {...props} data-inventory-heading="" aria-label="Inventory units" />
  : null;

it("keeps sort controls, resize handles and data references in customized headers", () => {
  const width = vi.fn();
  const view = render(<Table data={data} columns={columns}
    pagination={false} columnResizable onColumnResize={width} renderHeaderCellElement={renderer} />);
  const heading = view.container.querySelector<HTMLTableCellElement>("th[data-inventory-heading]")!;
  expect(heading.getAttribute("aria-label")).toBe("Inventory units");
  expect(heading.scope).toBe("col");
  fireEvent.keyDown(within(heading).getByRole("button", { name: "Units" }), { key: "Enter" });
  expect(heading.getAttribute("aria-sort")).toBe("ascending");
  expect(view.getAllByRole("cell")[1].textContent).toBe("South");
  expect(view.getAllByRole("cell")[0].getAttribute("headers")).toBe(heading.id);
  vi.spyOn(heading, "getBoundingClientRect").mockReturnValue(DOMRect.fromRect({ width: 120 }));
  fireEvent.keyDown(within(heading).getByRole("separator"), { key: "ArrowRight" });
  expect(width).toHaveBeenLastCalledWith("units", 130);
});

it.each([undefined, 60])("keeps custom names and controls in virtual tables with body height %s", height => {
  const viewFor = (labelledBy?: string) => <>
    <span id="qty-name">Warehouse quantity</span>
    <Table data={data} columns={columns.map(({ title, dataIndex }) => ({ title, dataIndex }))} pagination={false} height={height}
      virtualListProps={{ height: 60, buffer: 0, fixedSize: true, estimatedSize: 30 }}
      summary={() => [{ key: "total", units: 25, depot: "Total" }]}
      renderHeaderCellElement={({ props, column, surface }) => column.dataIndex === "units"
        ? <th {...props} aria-label="Inventory units" aria-labelledby={labelledBy}>
          {props.children}{surface === "header" && <button type="button">Unit help</button>}
        </th> : null} />
  </>;
  const view = render(viewFor());
  function semanticHeaders() {
    return [...view.container.querySelectorAll<HTMLTableCellElement>("td[data-column-key=units]")].map(cell => {
      const header = document.getElementById(cell.headers)!;
      expect(header.closest("table")).toBe(cell.closest("table"));
      return header;
    });
  }
  expect(semanticHeaders().length).toBe(3);
  expect(semanticHeaders().every(header => header.getAttribute("aria-label") === "Inventory units")).toBe(true);
  expect(view.getAllByRole("button", { name: "Unit help" })).toHaveLength(1);
  view.rerender(viewFor("qty-name"));
  expect(semanticHeaders().every(header => header.getAttribute("aria-labelledby") === "qty-name")).toBe(true);
  const hiddenHeaders = semanticHeaders().filter(header => /-(body|summary)$/.test(header.id));
  expect(hiddenHeaders).toHaveLength(height === undefined ? 1 : 3);
  expect(hiddenHeaders.every(header => !header.hasAttribute("aria-label"))).toBe(true);
});
