import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

const stops = ["Departure", "Arrival", "Return"];

export default function ControlledCarousel() {
  const [accept, setAccept] = useState(true);
  const [current, setCurrent] = useState(1);
  const [proposal, setProposal] = useState(1);

  function propose(next: number) {
    setProposal(next);
    if (accept) setCurrent(next);
  }

  return (
    <CConfigProvider locale={cedarEnUS}>
      <section aria-label="Controlled navigation">
        <CCheckbox checked={accept} onChange={value => setAccept(value === true)}>Accept navigation requests</CCheckbox>
        <p role="status">Current {current} · Requested {proposal}</p>
        <CCarousel aria-label="Controlled itinerary" value={current} onValueChange={propose} keyboard draggable loop={false} height={140}
          previousButtonAriaLabel="Previous stop" nextButtonAriaLabel="Next stop">
          {stops.map(stop => <CCarousel.Item key={stop}>
            <div style={{ height: "100%", display: "grid", placeItems: "center", background: "Canvas", color: "CanvasText" }}>{stop}</div>
          </CCarousel.Item>)}
        </CCarousel>
      </section>
    </CConfigProvider>
  );
}
