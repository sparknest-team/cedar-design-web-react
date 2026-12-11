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
  { dataIndex: "id", title: "Order", width: 90 },
  { dataIndex: "store", title: "Store", minWidth: 130 },
  { dataIndex: "reference", title: "Tracking number", minWidth: 180 },
];

export default function AutomaticOrderScroll() {
  return (
    <CConfigProvider locale={cedarEnUS}>
      <div style={{ maxWidth: "100%", width: 450 }}>
        <CTable rowKey="id" data={orders} columns={columns} pagination={false} maxHeight={150} />
      </div>
    </CConfigProvider>
  );
}
