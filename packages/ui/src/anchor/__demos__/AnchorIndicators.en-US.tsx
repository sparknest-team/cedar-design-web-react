import { useId, useState } from "react";

export default function GuideIndicators() {
  const id = "guide-markers-" + useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const [line, setLine] = useState(false);
  const [background, setBackground] = useState(true);
  return (
    <CSpace direction="column" block align="stretch" size={12}>
      <CSpace wrap>
        <CCheckbox checked={line} onValueChange={next => setLine(next === true)}>Show line</CCheckbox>
        <CCheckbox checked={background} onValueChange={next => setBackground(next === true)}>Show background</CCheckbox>
      </CSpace>
      <CAnchor showLine={line} showBackground={background} changeHash={false} scrollContainer={"#" + id}
        role="navigation" aria-label="Shipping sections">
        <CAnchor.Link href={"#" + id + "-arrival"} title="Arrival" />
        <CAnchor.Link href={"#" + id + "-loading"} title="Loading" />
      </CAnchor>
      <div id={id} style={{ height: 120, overflowY: "auto" }}>
        <section id={id + "-arrival"} style={{ minHeight: 150 }}>Arrival</section>
        <section id={id + "-loading"} style={{ minHeight: 160 }}>Loading</section>
      </div>
    </CSpace>
  );
}
