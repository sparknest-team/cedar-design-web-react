import { useState } from "react";

export default function EditableSlides() {
  const [current, setCurrent] = useState(1);
  const [changes, setChanges] = useState(0);
  return (
    <>
      <p>拖动背景切页，输入框保留原生编辑行为。</p>
      <p role="status">当前：{current} · 切换次数：{changes}</p>
      <CCarousel value={current} onValueChange={setCurrent} height={180} draggable touchable keyboard
        onChange={() => setChanges(count => count + 1)}>
        {[1, 2, 3].map(page => (
          <CCarousel.Item key={page}>
            <div style={{ display: "grid", placeItems: "center", height: "100%", background: "#dcfce7", color: "#14532d" }}>
              <label>
                幻灯片 {page} <CInput aria-label={`幻灯片 ${page}`} placeholder="在此输入" />
              </label>
            </div>
          </CCarousel.Item>
        ))}
      </CCarousel>
    </>
  );
}
