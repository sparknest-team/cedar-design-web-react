import { useId, useState } from "react";

export default function GuideIndicators() {
  const id = "guide-markers-" + useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const [line, setLine] = useState(false);
  const [background, setBackground] = useState(true);
  return (
    <CSpace direction="column" block align="stretch" size={12}>
      <CSpace wrap>
        <CCheckbox checked={line} onValueChange={next => setLine(next === true)}>显示轴线</CCheckbox>
        <CCheckbox checked={background} onValueChange={next => setBackground(next === true)}>显示背景</CCheckbox>
      </CSpace>
      <CAnchor showLine={line} showBackground={background} changeHash={false} scrollContainer={"#" + id}
        role="navigation" aria-label="发货章节">
        <CAnchor.Link href={"#" + id + "-arrival"} title="到货" />
        <CAnchor.Link href={"#" + id + "-loading"} title="装车" />
      </CAnchor>
      <div id={id} style={{ height: 120, overflowY: "auto" }}>
        <section id={id + "-arrival"} style={{ minHeight: 150 }}>到货</section>
        <section id={id + "-loading"} style={{ minHeight: 160 }}>装车</section>
      </div>
    </CSpace>
  );
}
