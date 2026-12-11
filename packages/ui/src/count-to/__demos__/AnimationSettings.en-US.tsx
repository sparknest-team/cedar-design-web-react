import { useState } from "react";

export default function AnimationSettings() {
  const [precision, setPrecision] = useState(2);
  const [duration, setDuration] = useState(600);
  const [run, setRun] = useState(0);
  return (
    <section>
      <CRadio.Group aria-label="Precision" value={precision} onChange={value => { if (typeof value === "number") setPrecision(value); }}>
        <CRadio value={0}>0</CRadio>
        <CRadio value={2}>2</CRadio>
      </CRadio.Group>
      <CRadio.Group aria-label="Duration" value={duration} onChange={value => { if (typeof value === "number") setDuration(value); }}>
        <CRadio value={600}>600 ms</CRadio>
        <CRadio value={1500}>1500 ms</CRadio>
      </CRadio.Group>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 24 }}>
        <div><span>Linear</span><CCountTo key={run} to={85.375} autoStart={run>0} precision={precision} duration={duration} /></div>
        <div><span>Ease out</span><CCountTo key={run} to={85.375} autoStart={run>0} precision={precision} duration={duration}
          timingFunction={progress => 1 - (1-progress) ** 3} /></div>
      </div>
      <CButton onClick={() => setRun(value => value + 1)}>Replay both counters</CButton>
    </section>
  );
}
