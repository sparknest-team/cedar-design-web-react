import { useId, useState } from "react";

export default function OffsetDeliveryTargets() {
  const id = "offset-guide-" + useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const [offset, setOffset] = useState(24);
  return (
    <CSpace direction="column" block align="stretch" size={12}>
      <CSpace align="center">
        <span>顶部偏移</span>
        <CRadioGroup
          variant="enclosed"
          size="sm"
          aria-label="顶部偏移"
          value={offset}
          options={[{ label: "24 px", value: 24 }, { label: "52 px", value: 52 }]}
          onValueChange={next => { if (typeof next === "number") setOffset(next); }}
        />
      </CSpace>
      <CAnchor role="navigation" aria-label="偏移目录" boundary={offset} scrollContainer={"#" + id} changeHash={false}>
        <CAnchor.Link href={"#" + id + "-ready"} title="取件通知" />
      </CAnchor>
      <div id={id} style={{ height: 160, overflowY: "auto" }}>
        <p style={{ minHeight: 200 }}>取件准备</p>
        <section id={id + "-ready"} style={{ minHeight: 250 }}>取件通知</section>
      </div>
    </CSpace>
  );
}
