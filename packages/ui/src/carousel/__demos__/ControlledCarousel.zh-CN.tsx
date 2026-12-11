import { useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";

const stops = ["出发", "到站", "返程"];

export default function ControlledCarousel() {
  const [accept, setAccept] = useState(true);
  const [current, setCurrent] = useState(1);
  const [proposal, setProposal] = useState(1);

  function propose(next: number) {
    setProposal(next);
    if (accept) setCurrent(next);
  }

  return (
    <CConfigProvider locale={cedarZhCN}>
      <section aria-label="受控切换">
        <CCheckbox checked={accept} onChange={value => setAccept(value === true)}>接受切换请求</CCheckbox>
        <p role="status">当前页 {current} · 请求页 {proposal}</p>
        <CCarousel aria-label="受控行程" value={current} onValueChange={propose} keyboard draggable loop={false} height={140}
          previousButtonAriaLabel="上一站" nextButtonAriaLabel="下一站">
          {stops.map(stop => <CCarousel.Item key={stop}>
            <div style={{ height: "100%", display: "grid", placeItems: "center", background: "Canvas", color: "CanvasText" }}>{stop}</div>
          </CCarousel.Item>)}
        </CCarousel>
      </section>
    </CConfigProvider>
  );
}
