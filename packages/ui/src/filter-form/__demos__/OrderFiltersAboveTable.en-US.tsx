import { useState } from "react";
import type { FilterFormField } from "@cedar-design/ui-react/filter-form";
import type { TableColumnData } from "@cedar-design/ui-react/table";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

const orders = [
  { key: "A-101", customer: "Ava Chen" },
  { key: "B-204", customer: "Noah Wu" },
  { key: "C-305", customer: "Mia Liu" },
];
const columns: TableColumnData[] = [
  { dataIndex: "key", title: "Order" },
  { dataIndex: "customer", title: "Customer" },
];
const fields: FilterFormField[] = [{
  field: "keyword", label: "Search orders", component: CInput,
  props: { "aria-label": "Search orders", clearable: true },
}];

export default function OrderFiltersAboveTable() {
  const [filters, setFilters] = useState<Record<string, unknown>>({});
  const term = String(filters.keyword ?? "").trim().toLowerCase();
  const matches = orders.filter(order => [order.key, order.customer].some(text => text.toLowerCase().includes(term)));

  return <CConfigProvider locale={cedarEnUS}><section>
    <CFilterForm fields={fields} value={filters} onValueChange={setFilters} cols={1} collapsible={false} />
    <CTable aria-label="Matching orders" columns={columns} data={matches} pagination={false} />
  </section></CConfigProvider>;
}
