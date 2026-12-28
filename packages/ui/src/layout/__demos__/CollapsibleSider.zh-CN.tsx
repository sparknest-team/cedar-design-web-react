import { useState } from "react";

export default function CollapsibleSider() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <CLayout hasSider style={{ height: 300, background: "var(--c-sys-color-surface-default)" }}>
      <CLayoutSider collapsed={collapsed} onCollapsedChange={setCollapsed} collapsible>
        <div style={{ padding: 16 }}>{collapsed ? "导航" : "侧栏导航区域"}</div>
      </CLayoutSider>
      <CLayout>
        <CLayoutHeader style={{ padding: 16, background: "var(--c-sys-color-surface-raised)" }}>
          可折叠侧栏
        </CLayoutHeader>
        <CLayoutContent style={{ padding: 16 }}>
          <CButton onClick={() => setCollapsed((prev) => !prev)}>
            {collapsed ? "展开侧栏" : "收起侧栏"}
          </CButton>
          <p>侧栏和内容区共享可用高度，底部触发器保持在侧栏底部。</p>
        </CLayoutContent>
      </CLayout>
    </CLayout>
  );
}
