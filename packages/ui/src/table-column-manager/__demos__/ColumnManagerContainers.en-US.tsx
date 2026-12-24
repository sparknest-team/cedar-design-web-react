import { useRef, useState } from "react";
import {
  stateFromColumns,
  type ColumnDefinitions,
  type ColumnManagerItem,
  type ColumnManagerResult,
  type TableColumnManagerInstance,
} from "@cedar-design/ui-react/table-column-manager";

type TableColumn = ColumnManagerResult["columns"][number];

const columnDefinitions: ColumnDefinitions = [
  {
    title: "Basic information",
    key: "basic",
    children: [
      { dataIndex: "name", title: "Name", required: true, tip: "Required columns" },
      { dataIndex: "salary", title: "Salary" },
      { dataIndex: "email", title: "Email" },
    ],
  },
  {
    title: "Additional information",
    key: "extra",
    children: [
      { dataIndex: "address", title: "Address" },
      { dataIndex: "department", title: "Department" },
      { dataIndex: "action", title: "Action" },
    ],
  },
];

const data = [
  {
    key: "1",
    name: "Alex Zhang",
    salary: "25,000",
    email: "alex@example.com",
    address: "Zhichun Road, Beijing",
    department: "Product engineering",
    action: "View",
  },
  {
    key: "2",
    name: "Sam Lee",
    salary: "22,000",
    email: "sam@example.com",
    address: "Zhangjiang Road, Shanghai",
    department: "Quality assurance",
    action: "View",
  },
];

export default function ColumnManagerContainers() {
  const [visible, setVisible] = useState(false);
  const [container, setContainer] = useState<"drawer" | "dialog">("drawer");
  const dialogManagerRef = useRef<TableColumnManagerInstance>(null);

  const [columns, setColumns] = useState<TableColumn[]>([
    { dataIndex: "name", title: "Name", width: 120, fixed: "left" },
    { dataIndex: "salary", title: "Salary", width: 100 },
    { dataIndex: "address", title: "Address" },
  ]);
  const [items, setItems] = useState<ColumnManagerItem[]>(() => stateFromColumns(columns, columnDefinitions).items);

  const openAs = (type: "drawer" | "dialog") => {
    setItems(stateFromColumns(columns, columnDefinitions).items);
    setContainer(type);
    setVisible(true);
  };

  const handleConfirm = (result: ColumnManagerResult) => {
    setColumns(result.columns);
    setVisible(false);
  };

  return (
    <CSpace direction="column" size="md">
      <CAlert status="info" showIcon={false}>
        <code>CTableColumnManager</code> contains a drawer. For a dialog, pass <code>inline</code> to place the inline
        panel in a custom container.
      </CAlert>

      <CSpace wrap size={8} justify="flex-end">
        <CButton variant="outline" onClick={() => openAs("drawer")}>
          Column management drawer
        </CButton>
        <CButton variant="outline" onClick={() => openAs("dialog")}>
          Dialog column management
        </CButton>
      </CSpace>

      <CTable columns={columns} data={data} pagination={false} size="xs" />

      {container === "drawer" ? (
        <CTableColumnManager
          open={visible}
          onOpenChange={setVisible}
          value={items}
          onValueChange={setItems}
          columns={columns}
          options={columnDefinitions}
          drawerTitle="Manage columns"
          onConfirm={handleConfirm}
        />
      ) : (
        <CDialog
          open={visible}
          onOpenChange={setVisible}
          title="Manage columns"
          width={720}
          flush
          unmountOnClose
          onConfirm={() => {
            const result = dialogManagerRef.current?.getResult();
            if (result) setColumns(result.columns);
          }}
        >
          <div style={{ height: 480 }}>
            <CTableColumnManager
              ref={dialogManagerRef}
              inline
              value={items}
              onValueChange={setItems}
              columns={columns}
              options={columnDefinitions}
            />
          </div>
        </CDialog>
      )}
    </CSpace>
  );
}
