import { useTableColumnManager } from "@cedar-design/ui-react/table-column-manager";

const columns = [
  { dataIndex: "order", title: "Order number", width: 120, fixed: "left" as const, manager: { required: true } },
  {
    dataIndex: "status",
    title: "Status",
    width: 112,
    render: ({ record }: { record: Record<string, unknown> }) => <strong>{String(record.status)}</strong>,
  },
  { dataIndex: "items", title: "Items", width: 100, fixed: "right" as const },
];
const definitions = [{ dataIndex: "carrier", title: "Carrier" }];
const orders = [{ key: "R42", order: "R42", status: "Ready", carrier: "City Express", items: 4 }];

export default function OrderColumns() {
  const manager = useTableColumnManager({ defaultColumns: columns, columnDefinitions: definitions });
  return (
    <CSpace direction="column" size={12}>
      <div>
        <CButton onClick={manager.open}>Manage order columns</CButton>
      </div>
      <CTable
        data={orders}
        columns={manager.columns}
        pagination={false}
        columnResizable
        onColumnResize={manager.handleColumnResize}
        renderActions={({ column, dataIndex }) => <manager.HeaderAction column={column} {...manager.columnActions(dataIndex)} />}
      />
      <CTableColumnManager ref={manager.managerRef} {...manager.managerProps} drawerTitle="Manage order columns" />
    </CSpace>
  );
}
