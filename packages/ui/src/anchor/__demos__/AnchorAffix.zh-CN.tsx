import { useId, useState } from "react";

export default function StickyGuide() {
  const id = "sticky-guide-" + useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const [scroller, setScroller] = useState<HTMLDivElement | null>(null);
  const [offset, setOffset] = useState(12);
  return (
    <CSpace direction="column" block align="stretch" size={12}>
      <CSpace align="center">
        <span>固钉距离</span>
        <CRadioGroup
          variant="enclosed"
          size="sm"
          aria-label="固钉距离"
          value={offset}
          options={[{ label: "12 px", value: 12 }, { label: "30 px", value: 30 }]}
          onValueChange={next => { if (typeof next === "number") setOffset(next); }}
        />
      </CSpace>
      <div ref={setScroller} style={{ height: 200, overflowY: "auto" }}>
        <p style={{ minHeight: 72 }}>向下滚动查看固钉。</p>
        <CAffix cssMode offsetTop={offset} style={{ background: "var(--c-sys-color-surface-default, white)" }}>
          <CAnchor role="navigation" aria-label="固钉目录" scrollContainer={scroller ?? undefined} changeHash={false} boundary={110}>
            <CAnchor.Link href={"#" + id + "-packing"} title="包装流程" />
            <CAnchor.Link href={"#" + id + "-dispatch"} title="发货流程" />
          </CAnchor>
        </CAffix>
        <section id={id + "-packing"} style={{ minHeight: 190 }}>包装流程</section>
        <section id={id + "-dispatch"} style={{ minHeight: 240 }}>发货流程</section>
      </div>
    </CSpace>
  );
}
