import { useState } from "react";

export default function Trigger() {
  const [hover, setHover] = useState(false);
  return (
    <section>
      <label><input type="checkbox" checked={hover} onChange={event => setHover(event.currentTarget.checked)} /> Switch on mouse hover</label>
      <CTabs tabListAriaLabel="Delivery progress" trigger={hover ? "hover" : "click"}>
        <CTabs.TabPane name="overview" title="Overview">The order is confirmed.</CTabs.TabPane>
        <CTabs.TabPane name="tracking" title="Tracking">The parcel has left the warehouse.</CTabs.TabPane>
      </CTabs>
    </section>
  );
}
