import { useState } from "react";
import type { FilterFormField } from "@cedar-design/ui-react/filter-form";
import type { TableColumnData } from "@cedar-design/ui-react/table";


const orders = [
  { key: "A-101", customer: "陈晓" },
  { key: "B-204", customer: "吴宁" },
  { key: "C-305", customer: "刘雨" },
];
const columns: TableColumnData[] = [
  { dataIndex: "key", title: "订单" },
  { dataIndex: "customer", title: "客户" },
];
const fields: FilterFormField[] = [{
  field: "keyword", label: "搜索订单", component: CInput,
  props: { "aria-label": "搜索订单", clearable: true },
}];

export default function OrderFiltersAboveTable() {
  const [filters, setFilters] = useState<Record<string, unknown>>({});
  const term = String(filters.keyword ?? "").trim().toLowerCase();
  const matches = orders.filter(order => [order.key, order.customer].some(text => text.toLowerCase().includes(term)));

  return <section>
    <CFilterForm fields={fields} value={filters} onValueChange={setFilters} cols={1} collapsible={false} />
    <CTable aria-label="匹配订单" columns={columns} data={matches} pagination={false} />
  </section>;
}
