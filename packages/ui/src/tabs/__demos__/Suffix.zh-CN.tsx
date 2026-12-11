import { useState } from "react";

export default function Suffix() {
  const [bookmarked, setBookmarked] = useState(false);
  return (
    <CTabs>
      <CTabs.TabsNavs aria-label="配送进度"
        suffix={<button type="button" aria-pressed={bookmarked} onClick={() => setBookmarked(value => !value)}> 收藏运单 </button>}>
        <CTabs.TabNav name="overview" title="概览" />
        <CTabs.TabNav name="tracking" title="物流" />
      </CTabs.TabsNavs>
      <CTabs.TabsItems>
        <CTabs.TabItem name="overview">订单已确认。</CTabs.TabItem>
        <CTabs.TabItem name="tracking">包裹已从仓库发出。</CTabs.TabItem>
      </CTabs.TabsItems>
    </CTabs>
  );
}
