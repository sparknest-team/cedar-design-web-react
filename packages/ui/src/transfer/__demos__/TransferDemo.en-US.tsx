import { type ComponentRef, useCallback, useRef, useState } from "react";

type TargetSelection = { value: string | number; label?: string }[] | null;

const reports = [
  { value: "sales", label: "Sales", tip: "Store sales are updated weekly." },
  { value: "stock", label: "Inventory" },
  { value: "returns", label: "Returns" },
];

const subscriptions = Array.from({ length: 300 }, (_, index) => ({
  value: index + 1,
  label: `Report ${index + 1}`,
}));

export default function ReportSchedule() {
  const [scheduled, setScheduled] = useState<TargetSelection>([{ value: "sales" }]);
  const transfer = useRef<ComponentRef<typeof CTransfer>>(null);
  const [loads, setLoads] = useState(0);
  const loadReports = useCallback((query: string) => {
    setLoads((count) => count + 1);
    return reports.filter((report) => report.label.toLowerCase().includes(query.toLowerCase()));
  }, []);
  return (
    <CSpace direction="column" size={12}>
      <CSpace align="center">
        <CButton size="sm" variant="outline" onClick={() => void transfer.current?.refresh()}>
          Refresh available reports
        </CButton>
        <output>Report list requests · {loads}</output>
      </CSpace>
      <CTransfer
        ref={transfer}
        data={loadReports}
        value={scheduled}
        onChange={setScheduled}
        showSearch
        targetOperation="menu"
        targetDraggable
        sourceTitle="Available reports"
        targetTitle="Scheduled reports"
        clearText="Clear"
      />
      <CTransfer
        data={subscriptions}
        editMode="click"
        aria-label="Edit report subscriptions"
        placeholder="Edit report subscriptions"
        emptyText="Edit report subscriptions"
        sourceTitle="Available subscriptions"
        targetTitle="Subscribed reports"
        showSearch
        virtualScroll
        targetDraggable
        clearable
      />
    </CSpace>
  );
}
