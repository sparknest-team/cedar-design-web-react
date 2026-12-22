import { useState } from "react";
import type { FilterFormField } from "@cedar-design/ui-react/filter-form";
import type { TableColumnData } from "@cedar-design/ui-react/table";


const options = [
  { label: "待发货", value: "pending" },
  { label: "已发货", value: "shipped" },
];
const orders = [
  { key: "A-101", status: "pending" },
  { key: "B-204", status: "shipped" },
  { key: "C-305", status: "pending" },
];
const columns: TableColumnData[] = [
  { dataIndex: "key", title: "订单" },
  { dataIndex: "status", title: "订单状态", render: ({ record }) => options.find(option => option.value === record.status)?.label },
];
const fields: FilterFormField[] = [{
  field: "status", label: "订单状态", component: CSelect,
  props: { "aria-label": "订单状态", placeholder: "全部状态", options, clearable: true },
}];

export default function OrderFiltersInCard() {
  const [draft, setDraft] = useState<Record<string, unknown>>({});
  const [status, setStatus] = useState<unknown>();
  const matches = status ? orders.filter(order => order.status === status) : orders;

  function reset() {
    setDraft({});
    setStatus(undefined);
  }

  return <section>
    <CCard variant="outline" title="筛选订单">
      <CFilterForm fields={fields} value={draft} onValueChange={setDraft} cols={2} collapsible={false}
        actions={<CSpace size={8}>
          <CButton size="sm" variant="outline" onClick={reset}>重置</CButton>
          <CButton size="sm" status="primary" onClick={() => setStatus(draft.status)}>查询</CButton>
        </CSpace>} />
    </CCard>
    <CTable aria-label="匹配订单" columns={columns} data={matches} pagination={false} />
  </section>;
}
