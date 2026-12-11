import { useState } from "react";

export default function Position() {
  const [vertical, setVertical] = useState(false);
  const [reverse, setReverse] = useState(false);
  const [contentFirst, setContentFirst] = useState(false);
  const nav = <CTabs.TabsNavs key="navigation" aria-label="Delivery progress">
    <CTabs.TabNav name="overview" title="Overview" />
    <CTabs.TabNav name="tracking" title="Tracking" />
  </CTabs.TabsNavs>;
  const items = <CTabs.TabsItems key="content">
    <CTabs.TabItem name="overview">The order is confirmed.</CTabs.TabItem>
    <CTabs.TabItem name="tracking">The parcel has left the warehouse.</CTabs.TabItem>
  </CTabs.TabsItems>;
  return (
    <section>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
        <label><input type="checkbox" checked={vertical} onChange={event => setVertical(event.currentTarget.checked)} /> Vertical navigation</label>
        <label><input type="checkbox" checked={reverse} onChange={event => setReverse(event.currentTarget.checked)} /> Reverse indicator position</label>
        <label><input type="checkbox" checked={contentFirst} onChange={event => setContentFirst(event.currentTarget.checked)} /> Place content before navigation</label>
      </div>
      <CTabs orientation={vertical ? "vertical" : "horizontal"} indicatorPosition={reverse ? "reverse" : "normal"}>
        {contentFirst ? [items, nav] : [nav, items]}
      </CTabs>
    </section>
  );
}
