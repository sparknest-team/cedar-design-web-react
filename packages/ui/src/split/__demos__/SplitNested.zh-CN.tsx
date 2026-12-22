import { useState } from "react";

export default function NestedEditor() {
  const [disabled, setDisabled] = useState(false);
  return <section>
    <CCheckbox checked={disabled} onValueChange={checked => setDisabled(checked === true)}>
      固定内部面板
    </CCheckbox>
    <CSplit ariaLabel="调整导航宽度" defaultSize="30%" min="60px" max="55%"
      style={{ height: 224, border: "1px solid currentColor" }}
      first={<nav aria-label="章节">第 2 章</nav>}
      second={
        <CSplit orientation="vertical" disabled={disabled} defaultSize="45%" min="48px" max="72%"
          ariaLabel="调整草稿高度" style={{ height: "100%" }}
          resizeTriggerIcon={<span aria-hidden="true">↕</span>}
          first={<div style={{ display: "grid", gap: 4 }}><span>编辑草稿</span><CInput size="sm" aria-label="编辑草稿" defaultValue="发货备注" /></div>}
          second={<article>预览区域</article>} />
      } />
  </section>;
}
