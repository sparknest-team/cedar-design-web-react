import { useState } from "react";

export default function MultipleSlides() {
  const [current, setCurrent] = useState(1);
  const [proposal, setProposal] = useState(1);
  const [accept, setAccept] = useState(true);
  const [loop, setLoop] = useState(true);
  const [changes, setChanges] = useState(0);

  function update(page: number) {
    setProposal(page);
    if (accept) setCurrent(page);
  }
  return (
    <section>
      <CCheckbox checked={accept} onChange={value => setAccept(value === true)}>Accept changes</CCheckbox>
      <CCheckbox checked={loop} onChange={value => setLoop(value === true)}>Loop</CCheckbox>
      <p role="status">Current: {current} · Proposal: {proposal} · Changes: {changes}</p>
      <CCarousel aria-label="Multiple slides per view" value={current} onValueChange={update} draggable keyboard
        slidesPerView={2.5} spaceBetween={10} loop={loop} onChange={() => setChanges(count => count + 1)} style={{ width: 600, height: 200 }}>
        {[1, 2, 3, 4, 5, 6].map(page => (
          <CCarousel.Item key={page}>
            <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center",
              background: "#4a90d9", color: "#fff", fontSize: 24, fontWeight: "bold" }}>{page}</div>
          </CCarousel.Item>
        ))}
      </CCarousel>
    </section>
  );
}
