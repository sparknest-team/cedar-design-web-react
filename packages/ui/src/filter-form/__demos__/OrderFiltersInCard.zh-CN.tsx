import { useState } from "react";
import type { FilterFormField } from "@cedar-design/ui-react/filter-form";

const statusLabel = {
  open: "处理中",
  closed: "已完成",
} as const;

const fields: FilterFormField[] = [
  {
    field: "status",
    label: "状态",
    component: CSelect,
    props: {
      clearable: true,
      options: [
        { label: "处理中", value: "open" },
        { label: "已完成", value: "closed" },
      ],
    },
  },
];

const orders = [
  { id: "SO-1042", status: "open" },
  { id: "SO-1043", status: "closed" },
  { id: "SO-1044", status: "open" },
] as const;

export default function OrderFiltersInCard() {
  const [filter, setFilter] = useState<Record<string, unknown>>({});
  const [appliedStatus, setAppliedStatus] = useState("");
  const rows = orders.filter((order) => !appliedStatus || order.status === appliedStatus);

  function reset() {
    setFilter({});
    setAppliedStatus("");
  }

  return (
    <>
      <CCard title="筛选订单" variant="outline">
        <CFilterForm
          value={filter}
          onValueChange={setFilter}
          fields={fields}
          collapsible={false}
          actions={
            <>
              <CButton onClick={reset}>重置</CButton>
              <CButton status="primary" onClick={() => setAppliedStatus(String(filter.status ?? ""))}>
                查询
              </CButton>
            </>
          }
        />
      </CCard>
      <ul aria-label="订单">
        {rows.map((order) => (
          <li key={order.id}>
            {order.id} · {statusLabel[order.status]}
          </li>
        ))}
      </ul>
    </>
  );
}
