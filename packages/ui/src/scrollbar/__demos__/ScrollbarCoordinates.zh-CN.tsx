import { useRef, useState } from "react";
import type { ScrollbarInstance } from "@cedar-design/ui-react/scrollbar";

export default function ManifestCoordinates() {
  const ref = useRef<ScrollbarInstance>(null);
  const [rtl, setRtl] = useState(false);
  const [position, setPosition] = useState({ left: 0, top: 0 });

  function report(node: HTMLDivElement) {
    setPosition({ left: Math.round(node.scrollLeft), top: Math.round(node.scrollTop) });
  }

  return <div>
    <label><input type="checkbox" checked={rtl} onChange={event => {
      ref.current?.scrollTo(0, 0);
      setRtl(event.target.checked);
    }} /> RTL</label>
    <button type="button" onClick={() => ref.current?.scrollTo({ left: rtl ? -120 : 120, top: 80 })}>
      跳到坐标
    </button>
    <button type="button" onClick={() => ref.current?.scrollTo(0, 0)}>回到原点</button>
    <CScrollbar ref={ref} type="track" role="region" tabIndex={0} dir={rtl ? "rtl" : "ltr"}
      aria-label="发货清单" style={{ height: 135, width: 250, maxWidth: "100%" }}
      onScroll={() => {
        const viewport = ref.current?.containerRef;
        if (viewport) report(viewport);
      }}>
      <ol style={{ width: 580, margin: 0 }}>
        {Array.from({ length: 20 }, (_, index) => <li key={index}>发货记录 {index + 1}</li>)}
      </ol>
    </CScrollbar>
    <output>scrollLeft {position.left}, scrollTop {position.top}</output>
  </div>;
}
