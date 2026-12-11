import { Activity, useRef, useState } from "react";
import type { BackTopInstance } from "@cedar-design/ui-react/back-top";
export default function BackTopLifecycle() {
  const first = useRef<HTMLDivElement>(null),
    second = useRef<HTMLDivElement>(null);
  const retained = useRef<BackTopInstance | null>(null);
  const [active, setActive] = useState(true),
    [alternate, setAlternate] = useState(false);
  function lower() {
    if (first.current) first.current.scrollTop = 300;
    if (second.current) second.current.scrollTop = 300;
  }
  return (
    <div style={{ position: "relative" }}>
      <CButton onClick={lower}>滚动到底部</CButton>
      <CButton onClick={() => setAlternate((v) => !v)}>切换目标</CButton>
      <CButton onClick={() => setActive((v) => !v)}>停用与激活</CButton>
      <CButton onClick={() => retained.current?.scrollToTop()}>
        保留命令
      </CButton>
      <p>开始滚动动画，在结束前切换目标或停用，观察旧动画是否停止。</p>
      <div ref={first} style={{ height: 100, overflow: "auto" }}>
        <div style={{ height: 500 }}>目标 A</div>
      </div>
      <div ref={second} style={{ height: 100, overflow: "auto" }}>
        <div style={{ height: 500 }}>目标 B</div>
      </div>
      <Activity mode={active ? "visible" : "hidden"}>
        <CBackTop
          ref={(instance) => {
            if (instance) retained.current = instance;
          }}
          targetContainer={() => (alternate ? second : first).current}
          popupContainer={false}
          duration={1000}
          easing="linear"
          aria-label="回到顶部"
        />
      </Activity>
    </div>
  );
}
