import { useState } from "react";
import { useTableColumnManager } from "@cedar-design/ui-react/table-column-manager";

const columns = [
  { dataIndex: "id", title: "Order number", width: 132, fixed: "left" as const, manager: { required: true } },
  {
    title: "Fulfillment",
    children: [
      { dataIndex: "carrier", title: "Carrier", width: 136 },
      { dataIndex: "status", title: "Status", width: 120 },
    ],
  },
];
const candidates = [
  {
    key: "delivery",
    title: "Delivery",
    children: [
      { dataIndex: "carrier", title: "Carrier" },
      { dataIndex: "status", title: "Status" },
      { dataIndex: "zone", title: "Delivery zone" },
    ],
  },
];
const orders = [
  {
    key: "R42",
    id: "R42",
    carrier: "City Express",
    status: "Ready",
    zone: "East",
  },
];
const storageKey = "cedar-table-column-manager-demo-en-US";

export default function ColumnManagerGrouped() {
  const manager = useTableColumnManager({ defaultColumns: columns, columnDefinitions: candidates });
  const { restore } = manager;
  const [message, setMessage] = useState("");

  async function restoreSaved() {
    try {
      const saved = localStorage.getItem(storageKey);
      if (!saved) {
        setMessage("No saved layout");
        return;
      }
      await restore(JSON.parse(saved));
      setMessage("Layout restored");
    } catch {
      setMessage("Could not restore layout");
    }
  }
  function save() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(manager.state));
      setMessage("Layout saved");
    } catch {
      setMessage("Could not save layout");
    }
  }

  return (
    <CSpace direction="column" size={12}>
      <CSpace wrap size={8}>
        <CButton size="sm" variant="outline" onClick={save}>Save layout</CButton>
        <CButton size="sm" variant="outline" onClick={restoreSaved}>Restore layout</CButton>
        <CButton
          size="sm"
          variant="outline"
          onClick={() => {
            manager.resetToDefault();
            setMessage("Defaults restored");
          }}
        >
          Reset columns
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
          <CButton size="xs" variant="text" onClick={manager.open} aria-label="Manage grouped columns">
            ⚙
          </CButton>
        )}
        renderActions={({ column, dataIndex }) => <manager.HeaderAction column={column} {...manager.columnActions(dataIndex)} />}
      />
      <CTableColumnManager ref={manager.managerRef} {...manager.managerProps} drawerTitle="Manage grouped columns" />
    </CSpace>
  );
}
