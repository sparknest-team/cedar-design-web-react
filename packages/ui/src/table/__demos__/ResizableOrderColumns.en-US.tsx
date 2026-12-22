import { useState } from "react";
import type { TableColumnData } from "@cedar-design/ui-react/table";
const data = [
  {
    key: "1",
    priority: "P0",
    name: "Inspect charging equipment",
    owner: "Alex",
    status: "Active",
  },
  {
    key: "2",
    priority: "P1",
    name: "Compare a longer task name and observe how auto layout changes column widths",
    owner: "Lee",
    status: "Done",
  },
];
const flat: TableColumnData[] = [
  {
    title: "Priority",
    dataIndex: "priority",
    width: 100,
    fixed: "left",
  },
  { title: "Task", dataIndex: "name", minWidth: 200 },
  { title: "Owner", dataIndex: "owner", minWidth: 120 },
  {
    title: "Status",
    dataIndex: "status",
    width: 100,
    fixed: "right",
  },
];

export default function ResizableOrderColumns() {
  const [layout, setLayout] = useState<"fixed" | "auto">("fixed");
  const [fit, setFit] = useState(true);
  const [grouped, setGrouped] = useState(false);
  const [resizable, setResizable] = useState(false);
  const [narrow, setNarrow] = useState(false);
  const columns = grouped
    ? [
        { title: "Task information", children: flat.slice(0, 2) },
        { title: "People and status", children: flat.slice(2) },
      ]
    : flat;
  return (
    <div style={{ width: 760, maxWidth: "100%" }}>
      <CSpace wrap>
        <CRadioGroup
          variant="enclosed"
          aria-label="table-layout"
          value={layout}
          onValueChange={(v) => setLayout(v === "auto" ? "auto" : "fixed")}
        >
          <CRadio value="fixed">fixed</CRadio>
          <CRadio value="auto">auto</CRadio>
        </CRadioGroup>
        <CCheckbox checked={fit} onValueChange={(v) => setFit(v === true)}>
          fit: Distribute space to flexible columns
        </CCheckbox>
        <CCheckbox
          checked={grouped}
          onValueChange={(v) => setGrouped(v === true)}
        >
          Grouped headers
        </CCheckbox>
        <CCheckbox
          checked={resizable}
          onValueChange={(v) => setResizable(v === true)}
        >
          Resize columns
        </CCheckbox>
        <CCheckbox
          checked={narrow}
          onValueChange={(v) => setNarrow(v === true)}
        >
          Narrow container
        </CCheckbox>
      </CSpace>
      <p style={{ margin: "12px 0" }}>
        fixed uses computed column widths; auto lets cell content affect widths.
        Resizing is available only in fixed mode. Turning fit off still fills
        the container, but distributes space across all data columns.
      </p>
      {resizable && (
        <p role="status" style={{ margin: "12px 0" }}>
          {layout === "fixed"
            ? "Drag a column boundary to resize it."
            : "auto mode hides resize handles."}
        </p>
      )}
      <CTable
        columns={columns}
        data={data}
        pagination={false}
        style={{ width: narrow ? "420px" : "100%" }}
        tableLayout={layout}
        fit={fit}
        columnResizable={resizable}
        bordered={{ cell: true }}
      />
    </div>
  );
}
