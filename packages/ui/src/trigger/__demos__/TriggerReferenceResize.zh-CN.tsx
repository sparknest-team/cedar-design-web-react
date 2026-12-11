import { useState } from "react";

export default function TriggerReferenceResize() {
  const [wide, setWide] = useState(false);
  const [updates, setUpdates] = useState(0);

  return (
    <CSpace direction="column" size={8}>
      <div>
        <CButton size="sm" variant="outline" onClick={() => setWide((value) => !value)}>
          调整触发元素宽度
        </CButton>
      </div>
      <p style={{ margin: 0 }}><output>触发元素尺寸通知 {updates}</output></p>
      <div style={{ position: "relative", paddingBlockEnd: 64 }}>
        <CTrigger
          open
          trigger="manual"
          popupContainer={false}
          placement="bottom-start"
          autoFitPopupWidth
          onResize={() => setUpdates((count) => count + 1)}
          content="请在西门提货"
        >
          <CButton style={{ width: wide ? 208 : 144 }}>仓库入口</CButton>
        </CTrigger>
      </div>
    </CSpace>
  );
}
