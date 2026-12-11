import { useId, useState } from "react";

export default function SwitchGuideContainer() {
  const id = "switch-guide-" + useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const [second, setSecond] = useState(false);
  const [active, setActive] = useState("");
  const first = id + "-first", last = id + "-second";
  return (
    <CSpace direction="column" block align="stretch" size={12}>
      <CCheckbox checked={second} onValueChange={next => setSecond(next === true)}>改用第二个滚动容器</CCheckbox>
      <CAnchor changeHash={false} scrollContainer={"#" + (second ? last : first)}
        onChange={href => setActive(href.endsWith("first-end") ? "第一段" : "第二段")}>
        <CAnchor.Link href={"#" + first + "-end"} title="第一段" />
        <CAnchor.Link href={"#" + last + "-end"} title="第二段" />
      </CAnchor>
      {[first, last].map((key, index) => <div key={key} id={key} data-scroll-panel={index + 1}
        style={{ height: 115, overflowY: "auto", border: "1px solid currentColor" }}>
        <p style={{ minHeight: 220 }}>待定位容器 {index + 1}</p>
        <section id={key + "-end"} style={{ minHeight: 130 }}>目标位置 {index + 1}</section>
      </div>)}
      <output>{active}</output>
    </CSpace>
  );
}
