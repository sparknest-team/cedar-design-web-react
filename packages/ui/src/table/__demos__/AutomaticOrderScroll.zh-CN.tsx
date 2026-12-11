import type { TableColumnData } from "@cedar-design/ui-react/table";

const orders = [
  { id: "A01", store: "城北门店", reference: "WH-240918-01001", status: "已发货", amount: 120 },
  { id: "A02", store: "城南门店", reference: "WH-240918-01002", status: "待发货", amount: 86 },
  { id: "A03", store: "城东门店", reference: "WH-240918-01003", status: "已发货", amount: 240 },
  { id: "A04", store: "城西门店", reference: "WH-240918-01004", status: "待发货", amount: 48 },
  { id: "A05", store: "中心门店", reference: "WH-240918-01005", status: "已发货", amount: 175 },
];

const columns: TableColumnData[] = [
  { dataIndex: "id", title: "订单", width: 90 },
  { dataIndex: "store", title: "门店", minWidth: 130 },
  { dataIndex: "reference", title: "运单号", minWidth: 180 },
];

export default function AutomaticOrderScroll() {
  return (
    <div style={{ maxWidth: "100%", width: 450 }}>
      <CTable rowKey="id" data={orders} columns={columns} pagination={false} maxHeight={150} />
    </div>
  );
}
