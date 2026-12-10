import type { TableData } from "@cedar-design/ui-react/table";
import { useRef, useState } from "react";
const columns = [
  {
    title: "Information",
    children: [
      {
        title: "Name",
        dataIndex: "name",
        width: 140,
        minWidth: 140,
        fixed: "left" as const,
      },
      { title: "Amount", dataIndex: "amount", width: 220, minWidth: 220 },
    ],
  },
  { title: "Note", dataIndex: "note", width: 240, minWidth: 240 },
];
const original = Array.from({ length: 100 }, (_, index) => ({
  key: String(index),
  name: `Cedar ${index}`,
  amount: index,
  note: "Note" + " " + index,
}));
const sectionStyle = { width: 360, maxWidth: "100%", minWidth: 0 };
export default function ComposeOrderTables() {
  const host = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"fixed" | "auto">("fixed"),
    [direction, setDirection] = useState<"ltr" | "rtl">(),
    [page, setPage] = useState(1),
    [changed, setChanged] = useState(false);
  const data = changed
    ? [{ key: "changed", name: "Updated row", amount: 7, note: "Note" }]
    : original;
  const summary = ({ data: rows }: { data: TableData[] }) => [
    {
      key: "total",
      name: "Total",
      amount: rows.reduce((n, row) => n + Number(row.amount), 0),
      note: "Note",
    },
  ];
  function toggleDirection() {
    const current =
      direction ??
      (host.current ? getComputedStyle(host.current).direction : "ltr");
    setDirection(current === "rtl" ? "ltr" : "rtl");
  }
  return (
    <div ref={host} style={{ display: "grid", gap: 16 }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        <button
          type="button"
          data-table-action="layout"
          onClick={() => setMode(mode === "fixed" ? "auto" : "fixed")}
        >
          {"Toggle column layout"}
        </button>
        <button
          type="button"
          data-table-action="page"
          onClick={() => setPage(page === 1 ? 2 : 1)}
        >
          {"Toggle current page"}
        </button>
        <button
          type="button"
          data-table-action="direction"
          onClick={toggleDirection}
        >
          {"Toggle reading direction"}
        </button>
        <button
          type="button"
          data-table-action="data"
          onClick={() => setChanged(!changed)}
        >
          {"Replace data"}
        </button>
      </div>
      <section data-table-case="core" style={sectionStyle}>
        <h4>{"Lightweight table"}</h4>
        <CTableCore
          columns={columns}
          data={data}
          height={180}
          tableLayout={mode}
          dir={direction}
          aria-label={"Lightweight table"}
        />
      </section>
      <section data-table-case="paged" style={sectionStyle}>
        <h4>{"Current-page summary"}</h4>
        <CTable
          columns={columns}
          data={data}
          summary={summary}
          height={180}
          dir={direction}
          stickyPagination={false}
          pagination={{ modelValue: page, pageSize: 5, responsive: false }}
          onPageChange={setPage}
        />
      </section>
      <section data-table-case="virtual" style={sectionStyle}>
        <h4>{"Virtual rows and summary"}</h4>
        <CTable
          columns={columns}
          data={data}
          summary={summary}
          dir={direction}
          pagination={false}
          virtualListProps={{ height: 180, estimatedSize: 35, buffer: 0 }}
        />
      </section>
    </div>
  );
}
