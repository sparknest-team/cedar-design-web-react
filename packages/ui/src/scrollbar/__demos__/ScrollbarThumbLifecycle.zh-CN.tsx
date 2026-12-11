import { useState } from "react";

export default function ScrollbarThumbLifecycle() {
  const [active, setActive] = useState(true);
  const [mounted, setMounted] = useState(true);
  const [scrolls, setScrolls] = useState(0);
  return (
    <div>
      <CButton onClick={() => setActive((value) => !value)}>停用与激活</CButton>
      <CButton onClick={() => setMounted((value) => !value)}>卸载与挂载</CButton>
      <CButton onMouseEnter={() => setActive(false)}>拖动时移入停用</CButton>
      <p>
        滚动通知：{scrolls}
        。拖动滑块后松开鼠标、打开右键菜单或让窗口失焦，再移动鼠标观察位置。重新激活后，需要再次按下才能拖动。
      </p>
      {mounted && active && (
        <CScrollbar
          onScroll={() => setScrolls((value) => value + 1)}
          style={{ height: 160, width: 260, overflow: "auto" }}
        >
          <div style={{ height: 800, width: 700 }}>拖动横向或纵向滑块</div>
        </CScrollbar>
      )}
    </div>
  );
}
