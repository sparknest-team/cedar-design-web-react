import { useTableColumnManager } from "@cedar-design/ui-react/table-column-manager";

const columns = [
  { dataIndex: "id", title: "Order number", manager: { required: true } },
  { dataIndex: "status", title: "Status" },
];
const candidates = [{ dataIndex: "carrier", title: "Carrier" }];
const orders = [{ key: "R42", id: "R42", status: "Ready", carrier: "City Express" }];

export default function ColumnManagerBasic() {
  const manager = useTableColumnManager({ defaultColumns: columns, columnDefinitions: candidates });

  return (
    <CSpace direction="column" size={12}>
      <div>
        <CButton onClick={manager.open}>Choose columns</CButton>
      </div>
      <CTable data={orders} columns={manager.columns} pagination={false} />
      <CTableColumnManager ref={manager.managerRef} {...manager.managerProps} drawerTitle="Choose columns" />
    </CSpace>
  );
}
