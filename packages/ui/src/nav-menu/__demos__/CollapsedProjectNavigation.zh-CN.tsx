import { useState } from "react";
import type { NavMenuOption } from "@cedar-design/ui-react/nav-menu";

const options: NavMenuOption[] = [
  { key: 0, label: "首页", icon: <CIconApps /> },
  {
    key: "products",
    label: "产品服务",
    icon: <CIconApps />,
    children: [
      { key: "cloud", label: "云服务器" },
      { key: "storage", label: "对象存储" },
      { key: "database", label: "数据库", disabled: true },
      { key: "advanced", label: "高级服务", children: [{ key: "compute", label: "弹性计算" }] },
    ],
  },
  {
    key: "solutions",
    label: "解决方案",
    children: [
      { key: "enterprise", label: "企业服务" },
      { key: "retail", label: "智慧零售" },
    ],
  },
  { key: "about", label: "关于我们", extra: "New" },
];

export default function CollapsedProjectNavigation() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div
      style={{
        display: "grid",
        justifyItems: "start",
        gap: 12,
        width: 240,
        maxWidth: "100%",
      }}
    >
      <CButton onClick={() => setCollapsed((prev) => !prev)}>
        {collapsed ? "展开菜单" : "折叠菜单"}
      </CButton>
      <CNavMenu
        aria-label="侧边折叠导航"
        options={options}
        collapsed={collapsed}
        defaultValue="cloud"
        style={{ width: "100%" }}
      />
    </div>
  );
}
