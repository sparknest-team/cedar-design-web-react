import { useId, useState } from "react";
import type { TableColumnData } from "@cedar-design/ui-react/table";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

const records = Array.from({ length: 24 }, (_, index) => ({
  id: String(index + 1), destination: "Depot" + " " + (index + 1),
  tracking: "WH-" + (5130 + index), cartons: 2 + (index % 6),
}));
const columns: TableColumnData[] = [
  { dataIndex: "id", title: "Order", width: 90, fixed: "left" },
  { dataIndex: "destination", title: "Destination", width: 180 },
  { dataIndex: "tracking", title: "Tracking number", width: 180 },
  { dataIndex: "cartons", title: "Cartons", width: 100 },
];

export default function ExternalPager() {
  const id = useId() + "-pager";
  const [target, setTarget] = useState<"inline" | "element" | "selector">("inline");
  const [element, setElement] = useState<HTMLDivElement | null>(null);
  const container = target === "element" ? (element ?? undefined)
    : target === "selector" ? '[id="' + id + '"]' : undefined;

  return (
    <CConfigProvider locale={cedarEnUS}>
      <label>{"Pagination destination"}{" "}
        <select value={target} onChange={event => {
          const value = event.currentTarget.value;
          if (value === "inline" || value === "element" || value === "selector") setTarget(value);
        }}>
          <option value="inline">{"Inside the table"}</option>
          <option value="element">{"External element"}</option>
          <option value="selector">{"External selector"}</option>
        </select>
      </label>
      <div tabIndex={0} role="region" aria-label={"Scrollable dispatch records"}
        style={{ width: 440, maxWidth: "100%", maxHeight: 320, overflow: "auto" }}>
        <CTable rowKey="id" data={records} columns={columns} stickyHeader={0} stickyPagination={0}
          pagination={{ defaultPageSize: 6, container }}
          paginationLeft={<label>{"Page note"}{" "}<input style={{ width: 86 }} placeholder={"Add note"} /></label>} />
        <div ref={setElement} data-pagination-host="element" style={{ display: "contents" }} />
        <div id={id} data-pagination-host="selector" style={{ display: "contents" }} />
      </div>
    </CConfigProvider>
  );
}
