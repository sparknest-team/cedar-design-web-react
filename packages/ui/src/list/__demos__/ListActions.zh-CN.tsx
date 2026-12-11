import { useState } from "react";

const orders = [
  { id: "015", label: "办公用品" },
  { id: "029", label: "纸质手册" },
];

export default function ListActions() {
  const [pickedUp, setPickedUp] = useState("");

  return (
    <CList header="领取订单" footer={
      <output aria-live="polite">
        {pickedUp ? "已领取" + " " + pickedUp : "请选择要领取的订单"}
      </output>
    }>
      {orders.map(order => (
        <CListItem key={order.id} prefix={order.id} suffix={
          <button type="button" onClick={() => setPickedUp(order.id)}>领取 {order.id}</button>
        }>
          <strong>{order.label}</strong>
        </CListItem>
      ))}
    </CList>
  );
}
