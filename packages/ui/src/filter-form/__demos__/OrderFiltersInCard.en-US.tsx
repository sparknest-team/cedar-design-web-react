import { useState } from "react";
import type { FilterFormField } from "@cedar-design/ui-react/filter-form";

const statusLabel = {
  open: "Open",
  closed: "Closed",
} as const;

const fields: FilterFormField[] = [
  {
    field: "status",
    label: "Status",
    component: CSelect,
    props: {
      clearable: true,
      options: [
        { label: "Open", value: "open" },
        { label: "Closed", value: "closed" },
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
      <CCard title="Order filters" variant="outline">
        <CFilterForm
          value={filter}
          onValueChange={setFilter}
          fields={fields}
          collapsible={false}
          actions={
            <>
              <CButton onClick={reset}>Reset</CButton>
              <CButton status="primary" onClick={() => setAppliedStatus(String(filter.status ?? ""))}>
                Search
              </CButton>
            </>
          }
        />
      </CCard>
      <ul aria-label="Orders">
        {rows.map((order) => (
          <li key={order.id}>
            {order.id} · {statusLabel[order.status]}
          </li>
        ))}
      </ul>
    </>
  );
}
