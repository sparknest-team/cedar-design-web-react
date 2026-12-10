import { useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";

export default function CardRippleClick() {
  const [views, setViews] = useState(0);
  return (
    <CConfigProvider locale={cedarZhCN}>
      <div>
        <CCard ripple hoverable role="button" tabIndex={0} aria-label="记录一次查看"
          title="查看运输状态"
          onClick={() => setViews(total => total + 1)}
          onKeyDown={event => {
            if (event.target === event.currentTarget && (event.key === "Enter" || event.key === " ")) {
              event.preventDefault();
              event.currentTarget.click();
            }
          }}>
          点击卡片或用键盘激活。
        </CCard>
        <output aria-live="polite">查看次数 {views}</output>
      </div>
    </CConfigProvider>
  );
}
