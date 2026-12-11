import { useEffect, useRef, useState } from "react";
const scrollStyle = {
  flex: 1,
  minWidth: 0,
  height: 240,
  overflow: "auto",
  border: "1px solid #ddd",
  borderRadius: 8,
};
export default function BackTopContent() {
  const first = useRef<HTMLDivElement>(null);
  const [clicks, setClicks] = useState(0);
  useEffect(() => {
    const el = first.current;
    if (el) {
      el.scrollTop = 240;
      el.dispatchEvent(new Event("scroll"));
    }
  }, []);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <p style={{ margin: 0 }}>Scroll inside the panel. After 120px shows the button. Click count: {clicks}</p>
      <div style={{ position: "relative", display: "flex", gap: 12 }}>
        <div ref={first} style={scrollStyle}>
          {Array.from({ length: 30 }, (_, i) => (
            <p key={i} style={{ padding: "8px 12px", margin: 0 }}>
              A · Scroll content {i + 1}
            </p>
          ))}
        </div>
        <CBackTop
          targetContainer={() => first.current}
          popupContainer={false}
          visibleHeight={120}
          right={16}
          bottom={16}
          aria-label="Back to top"
          onClick={() => setClicks((n) => n + 1)}
        >
          TOP
        </CBackTop>
      </div>
    </div>
  );
}
