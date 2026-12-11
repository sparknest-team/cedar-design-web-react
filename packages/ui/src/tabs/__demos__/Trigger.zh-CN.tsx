import { useState } from "react";

export default function Trigger() {
  const [hover, setHover] = useState(false);
  return (
    <section>
      <label><input type="checkbox" checked={hover} onChange={event => setHover(event.currentTarget.checked)} /> 鼠标悬停切换</label>
      <CTabs tabListAriaLabel="配送进度" trigger={hover ? "hover" : "click"}>
        <CTabs.TabPane name="overview" title="概览">订单已确认。</CTabs.TabPane>
        <CTabs.TabPane name="tracking" title="物流">包裹已从仓库发出。</CTabs.TabPane>
      </CTabs>
    </section>
  );
}
