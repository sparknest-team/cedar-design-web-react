import { useState } from "react";
import { useTableColumnManager } from "@cedar-design/ui-react/table-column-manager";

const columns = [
  { dataIndex: "id", title: "订单编号", width: 116, fixed: "left" as const, manager: { required: true } },
  {
    title: "履约",
    children: [
      { dataIndex: "carrier", title: "承运商", width: 136 },
      { dataIndex: "status", title: "状态", width: 120 },
    ],
  },
];
const candidates = [
  {
    key: "delivery",
    title: "配送信息",
    children: [
      { dataIndex: "carrier", title: "承运商" },
      { dataIndex: "status", title: "状态" },
      { dataIndex: "zone", title: "配送区域" },
    ],
  },
];
const orders = [
  {
    key: "R42",
    id: "R42",
    carrier: "城市快递",
    status: "待发货",
    zone: "东区",
  },
];
const storageKey = "cedar-table-column-manager-demo-zh-CN";

export default function ColumnManagerGrouped() {
  const manager = useTableColumnManager({ defaultColumns: columns, columnDefinitions: candidates });
  const { restore } = manager;
  const [message, setMessage] = useState("");

  async function restoreSaved() {
    try {
      const saved = localStorage.getItem(storageKey);
      if (!saved) {
        setMessage("没有已保存的布局");
        return;
      }
      await restore(JSON.parse(saved));
      setMessage("已恢复列布局");
    } catch {
      setMessage("无法恢复列布局");
    }
  }
  function save() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(manager.state));
      setMessage("已保存列布局");
    } catch {
      setMessage("无法保存列布局");
    }
  }

  return (
    <CSpace direction="column" size={12}>
      <CSpace wrap size={8}>
        <CButton size="sm" variant="outline" onClick={save}>保存列布局</CButton>
        <CButton size="sm" variant="outline" onClick={restoreSaved}>恢复列布局</CButton>
        <CButton
          size="sm"
          variant="outline"
          onClick={() => {
            manager.resetToDefault();
            setMessage("已恢复默认列");
          }}
        >
          重置列
        </CButton>
      </CSpace>
      <output aria-live="polite">{message}</output>
      <CTable
        data={orders}
        columns={manager.columns}
        extraColumn={{ fixed: "right", width: 48 }}
        pagination={false}
        columnResizable
        onColumnResize={manager.handleColumnResize}
        renderExtraHeader={() => (
          <CButton size="xs" variant="text" onClick={manager.open} aria-label="管理分组列">
            ⚙
          </CButton>
        )}
        renderActions={({ column, dataIndex }) => <manager.HeaderAction column={column} {...manager.columnActions(dataIndex)} />}
      />
      <CTableColumnManager ref={manager.managerRef} {...manager.managerProps} drawerTitle="管理分组列" />
    </CSpace>
  );
}
