import { useState } from "react";

export default function CollapsibleSider() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <CLayout hasSider style={{ height: 300, background: "var(--c-sys-color-surface-default)" }}>
      <CLayoutSider collapsed={collapsed} onCollapsedChange={setCollapsed} collapsible>
        <div style={{ padding: 16 }}>{collapsed ? "Navigation" : "Sidebar navigation"}</div>
      </CLayoutSider>
      <CLayout>
        <CLayoutHeader style={{ padding: 16, background: "var(--c-sys-color-surface-raised)" }}>
          Collapsible sidebar
        </CLayoutHeader>
        <CLayoutContent style={{ padding: 16 }}>
          <CButton onClick={() => setCollapsed((prev) => !prev)}>
            {collapsed ? "Expand sidebar" : "Collapse sidebar"}
          </CButton>
          <p>The sidebar and content share the available height. The trigger stays at the bottom of the sidebar.</p>
        </CLayoutContent>
      </CLayout>
    </CLayout>
  );
}
