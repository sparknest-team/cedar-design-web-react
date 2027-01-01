import { useState } from "react";

export default function Controlled() {
  const [current, setCurrent] = useState(0);
  const [accept, setAccept] = useState(true);
  const [proposal, setProposal] = useState(0);

  function update(index: number) {
    setProposal(index);
    if (accept) setCurrent(index);
  }

  return (
    <>
      <CCheckbox checked={accept} onChange={v => setAccept(v === true)}>接受切换</CCheckbox>
      <p>当前索引：{current} · 请求索引：{proposal}</p>
      <CCarousel
        value={current}
        height="180px"
        keyboard
        draggable
        onChange={update}
      >
        {[1, 2, 3, 4].map(item => (
          <CCarousel.Item key={item}>
            <div style={{ display: "grid", placeItems: "center", height: "100%", background: "#dbeafe", color: "#1e3a8a" }}>
              幻灯片 {item}
            </div>
          </CCarousel.Item>
        ))}
      </CCarousel>
    </>
  );
}
