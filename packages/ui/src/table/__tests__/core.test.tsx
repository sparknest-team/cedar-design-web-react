import { createRef } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, expect, it, vi } from "vitest";
import TableCore, {
  type TableCoreColumn,
  type TableCoreInstance,
} from "../core";
const columns: TableCoreColumn[] = [
  {
    title: "Person",
    children: [
      { dataIndex: "name", title: "Name", width: 100, fixed: "left" },
      { dataIndex: "age", title: "Age", minWidth: 80 },
    ],
  },
  { dataIndex: "status", title: "Status", fixed: "right" },
];
const data = [{ key: "x", name: "Ada", age: 20, status: "active" }];
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});
it("associates grouped headers and preserves the original row for cell and row clicks", () => {
  const cell = vi.fn(),
    row = vi.fn();
  render(
    <TableCore
      columns={columns}
      data={data}
      onCellClick={cell}
      onRowClick={row}
    />,
  );
  const td = screen.getByText("Ada").closest("td")!;
  expect(
    td.headers.split(" ").map((id) => document.getElementById(id)?.textContent),
  ).toEqual(["Person", "Name"]);
  fireEvent.click(td);
  expect(cell.mock.calls[0][0]).toBe(data[0]);
  expect(row.mock.calls[0][0]).toBe(data[0]);
  expect(td.style.left).toBe("0px");
});
it("uses renderer precedence and updates empty, busy and header content", () => {
  const cols = [
    {
      title: "Name",
      dataIndex: "name",
      slotName: "custom",
      render: () => "column callback",
    },
  ];
  const { rerender } = render(
    <TableCore
      columns={cols}
      data={data}
      loading
      renderCell={() => "global callback"}
      footer="Footer"
    />,
  );
  expect(
    screen.getByText("global callback").closest('[aria-busy="true"]'),
  ).toBeTruthy();
  rerender(
    <TableCore
      columns={cols}
      data={data}
      showHeader={false}
      cellSlots={{ custom: () => "named" }}
    />,
  );
  expect(screen.getByText("column callback").closest("td")?.headers).toBe("");
  rerender(
    <TableCore
      columns={cols}
      data={[]}
      empty="No matches"
      aria-label="Accounts"
    />,
  );
  expect(
    screen
      .getByRole("region", { name: "Accounts" })
      .contains(screen.getByText("No matches")),
  ).toBe(true);
});
it("measures auto widths, switches to fixed allocation, and aligns sticky header rows", () => {
  vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockReturnValue(500);
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(
    function (this: HTMLElement) {
      return new DOMRect(
        0,
        0,
        this.dataset.columnKey === "name" ? 170 : 80,
        25,
      );
    },
  );
  const cols: TableCoreColumn[] = [
    {
      title: "Group",
      children: [
        { dataIndex: "name", width: 100, fixed: "left" },
        { dataIndex: "age", minWidth: 80, fixed: "left" },
      ],
    },
  ];
  const { rerender, container } = render(
    <TableCore columns={cols} data={data} tableLayout="auto" />,
  );
  expect(screen.getByText("20").closest("td")?.style.left).toBe("170px");
  expect(
    container.querySelector<HTMLElement>('th[data-column-key="age"]')?.style
      .top,
  ).toBe("25px");
  rerender(<TableCore columns={cols} data={data} />);
  expect([...container.querySelectorAll("col")].map((c) => c.width)).toEqual([
    "100",
    "400",
  ]);
  expect(screen.getByText("20").closest("td")?.style.left).toBe("100px");
});
it("uses physical frozen sides and logical keyboard scrolling in RTL; ignores child key events", () => {
  const ref = createRef<TableCoreInstance>();
  render(
    <TableCore
      ref={ref}
      dir="rtl"
      columns={columns}
      data={data}
      footer="Notes"
    />,
  );
  const region = screen.getByRole("region");
  Object.defineProperties(region, {
    clientWidth: { value: 200 },
    scrollWidth: { value: 800 },
  });
  expect(
    [...region.querySelectorAll("td")].map((td) => td.dataset.columnKey),
  ).toEqual(["status", "age", "name"]);
  fireEvent.keyDown(region, { key: "End" });
  expect(region.scrollLeft).toBe(-600);
  fireEvent.keyDown(screen.getByText("Ada"), { key: "Home" });
  expect(region.scrollLeft).toBe(-600);
  fireEvent.keyDown(region, { key: "ArrowRight" });
  expect(region.scrollLeft).toBe(-560);
  ref.current?.scrollTo({ left: -12, top: 6 });
  expect(region.scrollLeft).toBe(-12);
});
it("generates independent ID references on the server", () => {
  const html = renderToString(
    <>
      <TableCore columns={columns} data={data} />
      <TableCore columns={columns} data={data} />
    </>,
  );
  const ids = Array.from(html.matchAll(/\bid="([^"]+)"/g), (m) => m[1]);
  expect(ids.length).toBeGreaterThan(4);
  expect(new Set(ids).size).toBe(ids.length);
});
