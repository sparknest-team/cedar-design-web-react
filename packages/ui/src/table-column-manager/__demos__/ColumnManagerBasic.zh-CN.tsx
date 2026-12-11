import { useTableColumnManager } from "@cedar-design/ui-react/table-column-manager";

const columns = [
  { dataIndex: "id", title: "订单编号", manager: { required: true } },
  { dataIndex: "status", title: "状态" },
];
const candidates = [{ dataIndex: "carrier", title: "承运商" }];
const orders = [{ key: "R42", id: "R42", status: "待发货", carrier: "城市快递" }];

export default function ColumnManagerBasic() {
  const manager = useTableColumnManager({ defaultColumns: columns, columnDefinitions: candidates });

  return (
    <CSpace direction="column" size={12}>
      <div>
        <CButton onClick={manager.open}>选择表格列</CButton>
      </div>
      <CTable data={orders} columns={manager.columns} pagination={false} />
      <CTableColumnManager ref={manager.managerRef} {...manager.managerProps} drawerTitle="选择表格列" />
    </CSpace>
  );
}
