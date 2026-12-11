import { useState } from "react";
import type { NavMenuKey, NavMenuOption } from "@cedar-design/ui-react/nav-menu";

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

export default function HorizontalSubmenus() {
  const [selected, setSelected] = useState<NavMenuKey | null>("cloud");

  return (
    <div style={{ minHeight: 180 }}>
      <CNavMenu
        aria-label="顶部导航"
        mode="horizontal"
        options={options}
        value={selected}
        onValueChange={setSelected}
      />
      <p>当前页面：{String(selected)}</p>
    </div>
  );
}
