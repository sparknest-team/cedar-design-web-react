import { useState } from "react";

const orders = [
  { id: "015", label: "Desk supplies" },
  { id: "029", label: "Printed manuals" },
];

export default function ListActions() {
  const [pickedUp, setPickedUp] = useState("");

  return (
    <CList header="Pickup orders" footer={
      <output aria-live="polite">
        {pickedUp ? "Picked up" + " " + pickedUp : "Choose an order to pick up"}
      </output>
    }>
      {orders.map(order => (
        <CListItem key={order.id} prefix={order.id} suffix={
          <button type="button" onClick={() => setPickedUp(order.id)}>Pick up {order.id}</button>
        }>
          <strong>{order.label}</strong>
        </CListItem>
      ))}
    </CList>
  );
}
