import { useRef, useState } from "react";
import type { LayoutContentInstance } from "@cedar-design/ui-react/layout";

const barStyle = {
  padding: "12px 16px",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
};

export default function ScrollableContent() {
  const content = useRef<LayoutContentInstance>(null);
  const [offset, setOffset] = useState(0);

  return (
    <CLayout style={{ height: 320, background: "var(--c-sys-color-surface-default)" }}>
      <CLayoutHeader bordered style={barStyle}>
        <span>固定头部</span>
        <CButton size="sm" onClick={() => content.current?.scrollTo({ top: 0, behavior: "smooth" })}>
          回到顶部
        </CButton>
      </CLayoutHeader>
      <CLayoutContent
        ref={content}
        scrollable
        role="region"
        aria-label="可滚动内容区域"
        onScroll={(event) => setOffset(Math.round(event.currentTarget.scrollTop))}
      >
        {Array.from({ length: 30 }, (_, index) => (
          <div
            key={index + 1}
            style={{ padding: 16, borderBottom: "1px solid var(--c-sys-color-border-default)" }}
          >
            内容 {index + 1} · 只有内容区域滚动
          </div>
        ))}
      </CLayoutContent>
      <CLayoutFooter bordered style={barStyle}>
        固定底部 · 已滚动 {offset}px
      </CLayoutFooter>
    </CLayout>
  );
}
