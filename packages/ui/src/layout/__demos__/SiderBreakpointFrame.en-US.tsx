import { useState } from "react";
import { createPortal } from "react-dom";

export default function SiderBreakpointFrame() {
  const [wide, setWide] = useState(false);
  const [mount, setMount] = useState<HTMLElement | null>(null);
  return (
    <section>
      <CButton size="sm" aria-pressed={wide} onClick={() => setWide((value) => !value)}>
        {wide ? "Narrow preview" : "Widen preview"}
      </CButton>
      <div style={{ overflowX: "auto", marginBlockStart: 8 }}>
        <iframe
          title="Workspace preview"
          onLoad={(event) => setMount(event.currentTarget.contentDocument?.body ?? null)}
          srcDoc='<!doctype html><html lang="en-US"><meta name="viewport" content="width=device-width, initial-scale=1"><body style="margin:0;padding:8px"></body></html>'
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
              <nav aria-label="Workspace navigation" style={{ padding: 8 }}>
                Workspace navigation
              </nav>
            </CLayoutSider>
            <CLayoutContent>Workspace</CLayoutContent>
          </CLayout>,
          mount,
        )}
    </section>
  );
}
