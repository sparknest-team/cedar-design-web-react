import { useState } from "react";
import type { FilterFormField } from "@cedar-design/ui-react/filter-form";
import type { TableColumnData } from "@cedar-design/ui-react/table";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

const options = [
  { label: "Pending", value: "pending" },
  { label: "Shipped", value: "shipped" },
];
const orders = [
  { key: "A-101", status: "pending" },
  { key: "B-204", status: "shipped" },
  { key: "C-305", status: "pending" },
];
const columns: TableColumnData[] = [
  { dataIndex: "key", title: "Order" },
  { dataIndex: "status", title: "Order status", render: ({ record }) => options.find(option => option.value === record.status)?.label },
];
const fields: FilterFormField[] = [{
  field: "status", label: "Order status", component: CSelect,
  props: { "aria-label": "Order status", placeholder: "All statuses", options, clearable: true },
}];

export default function OrderFiltersInCard() {
  const [draft, setDraft] = useState<Record<string, unknown>>({});
  const [status, setStatus] = useState<unknown>();
  const matches = status ? orders.filter(order => order.status === status) : orders;

  function reset() {
    setDraft({});
    setStatus(undefined);
  }

  return <CConfigProvider locale={cedarEnUS}><section>
    <CCard variant="outline" title="Order filters">
      <CFilterForm fields={fields} value={draft} onValueChange={setDraft} cols={2} collapsible={false}
        actions={<>
          <button type="button" onClick={reset}>Reset</button>
          <button type="button" onClick={() => setStatus(draft.status)}>Search</button>
        </>} />
    </CCard>
    <CTable aria-label="Matching orders" columns={columns} data={matches} pagination={false} />
  </section></CConfigProvider>;
}
