import { useState } from "react";
import type { FilterFormField } from "@cedar-design/ui-react/filter-form";
import type { TableColumnData } from "@cedar-design/ui-react/table";

const orders = [
  { key: "SO-1042", customer: "Lin Chen" },
  { key: "SO-1043", customer: "Maya Patel" },
  { key: "SO-1044", customer: "Alex Kim" },
];

const columns: TableColumnData[] = [
  { title: "Order", dataIndex: "key" },
  { title: "Customer", dataIndex: "customer" },
];

const fields: FilterFormField[] = [
  {
    field: "keyword",
    label: "Order number or customer",
    component: CInput,
    props: { clearable: true },
  },
];

export default function OrderFiltersAboveTable() {
  const [filter, setFilter] = useState<Record<string, unknown>>({});
  const keyword = String(filter.keyword ?? "").trim().toLowerCase();
  const rows = orders.filter(({ key, customer }) =>
    [key, customer].some((value) => value.toLowerCase().includes(keyword)),
  );

  return (
    <div style={{ display: "grid", gap: "var(--c-sys-space-5)" }}>
      <CFilterForm value={filter} onValueChange={setFilter} fields={fields} collapsible={false} />
      <CTable columns={columns} data={rows} pagination={false} />
    </div>
  );
}
