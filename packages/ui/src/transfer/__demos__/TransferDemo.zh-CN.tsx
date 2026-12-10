import { type ComponentRef, useCallback, useRef, useState } from "react";

type TargetSelection = { value: string | number; label?: string }[] | null;

const reports = [
  { value: "sales", label: "销售", tip: "每周更新门店销售额。" },
  { value: "stock", label: "库存" },
  { value: "returns", label: "退货" },
];

const subscriptions = Array.from({ length: 300 }, (_, index) => ({
  value: index + 1,
  label: `报表 ${index + 1}`,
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
          刷新可选报表
        </CButton>
        <output>报表清单请求次数 · {loads}</output>
      </CSpace>
      <CTransfer
        ref={transfer}
        data={loadReports}
        value={scheduled}
        onChange={setScheduled}
        showSearch
        targetOperation="menu"
        targetDraggable
        sourceTitle="可选报表"
        targetTitle="已排期报表"
        clearText="清空"
      />
      <CTransfer
        data={subscriptions}
        editMode="click"
        aria-label="编辑订阅报表"
        placeholder="编辑订阅报表"
        emptyText="编辑订阅报表"
        sourceTitle="可订阅报表"
        targetTitle="已订阅报表"
        showSearch
        virtualScroll
        targetDraggable
        clearable
      />
    </CSpace>
  );
}
