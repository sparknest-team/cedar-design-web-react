import { useState } from "react";

export default function Position() {
  const [vertical, setVertical] = useState(false);
  const [reverse, setReverse] = useState(false);
  const [contentFirst, setContentFirst] = useState(false);
  const nav = <CTabs.TabsNavs key="navigation" aria-label="配送进度">
    <CTabs.TabNav name="overview" title="概览" />
    <CTabs.TabNav name="tracking" title="物流" />
  </CTabs.TabsNavs>;
  const items = <CTabs.TabsItems key="content">
    <CTabs.TabItem name="overview">订单已确认。</CTabs.TabItem>
    <CTabs.TabItem name="tracking">包裹已从仓库发出。</CTabs.TabItem>
  </CTabs.TabsItems>;
  return (
    <section>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
        <label><input type="checkbox" checked={vertical} onChange={event => setVertical(event.currentTarget.checked)} /> 纵向导航</label>
        <label><input type="checkbox" checked={reverse} onChange={event => setReverse(event.currentTarget.checked)} /> 翻转指示器位置</label>
        <label><input type="checkbox" checked={contentFirst} onChange={event => setContentFirst(event.currentTarget.checked)} /> 正文放在导航前</label>
      </div>
      <CTabs orientation={vertical ? "vertical" : "horizontal"} indicatorPosition={reverse ? "reverse" : "normal"}>
        {contentFirst ? [items, nav] : [nav, items]}
      </CTabs>
    </section>
  );
}
