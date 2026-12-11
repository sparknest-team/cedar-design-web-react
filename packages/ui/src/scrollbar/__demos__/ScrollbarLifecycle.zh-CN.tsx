import { Activity, useState, useRef } from "react";
import type { ScrollbarInstance } from "@cedar-design/ui-react/scrollbar";

export default function ScrollbarLifecycle() {
  const [active, setActive] = useState(true);
  const [mounted, setMounted] = useState(true);
  const live = useRef<ScrollbarInstance>(null);
  const saved = useRef<ScrollbarInstance>(null);
  return (
    <div>
      <CButton
        onClick={() => {
          saved.current = live.current;
        }}
      >
        保留句柄
      </CButton>
      <CButton onClick={() => setActive((value) => !value)}>停用与激活</CButton>
      <CButton onClick={() => setMounted((value) => !value)}>卸载与挂载</CButton>
      <CButton onClick={() => saved.current?.scrollTo(100, 100)}>调用保留滚动</CButton>
      <CButton onClick={() => live.current?.scrollTo(0, 0)}>回到原点</CButton>
      <p>保留句柄后停用或卸载滚动区域，再调用已保存的句柄。重新激活后尝试滚动，并将两个坐标复位到零。</p>
      {mounted && (
        <Activity mode={active ? "visible" : "hidden"}>
          <CScrollbar ref={live} style={{ height: 160, width: 260, overflow: "auto" }}>
            <div style={{ height: 800, width: 700 }}>可滚动内容</div>
          </CScrollbar>
        </Activity>
      )}
    </div>
  );
}
