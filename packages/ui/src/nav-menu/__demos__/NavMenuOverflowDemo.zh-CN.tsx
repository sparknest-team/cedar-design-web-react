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

export default function NavMenuOverflowDemo() {
  return (
    <div>
      <p style={{ marginTop: 0 }}>拖动虚线容器右下角，观察菜单项收入“更多”。</p>
      <div
        style={{
          width: 520,
          maxWidth: "100%",
          minWidth: 240,
          minHeight: 180,
          overflow: "auto",
          resize: "horizontal",
          borderRight: "1px dashed var(--c-sys-color-border-default)",
          borderBottom: "1px dashed var(--c-sys-color-border-default)",
        }}
      >
        <CNavMenu aria-label="响应式横向导航" options={options} mode="horizontal" />
      </div>
    </div>
  );
}
