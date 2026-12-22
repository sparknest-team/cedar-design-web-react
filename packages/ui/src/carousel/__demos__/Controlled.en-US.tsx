import { useState } from "react";

export default function Controlled() {
  const [current, setCurrent] = useState(1);
  const [accept, setAccept] = useState(true);
  const [proposal, setProposal] = useState(1);

  function update(value: number) {
    setProposal(value);
    if (accept) setCurrent(value);
  }

  return (
    <>
      <CCheckbox checked={accept} onValueChange={v => setAccept(v === true)}>Accept changes</CCheckbox>
      <p>Current: {current} · Proposal: {proposal}</p>
      <CCarousel
        value={current}
        height="180px"
        keyboard
        draggable
        onValueChange={update}
      >
        {[1, 2, 3, 4].map(item => (
          <CCarousel.Item key={item}>
            <div style={{ display: "grid", placeItems: "center", height: "100%", background: "#dbeafe", color: "#1e3a8a" }}>
              Slide {item}
            </div>
          </CCarousel.Item>
        ))}
      </CCarousel>
    </>
  );
}
