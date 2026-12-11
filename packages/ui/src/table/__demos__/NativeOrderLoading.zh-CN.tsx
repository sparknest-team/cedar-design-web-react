import { useState } from "react";

const orders = [
  { key: "R01", store: "配送中心", status: "待发货", amount: 120, carrier: "城市快运", reference: "WH-240918-01001" },
  { key: "R02", store: "城西门店", status: "已发货", amount: 45, carrier: "城际物流", reference: "WH-240918-01002" },
  { key: "R03", store: "城南门店", status: "待发货", amount: 82, carrier: "城市快运", reference: "WH-240918-01003" },
];

export default function NativeOrderLoading() {
  const [loading, setLoading] = useState(false);
  return (
    <div>
      <label>
        <input type="checkbox" checked={loading} onChange={event => setLoading(event.target.checked)} />
        显示加载状态
      </label>
      <CTable loading={{ loading }} pagination={false}>
        <thead><tr><th scope="col">订单</th><th scope="col">处理备注</th></tr></thead>
        <tbody>{orders.slice(0, 2).map(order => (
          <tr key={order.key}>
            <th scope="row">{order.key}</th>
            <td><input aria-label={`处理备注 ${order.key}`} defaultValue={order.status} /></td>
          </tr>
        ))}</tbody>
      </CTable>
    </div>
  );
}
