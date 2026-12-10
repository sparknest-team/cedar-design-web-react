import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { SummaryRows } from "../features/summary/SummaryRows";
import type { TableCellLayout } from "../render/DataCell";
import { buildHeaderAssociations } from "../header-association";
afterEach(cleanup);
const layout: TableCellLayout = {
  prefix: "c-table",
  direction: "ltr",
  mode: "fixed",
  operations: [{ name: "select", fixed: true, width: 40 }],
  columns: [
    {
      dataIndex: "title",
      summaryCellClass: (record) => ({ total: record.kind === "total" }),
    },
    {
      dataIndex: "value",
      fixed: "right",
      summaryCellStyle: () => ({ fontWeight: 700 }),
    },
  ],
};
const raw = { kind: "total", title: "Grand total", value: 8 },
  rows = [{ raw, key: "total" }];
it("renders merged footer cells with associated header IDs, custom summary content and bubbling events", () => {
  const cell = vi.fn(),
    row = vi.fn();
  const ids = ["selection", "title", "value"];
  const headers = buildHeaderAssociations([ids.map((id) => ({ id }))]);
  const { container } = render(
    <table>
      <thead>
        <tr>
          {ids.map((id) => (
            <th key={id} id={id}>
              {id}
            </th>
          ))}
        </tr>
      </thead>
      <SummaryRows
        layout={layout}
        rows={rows}
        headersForSpan={(start, width) =>
          headers.headersForSpan(start, width).join(" ")
        }
        spanMethod={({ columnIndex }) =>
          columnIndex === 1 ? { colspan: 2 } : undefined
        }
        renderCell={({ record }) => <strong>{record.title}</strong>}
        cellEvents={(record, column) => ({
          onClick: () => cell(record, column),
        })}
        onRowClick={row}
      />
    </table>,
  );
  const tds = container.querySelectorAll<HTMLTableCellElement>("tfoot td");
  expect(tds).toHaveLength(2);
  expect(tds[0].textContent).toBe("");
  expect(tds[1].headers).toBe("title value");
  expect(tds[1].colSpan).toBe(2);
  expect(tds[1].classList.contains("total")).toBe(true);
  fireEvent.click(screen.getByText("Grand total"));
  expect(cell).toHaveBeenCalledWith(raw, layout.columns[0]);
  expect(row.mock.calls[0][0]).toBe(raw);
});
it("orders frozen cells physically in RTL and removes the footer when there are no summaries", () => {
  const props = {
    layout: { ...layout, direction: "rtl" as const },
    headersForSpan: (i: number) => String(i),
  };
  const { container, rerender } = render(
    <table>
      <SummaryRows {...props} rows={rows} />
    </table>,
  );
  const cells = [
    ...container.querySelectorAll<HTMLTableCellElement>("tfoot td"),
  ];
  expect(cells.map((c) => c.textContent)).toEqual(["8", "Grand total", ""]);
  expect(cells.map((c) => c.headers)).toEqual(["2", "1", "0"]);
  expect(cells[0].style.fontWeight).toBe("700");
  rerender(
    <table>
      <SummaryRows {...props} rows={[]} />
    </table>,
  );
  expect(container.querySelector("tfoot")).toBeNull();
});
