import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

const orders = [
  { key: "R01", store: "Main depot", status: "Pending", amount: 120, carrier: "City Express", reference: "WH-240918-01001" },
  { key: "R02", store: "West store", status: "Shipped", amount: 45, carrier: "Intercity Freight", reference: "WH-240918-01002" },
  { key: "R03", store: "South store", status: "Pending", amount: 82, carrier: "City Express", reference: "WH-240918-01003" },
];

export default function NativeOrderLoading() {
  const [loading, setLoading] = useState(false);
  return (
    <CConfigProvider locale={cedarEnUS}>
      <div>
        <label>
          <input type="checkbox" checked={loading} onChange={event => setLoading(event.target.checked)} />
          Show loading state
        </label>
        <CTable loading={{ loading }} pagination={false}>
          <thead><tr><th scope="col">Order</th><th scope="col">Processing note</th></tr></thead>
          <tbody>{orders.slice(0, 2).map(order => (
            <tr key={order.key}>
              <th scope="row">{order.key}</th>
              <td><input aria-label={`Processing note ${order.key}`} defaultValue={order.status} /></td>
            </tr>
          ))}</tbody>
        </CTable>
      </div>
    </CConfigProvider>
  );
}
