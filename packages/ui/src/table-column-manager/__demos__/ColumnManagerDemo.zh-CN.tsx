import { useTableColumnManager } from "@cedar-design/ui-react/table-column-manager";

const columns = [
  { dataIndex: "order", title: "订单号", width: 108, fixed: "left" as const, manager: { required: true } },
  {
    dataIndex: "status",
    title: "状态",
    width: 112,
    render: ({ record }: { record: Record<string, unknown> }) => <strong>{String(record.status)}</strong>,
  },
  { dataIndex: "items", title: "件数", width: 100, fixed: "right" as const },
];
const definitions = [{ dataIndex: "carrier", title: "承运商" }];
const orders = [{ key: "R42", order: "R42", status: "待发货", carrier: "城市速递", items: 4 }];

export default function OrderColumns() {
  const manager = useTableColumnManager({ defaultColumns: columns, columnDefinitions: definitions });
  return (
    <CSpace direction="column" size={12}>
      <div>
        <CButton onClick={manager.open}>管理订单列</CButton>
      </div>
      <CTable
        data={orders}
        columns={manager.columns}
        pagination={false}
        columnResizable
        onColumnResize={manager.handleColumnResize}
        renderActions={({ column, dataIndex }) => <manager.HeaderAction column={column} {...manager.columnActions(dataIndex)} />}
      />
      <CTableColumnManager ref={manager.managerRef} {...manager.managerProps} drawerTitle="管理订单列" />
    </CSpace>
  );
}
