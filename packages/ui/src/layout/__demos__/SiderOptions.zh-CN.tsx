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
          aria-label="侧栏位置"
          value={placement}
          onValueChange={(value) => {
            if (value === "left" || value === "right") setPlacement(value);
          }}
        >
          <CRadio value="left">左侧</CRadio>
          <CRadio value="right">右侧</CRadio>
        </CRadioGroup>
        <CRadioGroup
          aria-label="折叠模式"
          value={mode}
          onValueChange={(value) => {
            if (value === "width" || value === "transform") setMode(value);
          }}
        >
          <CRadio value="width">宽度折叠</CRadio>
          <CRadio value="transform">位移折叠</CRadio>
        </CRadioGroup>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
          <label htmlFor={switchId}>完全收起</label>
          <CSwitch
            id={switchId}
            value={zero}
            onValueChange={(value) => setZero(Boolean(value))}
          />
        </div>
        <CButton size="sm" onClick={() => setCollapsed((prev) => !prev)}>
          {collapsed ? "展开" : "收起"}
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
              {index + 1} · 项目导航和工作空间
            </div>
          ))}
        </CLayoutSider>
        <CLayoutContent scrollable style={{ padding: 16 }}>
          <h4>内容区域</h4>
          <p>切换左右位置和折叠方式。完全收起后仍可通过边缘按钮展开。</p>
          <p>Tab 可聚焦折叠按钮，Enter 或空格可切换状态。</p>
        </CLayoutContent>
      </CLayout>
    </div>
  );
}
