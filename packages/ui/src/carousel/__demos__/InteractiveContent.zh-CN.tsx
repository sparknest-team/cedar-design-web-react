import { useState } from "react";

export default function InteractiveContent() {
  const [current, setCurrent] = useState(0);
  const [changes, setChanges] = useState(0);

  return (
    <>
      <p>拖动背景切换，输入框保留原生编辑。</p>
      <p role="status">当前索引: {current} · 切换次数: {changes}</p>
      <CCarousel
        value={current}
        className="carousel-interactive-demo"
        height="180px"
        draggable
        touchable
        keyboard
        onChange={(next) => {
          setCurrent(next);
          setChanges(count => count + 1);
        }}
      >
        {[1, 2, 3].map(item => (
          <CCarousel.Item key={item}>
            <div style={{ display: "grid", placeItems: "center", height: "100%", background: "#dcfce7", color: "#14532d" }}>
              <label>
                幻灯片 {item}{" "}
                <CInput
                  aria-label={`幻灯片${item}`}
                  placeholder="在此输入"
                  style={{ maxWidth: 150 }}
                />
              </label>
            </div>
          </CCarousel.Item>
        ))}
      </CCarousel>
    </>
  );
}
