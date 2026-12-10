import { useRef, useState } from "react";
import {
  stateFromColumns,
  type ColumnDefinitions,
  type TableColumnManagerInstance,
  type ColumnManagerItem,
} from "@cedar-design/ui-react/table-column-manager";
import type { TableColumnData } from "@cedar-design/ui-react/table";

const initialColumns: TableColumnData[] = [
  { dataIndex: "name", title: "Name", width: 120 },
  { dataIndex: "salary", title: "Salary", width: 100 },
  { dataIndex: "address", title: "Address", width: 180 },
];
const definitions: ColumnDefinitions = [
  {
    title: "Basic",
    key: "basic",
    children: [
      { dataIndex: "name", title: "Name", required: true },
      { dataIndex: "salary", title: "Salary" },
      { dataIndex: "email", title: "Email" },
      { dataIndex: "address", title: "Address" },
    ],
  },
];
const data = [
  { name: "Jane", salary: 23000, address: "London", email: "jane@example.com" },
  {
    name: "Alisa",
    salary: 25000,
    address: "Paris",
    email: "alisa@example.com",
  },
];

export default function ManageOrderColumns() {
  const [columns, setColumns] = useState(initialColumns);
  const [items, setItems] = useState<ColumnManagerItem[]>([]);
  const [open, setOpen] = useState(false);
  const manager = useRef<TableColumnManagerInstance>(null);
  function editColumns() {
    setItems(stateFromColumns(columns, definitions).items);
    setOpen(true);
  }
  function confirm() {
    const result = manager.current?.getResult();
    if (result) setColumns(result.columns);
    setOpen(false);
  }
  return (
    <>
      <CSpace wrap justify="flex-end" style={{ marginBottom: 8 }}>
        <CLink onClick={editColumns}>Manage columns</CLink>
      </CSpace>
      <CTable
        columns={columns}
        data={data}
        rowKey="name"
        pagination={false}
        size="xs"
      />
      <CDrawer
        open={open}
        onOpenChange={setOpen}
        onConfirm={confirm}
        title="Manage columns"
        width={720}
        unmountOnClose
      >
        <div style={{ height: "calc(100vh - 120px)" }}>
          <CTableColumnManager
            inline
            ref={manager}
            value={items}
            onValueChange={setItems}
            columns={columns}
            options={definitions}
          />
        </div>
      </CDrawer>
    </>
  );
}
