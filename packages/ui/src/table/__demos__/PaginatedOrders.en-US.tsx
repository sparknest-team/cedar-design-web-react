import type { TableColumnData } from "@cedar-design/ui-react/table";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

const orders = [
  { id: "A01", store: "North store", reference: "WH-240918-01001", status: "Shipped", amount: 120 },
  { id: "A02", store: "South store", reference: "WH-240918-01002", status: "Pending", amount: 86 },
  { id: "A03", store: "East store", reference: "WH-240918-01003", status: "Shipped", amount: 240 },
  { id: "A04", store: "West store", reference: "WH-240918-01004", status: "Pending", amount: 48 },
  { id: "A05", store: "Central store", reference: "WH-240918-01005", status: "Shipped", amount: 175 },
];

const columns: TableColumnData[] = [
  { dataIndex: "id", title: "Order" },
  { dataIndex: "store", title: "Store" },
  { dataIndex: "amount", title: "Amount", sortable: { sortDirections: ["ascend", "descend"] } },
];

export default function PaginatedOrders() {
  return (
    <CConfigProvider locale={cedarEnUS}>
      <CTable rowKey="id" data={orders} columns={columns} pagination={{ defaultPageSize: 2 }} />
    </CConfigProvider>
  );
}
