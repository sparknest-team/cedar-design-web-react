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
        <CCheckbox checked={vertical} onValueChange={checked => setVertical(checked === true)}>纵向导航</CCheckbox>
        <CCheckbox checked={reverse} onValueChange={checked => setReverse(checked === true)}>翻转指示器位置</CCheckbox>
        <CCheckbox checked={contentFirst} onValueChange={checked => setContentFirst(checked === true)}>正文放在导航前</CCheckbox>
      </div>
      <CTabs orientation={vertical ? "vertical" : "horizontal"} indicatorPosition={reverse ? "reverse" : "normal"}>
        {contentFirst ? [items, nav] : [nav, items]}
      </CTabs>
    </section>
  );
}
