import { useState } from "react";
import { createPortal } from "react-dom";

export default function SiderBreakpointFrame() {
  const [wide, setWide] = useState(false);
  const [mount, setMount] = useState<HTMLElement | null>(null);
  return (
    <section>
      <CButton size="sm" aria-pressed={wide} onClick={() => setWide((value) => !value)}>
        {wide ? "收窄预览" : "展开预览"}
      </CButton>
      <div style={{ overflowX: "auto", marginBlockStart: 8 }}>
        <iframe
          title="工作区预览"
          onLoad={(event) => setMount(event.currentTarget.contentDocument?.body ?? null)}
          srcDoc='<!doctype html><html lang="zh-CN"><meta name="viewport" content="width=device-width, initial-scale=1"><body style="margin:0;padding:8px"></body></html>'
          style={{
            display: "block",
            width: wide ? 820 : 340,
            maxWidth: "none",
            height: 126,
            border: "1px solid var(--c-color-border-2)",
          }}
        />
      </div>
      {mount &&
        createPortal(
          <CLayout hasSider style={{ display: "flex", gap: 12 }}>
            <CLayoutSider
              breakpoint="md"
              width={160}
              collapsedWidth={0}
              style={{ overflow: "hidden", background: "#edf3fa" }}
            >
              <nav aria-label="工作区导航" style={{ padding: 8 }}>
                工作区导航
              </nav>
            </CLayoutSider>
            <CLayoutContent>工作区</CLayoutContent>
          </CLayout>,
          mount,
        )}
    </section>
  );
}
