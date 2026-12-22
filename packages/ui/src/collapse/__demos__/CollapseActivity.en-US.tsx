import { Activity, useEffect, useState, type CSSProperties } from "react";

export default function CollapseActivity() {
  const [expanded, setExpanded] = useState(true);
  const [hidden, setHidden] = useState(false);
  const [hiding, setHiding] = useState(false);

  useEffect(() => {
    if (!hiding) return;
    const frame = requestAnimationFrame(() => {
      setHidden(true);
      setHiding(false);
    });
    return () => cancelAnimationFrame(frame);
  }, [hiding]);

  return (
    <section>
      <CSpace wrap size={8}>
        <CButton size="sm" disabled={!expanded || hidden || hiding} onClick={() => {
          setExpanded(false);
          setHiding(true);
        }}>Collapse and hide container</CButton>
        <CButton size="sm" disabled={!hidden} onClick={() => setHidden(false)}>Show container</CButton>
      </CSpace>
      <p role="status">{hidden ? "Container hidden" : expanded ? "Draft panel expanded" : "Draft panel collapsed"}</p>
      <Activity mode={hidden ? "hidden" : "visible"}>
        <CCollapse value={expanded ? ["draft"] : []} destroyOnHide
          onChange={names => setExpanded(names.includes("draft"))}
          style={{ "--c-collapse-motion-duration": "360ms" } as CSSProperties}>
          <CCollapse.Item name="draft" title="Draft">
            <div style={{ display: "grid", gap: 4 }}>
              <span>Handoff note</span>
              <CInput aria-label="Handoff note" defaultValue="Initial handoff note" />
            </div>
          </CCollapse.Item>
        </CCollapse>
      </Activity>
    </section>
  );
}
