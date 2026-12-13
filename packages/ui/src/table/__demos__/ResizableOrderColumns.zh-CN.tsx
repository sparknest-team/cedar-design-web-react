import { useState } from "react";
import type { TableColumnData } from "@cedar-design/ui-react/table";
const data = [
  {
    key: "1",
    priority: "P0",
    name: "充电设备巡检",
    owner: "Alex",
    status: "进行中",
  },
  {
    key: "2",
    priority: "P1",
    name: "较长的巡检任务名称，用于观察 auto 布局如何根据内容分配宽度",
    owner: "Lee",
    status: "已完成",
  },
];
const flat: TableColumnData[] = [
  {
    title: "优先级",
    dataIndex: "priority",
    width: 100,
    fixed: "left",
  },
  { title: "任务", dataIndex: "name", minWidth: 200 },
  { title: "负责人", dataIndex: "owner", minWidth: 120 },
  {
    title: "状态",
    dataIndex: "status",
    width: 100,
    fixed: "right",
  },
];

export default function ResizableOrderColumns() {
  const [layout, setLayout] = useState<"fixed" | "auto">("fixed");
  const [fit, setFit] = useState(true);
  const [grouped, setGrouped] = useState(false);
  const [resizable, setResizable] = useState(false);
  const [narrow, setNarrow] = useState(false);
  const columns = grouped
    ? [
        { title: "任务信息", children: flat.slice(0, 2) },
        { title: "人员与状态", children: flat.slice(2) },
      ]
    : flat;
  return (
    <div style={{ width: 760, maxWidth: "100%" }}>
      <CSpace wrap>
        <CRadioGroup
          variant="enclosed"
          aria-label="table-layout"
          value={layout}
          onValueChange={(v) => setLayout(v === "auto" ? "auto" : "fixed")}
        >
          <CRadio value="fixed">fixed</CRadio>
          <CRadio value="auto">auto</CRadio>
        </CRadioGroup>
        <CCheckbox checked={fit} onValueChange={(v) => setFit(v === true)}>
          fit：剩余空间优先给弹性列
        </CCheckbox>
        <CCheckbox
          checked={grouped}
          onValueChange={(v) => setGrouped(v === true)}
        >
          分组表头
        </CCheckbox>
        <CCheckbox
          checked={resizable}
          onValueChange={(v) => setResizable(v === true)}
        >
          拖拽调宽
        </CCheckbox>
        <CCheckbox
          checked={narrow}
          onValueChange={(v) => setNarrow(v === true)}
        >
          窄容器
        </CCheckbox>
      </CSpace>
      <p style={{ margin: "12px 0" }}>
        fixed 使用计算列宽；auto 允许内容影响列宽。拖拽调宽仅 fixed 可用。关闭
        fit 后仍铺满容器，但剩余空间改为所有普通数据列按比例分摊。
      </p>
      {resizable && (
        <p role="status" style={{ margin: "12px 0" }}>
          {layout === "fixed"
            ? "拖动列边界可调整列宽。"
            : "auto 模式下不显示拖拽把手。"}
        </p>
      )}
      <CTable
        columns={columns}
        data={data}
        pagination={false}
        style={{ width: narrow ? "420px" : "100%" }}
        tableLayout={layout}
        fit={fit}
        columnResizable={resizable}
        bordered={{ cell: true }}
      />
    </div>
  );
}
