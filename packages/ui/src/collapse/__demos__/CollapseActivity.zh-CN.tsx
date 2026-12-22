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
        }}>收起时隐藏容器</CButton>
        <CButton size="sm" disabled={!hidden} onClick={() => setHidden(false)}>恢复容器</CButton>
      </CSpace>
      <p role="status">{hidden ? "容器已隐藏" : expanded ? "草稿面板已展开" : "草稿面板已收起"}</p>
      <Activity mode={hidden ? "hidden" : "visible"}>
        <CCollapse value={expanded ? ["draft"] : []} destroyOnHide
          onChange={names => setExpanded(names.includes("draft"))}
          style={{ "--c-collapse-motion-duration": "360ms" } as CSSProperties}>
          <CCollapse.Item name="draft" title="草稿">
            <div style={{ display: "grid", gap: 4 }}>
              <span>交接备注</span>
              <CInput aria-label="交接备注" defaultValue="第一版交接备注" />
            </div>
          </CCollapse.Item>
        </CCollapse>
      </Activity>
    </section>
  );
}
