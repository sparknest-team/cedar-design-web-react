import { useState } from "react";

export default function MultiSlides() {
  const [current, setCurrent] = useState(1);
  const [proposal, setProposal] = useState(1);
  const [changes, setChanges] = useState(0);
  const [accept, setAccept] = useState(true);
  const [loop, setLoop] = useState(true);

  function update(value: number) {
    setProposal(value);
    if (accept) setCurrent(value);
  }

  return (
    <section className="multi-slides-demo">
      <CCheckbox checked={accept} onValueChange={v => setAccept(v === true)}>Accept changes</CCheckbox>
      <CCheckbox checked={loop} onValueChange={v => setLoop(v === true)}>Loop</CCheckbox>
      <p role="status">
        Current: {current} · Proposal: {proposal} · Changes: {changes}
      </p>
      <CCarousel
        slidesPerView={2.5}
        spaceBetween={10}
        style={{ width: 600, height: 200 }}
        value={current}
        loop={loop}
        draggable
        keyboard
        onValueChange={update}
        onChange={() => setChanges(count => count + 1)}
      >
        {[1, 2, 3, 4, 5, 6].map(i => (
          <CCarousel.Item key={i}>
            <div
              style={{
                width: "100%",
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "#4a90d9",
                color: "#fff",
                fontSize: 24,
                fontWeight: "bold",
              }}
            >
              {i}
            </div>
          </CCarousel.Item>
        ))}
      </CCarousel>
    </section>
  );
}
