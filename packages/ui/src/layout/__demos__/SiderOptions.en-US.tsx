import { useId, useState } from "react";

type SiderPlacement = "left" | "right";
type SiderCollapseMode = "width" | "transform";

export default function SiderOptions() {
  const switchId = useId();
  const [placement, setPlacement] = useState<SiderPlacement>("left");
  const [mode, setMode] = useState<SiderCollapseMode>("width");
  const [zero, setZero] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div>
      <div
        style={{
          display: "flex",
          gap: 16,
          flexWrap: "wrap",
          marginBottom: 16,
          alignItems: "center",
        }}
      >
        <CRadioGroup
          aria-label="Sidebar placement"
          value={placement}
          onValueChange={(value) => {
            if (value === "left" || value === "right") setPlacement(value);
          }}
        >
          <CRadio value="left">Left</CRadio>
          <CRadio value="right">Right side</CRadio>
        </CRadioGroup>
        <CRadioGroup
          aria-label="Collapse mode"
          value={mode}
          onValueChange={(value) => {
            if (value === "width" || value === "transform") setMode(value);
          }}
        >
          <CRadio value="width">Collapse width</CRadio>
          <CRadio value="transform">Slide to collapse</CRadio>
        </CRadioGroup>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
          <label htmlFor={switchId}>Fully collapse</label>
          <CSwitch
            id={switchId}
            value={zero}
            onValueChange={(value) => setZero(Boolean(value))}
          />
        </div>
        <CButton size="sm" onClick={() => setCollapsed((prev) => !prev)}>
          {collapsed ? "Expand" : "Collapse"}
        </CButton>
      </div>
      <CLayout hasSider style={{ height: 300, background: "var(--c-sys-color-surface-default)" }}>
        <CLayoutSider
          collapsed={collapsed}
          onCollapsedChange={setCollapsed}
          placement={placement}
          collapseMode={mode}
          collapsedWidth={zero ? 0 : 48}
          width={200}
          bordered
          collapsible
        >
          {Array.from({ length: 12 }, (_, index) => (
            <div key={index + 1} style={{ padding: 16 }}>
              {index + 1} · Project navigation and workspace
            </div>
          ))}
        </CLayoutSider>
        <CLayoutContent scrollable style={{ padding: 16 }}>
          <h4>Content area</h4>
          <p>Change side or collapse mode. Use the edge button to reopen a fully collapsed sidebar.</p>
          <p>Tab focuses the collapse button; Enter or Space toggles its state.</p>
        </CLayoutContent>
      </CLayout>
    </div>
  );
}
